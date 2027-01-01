import fs from 'node:fs'
import http from 'node:http'
import https from 'node:https'
import net from 'node:net'
import os from 'node:os'
import path from 'node:path'
import tls from 'node:tls'
import { X509Certificate } from 'node:crypto'

/** Stable, non-secret journal name for the official Remote cookie signer. */
export const LOGOUT_REALM = 'dsh-desktop-mobile'

function codedError(code, message, params) {
  const error = new Error(message)
  error.code = code
  if (params !== undefined) error.params = params
  return error
}

const HOP_BY_HOP = new Set([
  'connection', 'keep-alive', 'proxy-authenticate', 'proxy-authorization',
  'te', 'trailer', 'transfer-encoding', 'upgrade', 'proxy-connection',
])

function hasCredentials(url) {
  return url.username !== '' || url.password !== ''
}

function loopbackOrWildcardHostname(hostname) {
  const host = hostname.replace(/^\[|\]$/g, '').toLowerCase()
  return host === 'localhost' || host.endsWith('.localhost')
    || host === '0.0.0.0' || host === '::'
    || host === '::1' || /^127\./.test(host)
}

function isPrivateIPv4(address) {
  if (net.isIPv4(address) === false) return false
  const [first, second] = address.split('.').map(Number)
  return first === 10
    || (first === 172 && second >= 16 && second <= 31)
    || (first === 192 && second === 168)
}

/**
 * Pick concrete private IPv4 addresses a phone on the same LAN can dial.
 * Wildcard and loopback listeners stay out of this list on purpose.
 * @param {ReturnType<typeof os.networkInterfaces>} [interfaces] OS interface map.
 * @returns {string[]} deduplicated private IPv4 literals.
 */
export function selectLanAddresses(interfaces = os.networkInterfaces()) {
  const addresses = []
  for (const entries of Object.values(interfaces ?? {})) {
    for (const entry of entries ?? []) {
      if (entry === null || typeof entry !== 'object') continue
      if (entry.family !== 'IPv4' && entry.family !== 4) continue
      if (entry.internal === true) continue
      if (typeof entry.address !== 'string' || !isPrivateIPv4(entry.address)) continue
      if (!addresses.includes(entry.address)) addresses.push(entry.address)
    }
  }
  return addresses
}

function normalizeLanHosts(value, fail) {
  if (!Array.isArray(value)) {
    fail('lan-host-invalid', '局域网监听地址必须是 IPv4 字面量列表')
    return null
  }
  const hosts = []
  for (const raw of value) {
    if (typeof raw !== 'string') {
      fail('lan-host-invalid', '局域网监听地址必须是 IPv4 字面量列表')
      return null
    }
    const host = raw.trim()
    if (net.isIPv4(host) === false || host === '0.0.0.0') {
      fail('lan-host-invalid', '局域网监听地址必须是单个具体 IPv4 字面量')
      return null
    }
    if (!hosts.includes(host)) hosts.push(host)
  }
  return hosts.length > 0 ? hosts : null
}

/**
 * Validate and normalize the single public root URL advertised by the desktop Host.
 * The path-prefix form is intentionally unsupported: the ingress preserves paths verbatim.
 * @param {unknown} value configured public URL.
 * @returns {string} canonical HTTPS root URL.
 */
export function canonicalPublicUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') throw codedError('public-url-missing', '对外 HTTPS 地址未配置')
  let url
  try {
    url = new URL(value.trim())
  } catch {
    throw codedError('public-url-invalid', '对外地址不是有效的 URL')
  }
  if (url.protocol !== 'https:') throw codedError('public-url-not-https', '对外地址必须以 https:// 开头')
  if (hasCredentials(url)) throw codedError('public-url-credentials', '对外地址不能包含用户名或密码')
  if (url.pathname !== '/' || url.search !== '' || url.hash !== '') {
    throw codedError('public-url-not-root', '对外地址只支持站点根地址，不支持路径、查询参数或片段')
  }
  if (url.hostname.includes('*') || loopbackOrWildcardHostname(url.hostname)) {
    throw codedError('public-url-host-invalid', '对外地址不能使用通配主机、本机地址或未指定地址')
  }
  return `${url.origin}/`
}

