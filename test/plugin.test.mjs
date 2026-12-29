import assert from 'node:assert/strict'
import https from 'node:https'
import http from 'node:http'
import net from 'node:net'
import test from 'node:test'
import { apply } from '../index.js'
import { close, listen, makeTlsFixture, waitFor } from './helpers.mjs'

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer()
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port
      server.close(() => resolve(port))
    })
  })
}

function fakeHost({ advertisedUrl, upstreamPort, allow = true }) {
  const handlers = new Map()
  const disposers = []
  let remoteConnection = {}
  const webServer = { host: '127.0.0.1', port: upstreamPort }
  const context = {
    webServer,
    webApp: { getAdvertisedUrl: () => advertisedUrl },
    connection: {
      rpc: {
        handle(channel, handler) {
          handlers.set(channel, handler)
          return async () => { handlers.delete(channel) }
        },
      },
    },
    get(name) {
      if (name === 'remoteConnection') return remoteConnection
      return undefined
    },
    bail(_subject, event, facts) {
      if (event !== 'webserver/authorize') return undefined
      const allowed = typeof allow === 'function' ? allow(facts) : allow
      return allowed ? { kind: 'allow' } : { kind: 'deny', status: 403 }
    },
    logger: { info() {}, warn() {} },
    inject(names, callback) {
      if (names.includes('remoteConnection') && remoteConnection !== undefined) callback(context)
    },
  }
  context.effect = (fn) => {
    const disposer = fn()
    if (typeof disposer === 'function') disposers.push(disposer)
  }
  return {
    context,
    handlers,
    setRemoteConnection(value) { remoteConnection = value },
    async dispose() {
      for (const dispose of disposers.reverse()) await dispose()
    },
  }
}

async function statusOf(fake) {
  const result = await fake.handlers.get('/desktop-mobile-remote')('status', {})
  assert.equal(result.ok, true)
  return result.value
}

test('host registers status RPC, follows the dynamic desktop port, and closes cleanly', async t => {
  const tlsFixture = makeTlsFixture()
  t.after(() => tlsFixture.cleanup())
  let seenHost
  const upstream = http.createServer((req, res) => {
    seenHost = req.headers.host
    res.end('official desktop')
  })
  const upstreamAddress = await listen(upstream)
  t.after(async () => { await close(upstream) })
  const port = await freePort()
  const publicUrl = 'https://dsh.test:8443/'
  const fake = fakeHost({ advertisedUrl: publicUrl, upstreamPort: upstreamAddress.port })
  apply(fake.context, {
    listenHost: '127.0.0.1',
    listenPort: port,
    publicUrl,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
  })
  t.after(() => fake.dispose())
  const ready = await waitFor(async () => {
    const status = await statusOf(fake)
    return status.ready ? status : undefined
  })
  assert.equal(ready.publicUrl, publicUrl)
  assert.equal(ready.relay.listenPort, port)
  assert.equal(ready.logoutRealm, 'dsh-desktop-mobile')
  assert.equal(ready.checks.remoteConnection, true)
  assert.equal(ready.lan.enabled, false)
  assert.deepEqual(ready.issues, [])

  const body = await new Promise((resolve, reject) => {
    const req = https.request({
      host: '127.0.0.1', port, path: '/', servername: 'dsh.test', rejectUnauthorized: false,
      headers: { host: 'dsh.test:8443' },
    }, res => {
      const chunks = []
      res.on('data', chunk => chunks.push(chunk))
      res.on('end', () => resolve(Buffer.concat(chunks).toString()))
    })
    req.on('error', reject)
    req.end()
  })
  assert.equal(body, 'official desktop')
  assert.equal(seenHost, 'dsh.test:8443')

  await fake.dispose()
  await waitFor(async () => {
    const status = await statusOf(fake)
    return status.relay.listening === false
  })
  const after = await statusOf(fake)
  assert.equal(after.ready, false)
  assert.equal(after.relay.phase, 'closed')
})

