import assert from 'node:assert/strict'
import http from 'node:http'
import https from 'node:https'
import tls from 'node:tls'
import test from 'node:test'
import {
  createHttpIngressServer,
  createStableIngressServer,
  readAndValidateTls,
  validateDeploymentConfig,
} from '../lib/relay.mjs'
import { close, listen, makeTlsFixture } from './helpers.mjs'

async function makeRelay(t, upstreamHandler, upstreamUpgrade) {
  const tlsFixture = makeTlsFixture()
  const config = validateDeploymentConfig({
    listenHost: '127.0.0.1',
    listenPort: 3090,
    publicUrl: 'https://dsh.test:8443/',
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
  })
  const material = readAndValidateTls(config.config)
  const upstream = http.createServer(upstreamHandler)
  if (upstreamUpgrade) upstream.on('upgrade', upstreamUpgrade)
  const upstreamAddress = await listen(upstream)
  const webServer = { host: '127.0.0.1', port: upstreamAddress.port }
  const relay = createStableIngressServer({ webServer, tls: material })
  await relay.listen('127.0.0.1', 0)
  t.after(async () => {
    await relay.close()
    await close(upstream)
    tlsFixture.cleanup()
  })
  return { relay, upstream, upstreamPort: upstreamAddress.port, webServer }
}

function proxyRequest(port, { method = 'GET', path = '/', headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request({
      host: '127.0.0.1',
      port,
      method,
      path,
      servername: 'dsh.test',
      rejectUnauthorized: false,
      headers: { host: 'dsh.test:8443', ...headers },
    }, res => {
      const chunks = []
      res.on('data', chunk => chunks.push(chunk))
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString() }))
      res.on('error', reject)
    })
    req.on('error', reject)
    if (body !== undefined) req.write(body)
    req.end()
  })
}

test('forwards method, path, Host and Origin and secures official cookies', async t => {
  let seen
  const { relay } = await makeRelay(t, (req, res) => {
    const chunks = []
    req.on('data', chunk => chunks.push(chunk))
    req.on('end', () => {
      seen = { method: req.method, url: req.url, headers: req.headers, body: Buffer.concat(chunks).toString() }
      res.writeHead(201, {
        'content-type': 'text/plain',
        'set-cookie': [
          'dsh-remote-abc=v2.abc.def; Max-Age=2592000; Path=/; HttpOnly; SameSite=Strict',
          'dsh-auth-other=v1.xyz; Path=/; SameSite=Strict',
        ],
        'x-upstream': 'kept',
      })
      res.end('proxied')
    })
  })
  const result = await proxyRequest(relay.address.port, {
    method: 'POST',
    path: '/api/remote.mux?x=1',
    headers: { origin: 'https://dsh.test:8443', 'content-type': 'text/plain', connection: 'keep-alive' },
    body: 'hello',
  })
  assert.equal(seen.method, 'POST')
  assert.equal(seen.url, '/api/remote.mux?x=1')
  assert.equal(seen.headers.host, 'dsh.test:8443')
  assert.equal(seen.headers.origin, 'https://dsh.test:8443')
  assert.equal(seen.headers['proxy-connection'], undefined)
  assert.equal(seen.body, 'hello')
  assert.equal(result.status, 201)
  assert.equal(result.body, 'proxied')
  assert.equal(result.headers['x-upstream'], 'kept')
  assert.deepEqual(result.headers['set-cookie'], [
    'dsh-remote-abc=v2.abc.def; Max-Age=2592000; Path=/; HttpOnly; SameSite=Strict; Secure',
    'dsh-auth-other=v1.xyz; Path=/; SameSite=Strict; Secure',
  ])
})

test('streams a response before upstream completes', async t => {
  let release
  const gate = new Promise(resolve => { release = resolve })
  const { relay } = await makeRelay(t, async (_req, res) => {
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' })
    res.write('data: first\n\n')
    await gate
    res.end('data: second\n\n')
  })
  const first = await new Promise((resolve, reject) => {
    const req = https.request({
      host: '127.0.0.1', port: relay.address.port, path: '/events', servername: 'dsh.test', rejectUnauthorized: false,
      headers: { host: 'dsh.test:8443' },
    }, res => {
      res.once('data', chunk => resolve({ res, firstChunk: chunk.toString() }))
    })
    req.on('error', reject)
    req.end()
  })
  assert.equal(first.firstChunk, 'data: first\n\n')
  release()
  const rest = await new Promise(resolve => {
    const chunks = []
    first.res.on('data', chunk => chunks.push(chunk))
    first.res.on('end', () => resolve(Buffer.concat(chunks).toString()))
  })
  assert.equal(rest, 'data: second\n\n')
})

test('follows the official server when its internal port changes', async t => {
  const { relay, upstream, upstreamPort, webServer } = await makeRelay(t, (_req, res) => res.end('desktop-one'))
  assert.equal((await proxyRequest(relay.address.port)).body, 'desktop-one')
  await close(upstream)

  const second = http.createServer((_req, res) => res.end('desktop-two'))
  const secondAddress = await listen(second)
  t.after(async () => { await close(second) })
  assert.notEqual(secondAddress.port, upstreamPort)
  webServer.port = secondAddress.port
  assert.equal((await proxyRequest(relay.address.port)).body, 'desktop-two')
  assert.equal(relay.address.port, relay.address.port)
})