/**
 * Derive the bare authority accepted by official `connection.trustedHosts`.
 * HTTPS default port 443 is omitted, matching browser Host headers.
 * @param {string} publicUrl canonical public URL.
 * @returns {string} host or host:port.
 */
export function deriveTrustedAuthority(publicUrl) {
  return new URL(canonicalPublicUrl(publicUrl)).host
}

/**
 * Validate the plugin's deployment config without touching the file system or opening sockets.
 * @param {Record<string, unknown>} raw row config.
 * @returns {{ok: boolean, errors: string[], config: null | Record<string, unknown>}}
 */
export function validateDeploymentConfig(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ok: false,
      errors: ['插件配置缺少固定入口参数'],
      issues: [{ code: 'config-missing' }],
      config: null,
    }
  }
  const errors = []
  const issues = []
  const fail = (code, message, params) => {
    errors.push(message)
    issues.push(params === undefined ? { code } : { code, params })
  }
  const listenHost = typeof raw.listenHost === 'string' && raw.listenHost.trim() !== ''
    ? raw.listenHost.trim()
    : '127.0.0.1'
  const hostWithoutZone = listenHost.includes('%') ? listenHost.slice(0, listenHost.indexOf('%')) : listenHost
  if (net.isIP(hostWithoutZone) === 0) {
    fail('listen-host-invalid', '监听地址必须是单个具体 IP 字面量，例如 127.0.0.1')
  } else if (hostWithoutZone === '0.0.0.0' || hostWithoutZone === '::') {
    fail('listen-host-wildcard', '监听地址不能是通配地址')
  }
  const lanAccess = raw.lanAccess === true
  const listenPortMissing = raw.listenPort === undefined || raw.listenPort === null || String(raw.listenPort).trim() === ''
  const listenPort = listenPortMissing && lanAccess ? 3091 : Number(raw.listenPort)
  if (!Number.isInteger(listenPort) || listenPort < 1 || listenPort > 65535) {
    fail('listen-port-invalid', '固定入口端口未配置或无效（需要 1–65535）')
  }

  let lanHosts = null
  let lanPort = null
  if (lanAccess) {
    if (raw.lanHosts !== undefined) lanHosts = normalizeLanHosts(raw.lanHosts, fail)
    if (raw.lanPort !== undefined && raw.lanPort !== null && raw.lanPort !== '') {
      const parsed = Number(raw.lanPort)
      if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
        fail('lan-port-invalid', '局域网 HTTP 端口未配置或无效（需要 1–65535）')
      } else {
        lanPort = parsed
      }
    }
  }

  const publicUrlText = typeof raw.publicUrl === 'string' ? raw.publicUrl.trim() : ''
  const certFile = typeof raw.certFile === 'string' ? raw.certFile.trim() : ''
  const keyFile = typeof raw.keyFile === 'string' ? raw.keyFile.trim() : ''
  const httpsEnabled = !lanAccess || publicUrlText !== ''
  let publicUrl = null
  if (httpsEnabled) {
    try {
      publicUrl = canonicalPublicUrl(raw.publicUrl)
    } catch (error) {
      const code = typeof error?.code === 'string' && error.code.startsWith('public-url-')
        ? error.code
        : 'public-url-invalid'
      fail(code, error instanceof Error ? error.message : String(error))
    }
    if (certFile === '' || !path.isAbsolute(certFile)) fail('cert-path-required', '证书文件必须配置为绝对路径')
    if (keyFile === '' || !path.isAbsolute(keyFile)) fail('key-path-required', '私钥文件必须配置为绝对路径')
  }

  if (errors.length > 0) return { ok: false, errors, issues, config: null }
  return {
    ok: true,
    errors: [],
    issues: [],
    config: {
      listenHost,
      listenPort,
      httpsEnabled,
      publicUrl: httpsEnabled ? publicUrl : null,
      publicAuthority: httpsEnabled && publicUrl !== null ? deriveTrustedAuthority(publicUrl) : null,
      certFile: httpsEnabled ? certFile : '',
      keyFile: httpsEnabled ? keyFile : '',
      lanAccess,
      lanHosts,
      lanPort,
    },
  }
}