test('host does not listen when the advertised URL or trust does not match', async t => {
  const tlsFixture = makeTlsFixture()
  t.after(() => tlsFixture.cleanup())
  const upstream = http.createServer((_req, res) => res.end())
  const upstreamAddress = await listen(upstream)
  t.after(async () => { await close(upstream) })
  const port = await freePort()
  const fake = fakeHost({ advertisedUrl: 'http://127.0.0.1:65120/', upstreamPort: upstreamAddress.port, allow: false })
  apply(fake.context, {
    listenHost: '127.0.0.1',
    listenPort: port,
    publicUrl: 'https://dsh.test:8443/',
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
  })
  await new Promise(resolve => setTimeout(resolve, 80))
  const status = await statusOf(fake)
  assert.equal(status.ready, false)
  assert.equal(status.relay.listening, false)
  assert.ok(status.blockers.some(text => text.includes('不一致')))
  assert.ok(status.blockers.some(text => text.includes('未信任')))
  assert.ok(status.issues.some(issue => issue.code === 'advertised-mismatch'))
  assert.ok(status.issues.some(issue => issue.code === 'authority-untrusted' && issue.params.authority === 'dsh.test:8443'))
  await assert.rejects(new Promise((resolve, reject) => {
    const socket = net.connect({ host: '127.0.0.1', port })
    socket.once('connect', () => { socket.destroy(); resolve() })
    socket.once('error', reject)
  }))
  await fake.dispose()
})

test('bad certificate only disables the mobile ingress', async t => {
  const upstream = http.createServer((_req, res) => res.end())
  const upstreamAddress = await listen(upstream)
  t.after(async () => { await close(upstream) })
  const port = await freePort()
  const fake = fakeHost({ advertisedUrl: 'https://dsh.test:8443/', upstreamPort: upstreamAddress.port })
  assert.doesNotThrow(() => apply(fake.context, {
    listenHost: '127.0.0.1',
    listenPort: port,
    publicUrl: 'https://dsh.test:8443/',
    certFile: '/missing/cert.pem',
    keyFile: '/missing/key.pem',
  }))
  const status = await statusOf(fake)
  assert.equal(status.ready, false)
  assert.equal(status.relay.listening, false)
  assert.ok(status.blockers.some(text => text.includes('TLS') || text.includes('证书')))
  assert.equal(status.issues[0].code, 'tls-read-failed')
  assert.equal(typeof status.issues[0].params.detail, 'string')
  await fake.dispose()
})

test('fixed ingress stays up while the official remote connection service reloads', async t => {
  const tlsFixture = makeTlsFixture()
  t.after(() => tlsFixture.cleanup())
  const upstream = http.createServer((_req, res) => res.end('official desktop while remote connection reloads'))
  const upstreamAddress = await listen(upstream)
  t.after(async () => { await close(upstream) })
  const port = await freePort()
  const publicUrl = 'https://dsh.test:8443/'
  const fake = fakeHost({ advertisedUrl: publicUrl, upstreamPort: upstreamAddress.port })
  fake.setRemoteConnection(undefined)
  apply(fake.context, {
    listenHost: '127.0.0.1',
    listenPort: port,
    publicUrl,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
  })
  t.after(() => fake.dispose())

  const degraded = await waitFor(async () => {
    const status = await statusOf(fake)
    return status.relay.listening ? status : undefined
  })
  assert.equal(degraded.ready, false)
  assert.equal(degraded.checks.remoteConnection, false)
  assert.ok(degraded.issues.some(issue => issue.code === 'remote-service-missing'))
  const body = await new Promise((resolve, reject) => {
    const req = https.request({
      host: '127.0.0.1', port, path: '/', servername: 'dsh.test', rejectUnauthorized: false,
      headers: { host: 'dsh.test:8443' },
    }, res => {
      const chunks = []
      res.on('data', chunk => chunks.push(chunk))
      res.on('end', () => resolve(Buffer.concat(chunks).toString()))
    })
    req.on('error', reject)
    req.end()
  })
  assert.equal(body, 'official desktop while remote connection reloads')

  fake.setRemoteConnection({})
  const ready = await waitFor(async () => {
    const status = await statusOf(fake)
    return status.ready ? status : undefined
  })
  assert.equal(ready.checks.remoteConnection, true)
})