test('returns 502 only for the mobile entry when upstream is unavailable', async t => {
  const { relay, upstream } = await makeRelay(t, (_req, res) => res.end('unused'))
  await close(upstream)
  const result = await proxyRequest(relay.address.port)
  assert.equal(result.status, 502)
  assert.match(result.body, /无法连接桌面服务/)
  assert.equal(relay.listening, true)
  assert.ok(relay.address.port > 0)
})

test('relays WebSocket upgrade bytes and headers without rewriting Host', async t => {
  let upgradeHeaders
  const { relay } = await makeRelay(t, (_req, res) => {
    res.writeHead(400)
    res.end()
  }, (req, socket) => {
    upgradeHeaders = req.headers
    socket.on('error', () => {})
    socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n\r\n')
    socket.on('data', chunk => socket.write(chunk))
  })
  const socket = tls.connect({
    host: '127.0.0.1', port: relay.address.port, servername: 'dsh.test', rejectUnauthorized: false,
  })
  t.after(() => socket.destroy())
  await new Promise((resolve, reject) => { socket.once('secureConnect', resolve); socket.once('error', reject) })
  const received = []
  socket.on('data', chunk => received.push(chunk))
  socket.write([
    'GET /api/remote.mux HTTP/1.1',
    'Host: dsh.test:8443',
    'Connection: Upgrade',
    'Upgrade: websocket',
    'Sec-WebSocket-Version: 13',
    'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==',
    'Origin: https://dsh.test:8443',
    'Cookie: dsh-remote-abc=value',
    '', '',
  ].join('\r\n'))
  const readUntil = async needle => {
    for (let i = 0; i < 100; i += 1) {
      const all = Buffer.concat(received).toString()
      if (all.includes(needle)) return all
      await new Promise(resolve => setTimeout(resolve, 20))
    }
    throw new Error('missing expected WebSocket bytes')
  }
  await readUntil('101 Switching Protocols')
  assert.equal(upgradeHeaders.host, 'dsh.test:8443')
  assert.equal(upgradeHeaders.origin, 'https://dsh.test:8443')
  assert.equal(upgradeHeaders.cookie, 'dsh-remote-abc=value')
  socket.write('ping-frame')
  await readUntil('ping-frame')
})

test('keeps a rejected upgrade response valid when upstream uses chunked framing', { timeout: 5000 }, async t => {
  const { relay } = await makeRelay(t, (_req, res) => res.end('unused'), (req, socket) => {
    socket.on('error', () => {})
    socket.write([
      'HTTP/1.1 403 Forbidden',
      'Content-Type: text/plain',
      'Transfer-Encoding: chunked',
      'Connection: close',
      '', '',
    ].join('\r\n'))
    socket.write('6\r\ndenied\r\n0\r\n\r\n')
    socket.end()
  })
  const result = await proxyRequest(relay.address.port, {
    path: '/api/remote.mux',
    headers: {
      connection: 'Upgrade',
      upgrade: 'websocket',
      'sec-websocket-version': '13',
      'sec-websocket-key': 'dGhlIHNhbXBsZSBub25jZQ==',
    },
  })
  assert.equal(result.status, 403)
  assert.equal(result.headers['transfer-encoding'], undefined)
  assert.equal(result.headers.connection, 'close')
  assert.equal(result.body, 'denied')
})

test('LAN HTTP ingress keeps Host and Origin and removes Secure from cookies', async t => {
  let seen
  const upstream = http.createServer((req, res) => {
    seen = { headers: req.headers, url: req.url }
    res.writeHead(200, {
      'content-type': 'text/plain',
      'set-cookie': [
        'dsh-remote-lan=v2.signed.value; Max-Age=2592000; Path=/; HttpOnly; SameSite=Strict; Secure',
        'dsh-other=v1.value; Path=/; SameSite=Strict',
      ],
    })
    res.end('lan-ok')
  })
  const upstreamAddress = await listen(upstream)
  const relay = createHttpIngressServer({ webServer: { host: '127.0.0.1', port: upstreamAddress.port } })
  await relay.listen('127.0.0.1', 0)
  t.after(async () => {
    await relay.close()
    await close(upstream)
  })

  const result = await new Promise((resolve, reject) => {
    const req = http.request({
      host: '127.0.0.1',
      port: relay.address.port,
      path: '/api/session',
      headers: {
        host: `192.168.1.50:${relay.address.port}`,
        origin: `http://192.168.1.50:${relay.address.port}`,
      },
    }, res => {
      const chunks = []
      res.on('data', chunk => chunks.push(chunk))
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString() }))
    })
    req.on('error', reject)
    req.end()
  })

  assert.equal(seen.url, '/api/session')
  assert.equal(seen.headers.host, `192.168.1.50:${relay.address.port}`)
  assert.equal(seen.headers.origin, `http://192.168.1.50:${relay.address.port}`)
  assert.equal(result.status, 200)
  assert.equal(result.body, 'lan-ok')
  assert.deepEqual(result.headers['set-cookie'], [
    'dsh-remote-lan=v2.signed.value; Max-Age=2592000; Path=/; HttpOnly; SameSite=Strict',
    'dsh-other=v1.value; Path=/; SameSite=Strict',
  ])
})