/**
 * Read the certificate pair once, validate the key pair, expiry and DNS/IP coverage.
 * @param {{certFile: string, keyFile: string, publicUrl: string}} config validated config.
 * @returns {{cert: string, key: string, validTo: string, subject: string}}
 */
export function readAndValidateTls(config) {
  let cert
  let key
  try {
    cert = fs.readFileSync(config.certFile, 'utf8')
    key = fs.readFileSync(config.keyFile, 'utf8')
  } catch (error) {
    throw codedError('tls-read-failed', `无法读取 TLS 证书或私钥：${error instanceof Error ? error.message : String(error)}`, {
      detail: error instanceof Error ? error.message : String(error),
    })
  }
  if (cert.trim() === '' || key.trim() === '') throw codedError('tls-empty', 'TLS 证书或私钥为空')
  try {
    tls.createSecureContext({ cert, key })
  } catch (error) {
    throw codedError('tls-invalid', `TLS 证书与私钥无效或不匹配：${error instanceof Error ? error.message : String(error)}`, {
      detail: error instanceof Error ? error.message : String(error),
    })
  }
  let x509
  try {
    x509 = new X509Certificate(cert)
  } catch (error) {
    throw codedError('tls-parse-failed', `无法解析 TLS 证书：${error instanceof Error ? error.message : String(error)}`, {
      detail: error instanceof Error ? error.message : String(error),
    })
  }
  const now = Date.now()
  const validFrom = Date.parse(x509.validFrom)
  const validTo = Date.parse(x509.validTo)
  if (!Number.isFinite(validFrom) || !Number.isFinite(validTo) || now < validFrom) {
    throw codedError('tls-not-yet-valid', 'TLS 证书尚未生效')
  }
  if (now >= validTo) throw codedError('tls-expired', 'TLS 证书已过期，请先续期或更换证书')

  const rawHost = new URL(config.publicUrl).hostname.replace(/^\[|\]$/g, '')
  const matches = net.isIP(rawHost) !== 0 ? x509.checkIP(rawHost) : x509.checkHost(rawHost)
  if (matches === undefined) {
    throw codedError('tls-host-mismatch', `TLS 证书不覆盖对外域名 ${rawHost}`, { host: rawHost })
  }
  return { cert, key, validTo: x509.validTo, subject: x509.subject.replaceAll('\n', ', ') }
}

/**
 * Append Secure to one Set-Cookie value without changing its name, value or other attributes.
 * @param {string} cookie raw Set-Cookie header value.
 * @returns {string} cookie safe for delivery over the TLS ingress.
 */
export function secureSetCookie(cookie) {
  return /(?:^|;)\s*secure\s*(?:;|$)/i.test(cookie) ? cookie : `${cookie}; Secure`
}

/**
 * HTTP edges cannot store Secure cookies; the official service may still add
 * Secure because the advertised public URL is HTTPS.
 * @param {string} cookie raw Set-Cookie header value.
 * @returns {string} cookie without Secure attributes.
 */
export function insecureSetCookie(cookie) {
  return cookie
    .split(';')
    .filter(part => part.trim().toLowerCase() !== 'secure')
    .join(';')
}

function connectionTokens(headers) {
  const value = headers.connection ?? headers['proxy-connection']
  if (typeof value !== 'string') return new Set()
  return new Set(value.split(',').map(part => part.trim().toLowerCase()).filter(Boolean))
}

function requestHeaders(req, upgrade) {
  const skip = connectionTokens(req.headers)
  const headers = {}
  for (const [name, value] of Object.entries(req.headers)) {
    if (value === undefined) continue
    const lower = name.toLowerCase()
    if (lower === 'connection' || lower === 'upgrade') continue
    if (HOP_BY_HOP.has(lower) || skip.has(lower)) continue
    headers[lower] = value
  }
  if (upgrade) {
    headers.connection = 'Upgrade'
    headers.upgrade = req.headers.upgrade
  }
  return headers
}