test('LAN HTTP entry starts beside HTTPS and strips Secure from its cookies', async t => {
  const tlsFixture = makeTlsFixture()
  t.after(() => tlsFixture.cleanup())
  let seen
  const upstream = http.createServer((req, res) => {
    seen = { host: req.headers.host, origin: req.headers.origin }
    res.writeHead(200, {
      'set-cookie': 'dsh-remote-lan=v2.signed; Max-Age=2592000; Path=/; HttpOnly; SameSite=Strict; Secure',
    })
    res.end('lan desktop')
  })
  const upstreamAddress = await listen(upstream)
  t.after(async () => { await close(upstream) })
  const httpsPort = await freePort()
  const lanPort = await freePort()
  const publicUrl = 'https://dsh.test:8443/'
  const fake = fakeHost({ advertisedUrl: publicUrl, upstreamPort: upstreamAddress.port })
  apply(fake.context, {
    listenHost: '127.0.0.1',
    listenPort: httpsPort,
    publicUrl,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
    lanAccess: true,
    lanHosts: ['127.0.0.1'],
    lanPort,
  })
  t.after(() => fake.dispose())

  const ready = await waitFor(async () => {
    const status = await statusOf(fake)
    return status.ready ? status : undefined
  })
  assert.equal(ready.lan.enabled, true)
  assert.equal(ready.lan.ready, true)
  assert.equal(ready.lan.port, lanPort)
  assert.deepEqual(ready.lan.addresses, [{
    host: '127.0.0.1',
    port: lanPort,
    url: `http://127.0.0.1:${lanPort}/`,
    listening: true,
    trusted: true,
  }])

  const result = await new Promise((resolve, reject) => {
    const req = http.request({
      host: '127.0.0.1',
      port: lanPort,
      path: '/',
      headers: {
        host: `127.0.0.1:${lanPort}`,
        origin: `http://127.0.0.1:${lanPort}`,
      },
    }, res => {
      const chunks = []
      res.on('data', chunk => chunks.push(chunk))
      res.on('end', () => resolve({ headers: res.headers, body: Buffer.concat(chunks).toString() }))
    })
    req.on('error', reject)
    req.end()
  })
  assert.equal(result.body, 'lan desktop')
  assert.equal(seen.host, `127.0.0.1:${lanPort}`)
  assert.equal(seen.origin, `http://127.0.0.1:${lanPort}`)
  assert.deepEqual(result.headers['set-cookie'], [
    'dsh-remote-lan=v2.signed; Max-Age=2592000; Path=/; HttpOnly; SameSite=Strict',
  ])

  await fake.dispose()
  await waitFor(async () => {
    const status = await statusOf(fake)
    return status.lan.ready === false
      && status.lan.addresses.every(entry => entry.listening === false)
  })
})

test('LAN entries report untrusted addresses without stopping the HTTPS entry', async t => {
  const tlsFixture = makeTlsFixture()
  t.after(() => tlsFixture.cleanup())
  const upstream = http.createServer((_req, res) => res.end('official desktop'))
  const upstreamAddress = await listen(upstream)
  t.after(async () => { await close(upstream) })
  const httpsPort = await freePort()
  const lanPort = await freePort()
  const publicUrl = 'https://dsh.test:8443/'
  const fake = fakeHost({
    advertisedUrl: publicUrl,
    upstreamPort: upstreamAddress.port,
    allow: facts => facts?.headers?.host === 'dsh.test:8443',
  })
  apply(fake.context, {
    listenHost: '127.0.0.1',
    listenPort: httpsPort,
    publicUrl,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
    lanAccess: true,
    lanHosts: ['127.0.0.1'],
    lanPort,
  })
  t.after(() => fake.dispose())

  const status = await waitFor(async () => {
    const current = await statusOf(fake)
    return current.relay.listening
      && current.lan.addresses.length > 0
      && current.lan.addresses[0].listening
      && current.lan.addresses[0].trusted === false
      ? current
      : undefined
  })
  assert.equal(status.ready, false)
  assert.equal(status.relay.listening, true)
  assert.equal(status.lan.ready, false)
  assert.equal(status.lan.addresses[0].listening, true)
  assert.ok(status.issues.some(issue => issue.code === 'lan-authority-untrusted'
    && issue.params.authority === `127.0.0.1:${lanPort}`))
})