function responseHeaders(upstreamHeaders, cookieMapper = secureSetCookie) {
  const skip = connectionTokens(upstreamHeaders)
  const headers = {}
  for (const [name, value] of Object.entries(upstreamHeaders)) {
    if (value === undefined) continue
    const lower = name.toLowerCase()
    if (HOP_BY_HOP.has(lower) || skip.has(lower)) continue
    headers[lower] = value
  }
  const setCookie = headers['set-cookie']
  if (setCookie !== undefined) {
    headers['set-cookie'] = (Array.isArray(setCookie) ? setCookie : [setCookie]).map(cookieMapper)
  }
  return headers
}

function rawResponseHead(res, { stripFraming = false } = {}) {
  const lines = [`HTTP/1.1 ${res.statusCode ?? 502} ${res.statusMessage ?? ''}`]
  for (let index = 0; index < res.rawHeaders.length; index += 2) {
    const name = res.rawHeaders[index]
    // Node hands the response stream already de-chunked, so raw framing headers
    // copied from upstream would desynchronise a rejected upgrade response.
    if (stripFraming && HOP_BY_HOP.has(name.toLowerCase())) continue
    lines.push(`${name}: ${res.rawHeaders[index + 1]}`)
  }
  if (stripFraming) lines.push('Connection: close')
  return `${lines.join('\r\n')}\r\n\r\n`
}

/** @returns {{host: string, port: number}|undefined} connected address of the official Web server. */
export function upstreamAddress(webServer) {
  const port = Number(webServer?.port)
  if (!Number.isInteger(port) || port < 1 || port > 65535) return undefined
  let host = webServer?.host
  if (typeof host !== 'string' || host === '') {
    try {
      const origin = new URL(webServer.getOrigin())
      host = origin.hostname.replace(/^\[|\]$/g, '')
    } catch {
      return undefined
    }
  }
  if (host.startsWith('[') && host.endsWith(']')) host = host.slice(1, -1)
  return { host, port }
}

function badGateway(res) {
  if (res.headersSent) {
    res.destroy()
    return
  }
  const body = '手机连接入口暂时无法连接桌面服务。请确认桌面端仍在运行，然后重试。'
  res.writeHead(502, {
    'content-type': 'text/plain; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
  })
  res.end(body)
}

function createIngressServer({ webServer, tls: material, cookieMapper, onRuntimeError }) {
  const sockets = new Set()
  const upstreamSockets = new Set()
  let listening = false
  let closeRequested = false
  let server

  const onRequest = (req, res) => {
    const target = upstreamAddress(webServer)
    if (target === undefined) {
      badGateway(res)
      return
    }
    let upstreamReq
    try {
      upstreamReq = http.request({
        host: target.host,
        port: target.port,
        method: req.method,
        path: req.url,
        headers: requestHeaders(req, false),
      })
    } catch {
      badGateway(res)
      return
    }
    upstreamReq.on('response', upstreamRes => {
      const status = upstreamRes.statusCode ?? 502
      const headers = responseHeaders(upstreamRes.headers, cookieMapper)
      if (upstreamRes.statusMessage === undefined) res.writeHead(status, headers)
      else res.writeHead(status, upstreamRes.statusMessage, headers)
      upstreamRes.on('error', () => res.destroy())
      upstreamRes.pipe(res)
    })
    upstreamReq.on('error', () => badGateway(res))
    req.on('aborted', () => upstreamReq.destroy())
    res.on('close', () => {
      if (!res.writableEnded) upstreamReq.destroy()
    })
    req.pipe(upstreamReq)
  }

  const onUpgrade = (req, socket, head) => {
    const target = upstreamAddress(webServer)
    if (target === undefined || typeof req.headers.upgrade !== 'string') {
      socket.end('HTTP/1.1 502 Bad Gateway\r\nConnection: close\r\nContent-Length: 0\r\n\r\n')
      return
    }
    let upstreamReq
    try {
      upstreamReq = http.request({
        host: target.host,
        port: target.port,
        method: req.method ?? 'GET',
        path: req.url,
        headers: requestHeaders(req, true),
      })
    } catch {
      socket.end('HTTP/1.1 502 Bad Gateway\r\nConnection: close\r\nContent-Length: 0\r\n\r\n')
      return
    }
    const fail = () => {
      if (socket.writable) {
        socket.end('HTTP/1.1 502 Bad Gateway\r\nConnection: close\r\nContent-Length: 0\r\n\r\n')
      } else {
        socket.destroy()
      }
    }
    upstreamReq.on('upgrade', (upstreamRes, upstreamSocket, upstreamHead) => {
      upstreamSockets.add(upstreamSocket)
      upstreamSocket.on('close', () => upstreamSockets.delete(upstreamSocket))
      const closeUpstreamSocket = () => {
        try { upstreamSocket.resetAndDestroy?.() } catch {}
        upstreamSocket.destroy()
      }
      socket.write(rawResponseHead(upstreamRes))
      if (upstreamHead.length > 0) socket.write(upstreamHead)
      if (head.length > 0) upstreamSocket.write(head)
      upstreamSocket.on('error', () => socket.destroy())
      socket.on('error', () => upstreamSocket.destroy())
      socket.on('close', closeUpstreamSocket)
      upstreamSocket.pipe(socket)
      socket.pipe(upstreamSocket)
    })
    upstreamReq.on('response', upstreamRes => {
      socket.write(rawResponseHead(upstreamRes, { stripFraming: true }))
      upstreamRes.on('error', () => socket.destroy())
      upstreamRes.pipe(socket)
    })
    upstreamReq.on('error', fail)
    socket.on('error', () => upstreamReq.destroy())
    socket.on('close', () => upstreamReq.destroy())
    upstreamReq.end()
  }

  return {
    get listening() { return listening },
    /** Actual bound address while listening; useful to callers that bind an explicit port. */
    get address() { return server?.address() ?? null },
    /** Bind once. Errors reject and leave no listener; the desktop Host is never involved. */
    async listen(host, port) {
      server = material === null || material === undefined
        ? http.createServer(onRequest)
        : https.createServer({ cert: material.cert, key: material.key }, onRequest)
      server.on('connection', socket => {
        sockets.add(socket)
        socket.on('close', () => sockets.delete(socket))
      })
      server.on('upgrade', onUpgrade)
      server.on('clientError', (_error, socket) => {
        if (socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n')
        else socket.destroy()
      })
      await new Promise((resolve, reject) => {
        const onError = error => reject(error)
        server.once('error', onError)
        server.listen({ host, port, exclusive: true }, () => {
          server.off('error', onError)
          if (closeRequested) {
            server.close(() => resolve())
            return
          }
          listening = true
          server.on('error', error => onRuntimeError?.(error))
          resolve()
        })
      })
    },
    /** Stop accepting traffic and destroy HTTP, WebSocket and idle sockets owned by this ingress. */
    async close() {
      closeRequested = true
      listening = false
      if (server === undefined) return
      for (const socket of sockets) socket.destroy()
      sockets.clear()
      for (const socket of upstreamSockets) {
        try { socket.resetAndDestroy?.() } catch {}
        socket.destroy()
      }
      upstreamSockets.clear()
      await new Promise(resolve => {
        if (!server.listening) {
          resolve()
          return
        }
        server.close(() => resolve())
        server.closeAllConnections?.()
      })
    },
  }
}

/**
 * Create a TLS reverse proxy that follows the official Web server's current port on every request.
 * It never reads, rewrites, or replays Harness credentials; only Secure is added at the TLS edge.
 * @param {{webServer: {host?: string, port?: number, getOrigin?: () => string}, tls: {cert: string, key: string}, onRuntimeError?: (error: Error) => void}} options
 */
export function createStableIngressServer({ webServer, tls: material, onRuntimeError }) {
  return createIngressServer({ webServer, tls: material, cookieMapper: secureSetCookie, onRuntimeError })
}

/**
 * Create the optional plain-HTTP LAN ingress. It proxies to the same official
 * Web server and removes Secure from cookies because the advertised public URL
 * is HTTPS while this edge is plain HTTP.
 * @param {{webServer: {host?: string, port?: number, getOrigin?: () => string}, onRuntimeError?: (error: Error) => void}} options
 */
export function createHttpIngressServer({ webServer, onRuntimeError }) {
  return createIngressServer({ webServer, tls: null, cookieMapper: insecureSetCookie, onRuntimeError })
}