test('a busy LAN port is reported while the HTTPS entry keeps working', async t => {
  const tlsFixture = makeTlsFixture()
  t.after(() => tlsFixture.cleanup())
  const upstream = http.createServer((_req, res) => res.end('official desktop'))
  const upstreamAddress = await listen(upstream)
  t.after(async () => { await close(upstream) })
  const occupied = net.createServer()
  await new Promise(resolve => occupied.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise(resolve => occupied.close(resolve)))
  const lanPort = occupied.address().port
  const httpsPort = await freePort()
  const publicUrl = 'https://dsh.test:8443/'
  const fake = fakeHost({ advertisedUrl: publicUrl, upstreamPort: upstreamAddress.port })
  apply(fake.context, {
    listenHost: '127.0.0.1',
    listenPort: httpsPort,
    publicUrl,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
    lanAccess: true,
    lanHosts: ['127.0.0.1'],
    lanPort,
  })
  t.after(() => fake.dispose())

  const status = await waitFor(async () => {
    const current = await statusOf(fake)
    return current.issues.some(issue => issue.code === 'lan-port-in-use') ? current : undefined
  })
  assert.equal(status.ready, false)
  assert.equal(status.relay.listening, true)
  assert.equal(status.lan.ready, false)
  assert.equal(status.lan.addresses[0].listening, false)
  assert.ok(status.issues.some(issue => issue.code === 'lan-port-in-use'
    && issue.params.host === '127.0.0.1' && issue.params.port === lanPort))
})

test('LAN-only host starts without public URL or certificate', async t => {
  const upstream = http.createServer((_req, res) => res.end('lan only desktop'))
  const upstreamAddress = await listen(upstream)
  t.after(async () => { await close(upstream) })
  const lanPort = await freePort()
  const fake = fakeHost({ advertisedUrl: 'http://127.0.0.1:1/', upstreamPort: upstreamAddress.port })
  apply(fake.context, {
    lanAccess: true,
    lanHosts: ['127.0.0.1'],
    lanPort,
  })
  t.after(() => fake.dispose())

  const status = await waitFor(async () => {
    const current = await statusOf(fake)
    return current.ready ? current : undefined
  })
  assert.equal(status.httpsEnabled, false)
  assert.equal(status.publicUrl, null)
  assert.equal(status.publicAuthority, null)
  assert.equal(status.relay.listening, false)
  assert.equal(status.tls, null)
  assert.equal(status.lan.enabled, true)
  assert.equal(status.lan.ready, true)
  assert.equal(status.lan.port, lanPort)
  assert.deepEqual(status.lan.addresses, [{
    host: '127.0.0.1',
    port: lanPort,
    url: `http://127.0.0.1:${lanPort}/`,
    listening: true,
    trusted: true,
  }])
  assert.deepEqual(status.issues, [])

  const body = await new Promise((resolve, reject) => {
    const req = http.request({
      host: '127.0.0.1',
      port: lanPort,
      path: '/',
      headers: { host: `127.0.0.1:${lanPort}` },
    }, res => {
      const chunks = []
      res.on('data', chunk => chunks.push(chunk))
      res.on('end', () => resolve(Buffer.concat(chunks).toString()))
    })
    req.on('error', reject)
    req.end()
  })
  assert.equal(body, 'lan only desktop')
})
