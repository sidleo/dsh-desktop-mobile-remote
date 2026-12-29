import {
  LOGOUT_REALM,
  canonicalPublicUrl,
  createHttpIngressServer,
  createStableIngressServer,
  readAndValidateTls,
  selectLanAddresses,
  validateDeploymentConfig,
} from './lib/relay.mjs'
import {
  ConnectionConfigError,
  readRemoteConnectionConfig,
  updateRemoteConnectionConfig,
} from './lib/connection-config.mjs'
import {
  applyDeploymentRow,
  readDeploymentConfig,
  validateDeploymentValues,
} from './lib/deployment-config.mjs'

export const name = 'desktop-mobile-remote'
export const inject = ['webServer', 'webApp', 'connection']

const CHANNEL = '/desktop-mobile-remote'

function normalizeForComparison(value) {
  try {
    return canonicalPublicUrl(value)
  } catch {
    return value
  }
}

function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}

function issue(code, params) {
  return params === undefined ? { code } : { code, params }
}

function issueFromError(error, fallback = 'host-runtime-error') {
  if (error !== null && typeof error === 'object' && typeof error.code === 'string' && error.code.includes('-')) {
    return error.params === undefined ? issue(error.code) : issue(error.code, error.params)
  }
  return issue(fallback, { detail: messageOf(error) })
}

function configFailure(error, fallbackCode) {
  if (error instanceof ConnectionConfigError) {
    return {
      ok: false,
      error: {
        code: error.code,
        message: error.message,
        details: error.details ?? {},
      },
    }
  }
  const detail = messageOf(error)
  return {
    ok: false,
    error: { code: fallbackCode, message: detail, details: { detail } },
  }
}

function advertisedUrlOf(ctx) {
  try {
    return ctx.webApp?.getAdvertisedUrl?.() ?? null
  } catch {
    return null
  }
}

// Legacy Chinese wording for `blockers`; structured `issues` drive the localized panel.
const ISSUE_TEXT = {
  'config-missing': () => '插件配置缺少固定入口参数',
  'listen-host-invalid': () => '监听地址必须是单个具体 IP 字面量，例如 127.0.0.1',
  'listen-host-wildcard': () => '监听地址不能是通配地址',
  'listen-port-invalid': () => '固定入口端口未配置或无效（需要 1–65535）',
  'public-url-missing': () => '对外 HTTPS 地址未配置',
  'public-url-invalid': () => '对外地址不是有效的 URL',
  'public-url-not-https': () => '对外地址必须以 https:// 开头',
  'public-url-credentials': () => '对外地址不能包含用户名或密码',
  'public-url-not-root': () => '对外地址只支持站点根地址，不支持路径、查询参数或片段',
  'public-url-host-invalid': () => '对外地址不能使用通配主机、本机地址或未指定地址',
  'cert-path-required': () => '证书文件必须配置为绝对路径',
  'key-path-required': () => '私钥文件必须配置为绝对路径',
  'lan-host-invalid': () => '局域网监听地址必须是单个具体 IPv4 字面量列表',
  'lan-port-invalid': () => '局域网 HTTP 端口未配置或无效（需要 1–65535）',
  'lan-no-address': () => '未检测到可用的局域网 IPv4 地址',
  'lan-host-conflict': params => `局域网地址 ${params.host} 与固定入口监听地址冲突`,
  'lan-port-in-use': params => `局域网端口 ${params.host}:${params.port} 已被占用`,
  'lan-listen-failed': params => `局域网 HTTP 入口 ${params.host} 启动失败：${params.detail}`,
  'lan-authority-untrusted': params => `官方连接未信任局域网地址 ${params.authority}；请重新保存部署配置以同步受信任的 Host`,
  'lan-starting': () => '局域网 HTTP 入口正在启动',
  'lan-runtime-error': params => `局域网 HTTP 入口 ${params.host} 运行错误：${params.detail}`,
  'advertised-read-failed': params => `无法读取官方公布地址：${params.detail}`,
  'advertised-mismatch': params => `官方公布地址 ${params.advertisedUrl} 与固定入口 ${params.publicUrl} 不一致；请在部署配置中设置 web-runtime.publicUrl`,
  'trust-check-failed': params => `无法核对官方地址信任状态：${params.detail}`,
  'authority-untrusted': params => `官方连接未信任 ${params.authority}；请把该地址加入 connection.trustedHosts`,
  'remote-service-missing': () => '官方远程连接服务尚未加载',
  'host-starting': () => '固定 HTTPS 入口正在启动',
  'host-stopped': () => '固定 HTTPS 入口已停止',
  'host-not-listening': () => '固定 HTTPS 入口未在监听',
  'rpc-missing': () => '当前 DSH 版本缺少插件状态 RPC 接口，手机连接面板状态可能不可用',
  'rpc-register-failed': params => `无法注册手机连接状态接口：${params.detail}`,
  'host-runtime-error': params => `固定入口运行错误：${params.detail}`,
  'tls-read-failed': params => `无法读取 TLS 证书或私钥：${params.detail}`,
  'tls-empty': () => 'TLS 证书或私钥为空',
  'tls-invalid': params => `TLS 证书与私钥无效或不匹配：${params.detail}`,
  'tls-parse-failed': params => `无法解析 TLS 证书：${params.detail}`,
  'tls-not-yet-valid': () => 'TLS 证书尚未生效',
  'tls-expired': () => 'TLS 证书已过期，请先续期或更换证书',
  'tls-host-mismatch': params => `TLS 证书不覆盖对外域名 ${params.host}`,
  'port-in-use': params => `固定端口 ${params.host}:${params.port} 已被占用`,
  'listen-failed': params => `固定 HTTPS 入口启动失败：${params.detail}`,
}

function describeIssue(value) {
  const format = ISSUE_TEXT[value.code]
  return format === undefined ? String(value.code) : format(value.params ?? {})
}

function initialState() {
  return {
    phase: 'idle',
    listening: false,
    listenHost: null,
    listenPort: null,
    tls: null,
    startedAt: null,
    issues: [],
    registrationIssues: [],
    lanPort: null,
    lanEntries: [],
    lanIssues: [],
  }
}

function makeStatusReader(ctx, validation, state) {
  return function readStatus() {
    const issues = []
    const checks = { config: false, advertisedUrl: false, trusted: false, remoteConnection: false }
    const lanEnabled = validation.ok && validation.config.lanAccess === true
    const httpsEnabled = validation.ok ? validation.config.httpsEnabled === true : true
    const lan = { enabled: lanEnabled, port: state.lanPort, ready: false, addresses: [] }
    let advertisedUrl = null
    let publicUrl = validation.config?.publicUrl ?? null
    let publicAuthority = validation.config?.publicAuthority ?? null

    if (!validation.ok) {
      issues.push(...validation.issues)
    } else {
      checks.config = true
    }

    try {
      advertisedUrl = ctx.webApp.getAdvertisedUrl()
    } catch (error) {
      issues.push(issue('advertised-read-failed', { detail: messageOf(error) }))
    }
    if (publicUrl !== null && advertisedUrl !== null) {
      checks.advertisedUrl = normalizeForComparison(advertisedUrl) === publicUrl
      if (!checks.advertisedUrl) {
        issues.push(issue('advertised-mismatch', { advertisedUrl, publicUrl }))
      }
    }

    if (publicUrl !== null && publicAuthority !== null) {
      try {
        const root = new URL(publicUrl)
        const admission = ctx.bail(ctx.webServer, 'webserver/authorize', {
          headers: { host: root.host, origin: root.origin },
          method: 'GET',
          url: root,
          transport: 'http',
        }, 'anonymous')
        checks.trusted = admission?.kind === 'allow'
        if (!checks.trusted) {
          issues.push(issue('authority-untrusted', { authority: publicAuthority }))
        }
      } catch (error) {
        issues.push(issue('trust-check-failed', { detail: messageOf(error) }))
      }
    }

    checks.remoteConnection = ctx.get('remoteConnection') !== undefined
    if (!checks.remoteConnection) {
      issues.push(issue('remote-service-missing'))
    }

    if (validation.ok) {
      issues.push(...state.issues)
      if (httpsEnabled && state.issues.length === 0 && state.registrationIssues.length === 0) {
        if (state.phase === 'starting' || state.phase === 'idle') {
          issues.push(issue('host-starting'))
        }
        if (state.phase === 'closed') issues.push(issue('host-stopped'))
        if (state.phase === 'listening' && !state.listening) issues.push(issue('host-not-listening'))
      }
    }
    if (lanEnabled) {
      const lanIssues = [...state.lanIssues]
      for (const entry of state.lanEntries) {
        const authority = `${entry.host}:${entry.port}`
        let trusted = false
        try {
          const root = new URL(`http://${authority}/`)
          const admission = ctx.bail(ctx.webServer, 'webserver/authorize', {
            headers: { host: root.host, origin: root.origin },
            method: 'GET',
            url: root,
            transport: 'http',
          }, 'anonymous')
          trusted = admission?.kind === 'allow'
        } catch (error) {
          lanIssues.push(issue('trust-check-failed', { detail: messageOf(error) }))
        }
        if (!trusted) lanIssues.push(issue('lan-authority-untrusted', { authority }))
        if (!entry.listening && entry.issue === null && (state.phase === 'starting' || state.phase === 'idle')) {
          lanIssues.push(issue('lan-starting'))
        }
        if (entry.issue !== null) lanIssues.push(entry.issue)
        lan.addresses.push({
          host: entry.host,
          port: entry.port,
          url: `http://${authority}/`,
          listening: entry.listening,
          trusted,
        })
      }
      const uniqueLan = []
      const seenLan = new Set()
      for (const item of lanIssues) {
        const key = `${item.code}:${JSON.stringify(item.params ?? {})}`
        if (seenLan.has(key)) continue
        seenLan.add(key)
        uniqueLan.push(item)
      }
      issues.push(...uniqueLan)
      lan.ready = state.lanEntries.length > 0
        && state.lanEntries.every(entry => entry.listening && entry.issue === null)
        && uniqueLan.length === 0
    }
    issues.push(...state.registrationIssues)

    const combinedStateIssues = [...state.issues, ...state.registrationIssues]
    return {
      ready: issues.length === 0 && (!httpsEnabled || state.listening) && (!lanEnabled || lan.ready),
      blockers: [...new Set(issues.map(describeIssue))],
      issues,
      checks,
      lan,
      httpsEnabled,
      publicUrl,
      publicAuthority,
      advertisedUrl,
      logoutRealm: LOGOUT_REALM,
      relay: {
        phase: state.phase,
        listening: state.listening,
        listenHost: state.listenHost,
        listenPort: state.listenPort,
        error: combinedStateIssues.length > 0
          ? combinedStateIssues.map(describeIssue).join('；')
          : null,
        startedAt: state.startedAt,
      },
      tls: state.tls,
    }
  }
}

function preflight(ctx, config) {
  const issues = []
  let advertisedUrl = null
  try {
    advertisedUrl = ctx.webApp.getAdvertisedUrl()
  } catch (error) {
    issues.push(issue('advertised-read-failed', { detail: messageOf(error) }))
  }
  if (advertisedUrl !== null && normalizeForComparison(advertisedUrl) !== config.publicUrl) {
    issues.push(issue('advertised-mismatch', { advertisedUrl, publicUrl: config.publicUrl }))
  }
  try {
    const root = new URL(config.publicUrl)
    const admission = ctx.bail(ctx.webServer, 'webserver/authorize', {
      headers: { host: root.host, origin: root.origin },
      method: 'GET',
      url: root,
      transport: 'http',
    }, 'anonymous')
    if (admission?.kind !== 'allow') {
      issues.push(issue('authority-untrusted', { authority: config.publicAuthority }))
    }
  } catch (error) {
    issues.push(issue('trust-check-failed', { detail: messageOf(error) }))
  }
  return issues
}

export function apply(ctx, rawConfig) {
  const validation = validateDeploymentConfig(rawConfig)
  const state = initialState()
  const readStatus = makeStatusReader(ctx, validation, state)

  try {
    if (ctx.connection?.rpc?.handle !== undefined) {
      ctx.connection.rpc.handle(CHANNEL, async (endpoint, payload) => {
        if (endpoint === 'status') return { ok: true, value: readStatus() }
        if (endpoint === 'config.read') {
          try {
            return { ok: true, value: readRemoteConnectionConfig(ctx.get('configEditor')) }
          } catch (error) {
            return configFailure(error, 'config-read-failed')
          }
        }
        if (endpoint === 'config.update') {
          try {
            const values = payload !== null && typeof payload === 'object' ? payload.values : undefined
            return {
              ok: true,
              value: await updateRemoteConnectionConfig(ctx.get('configEditor'), values),
            }
          } catch (error) {
            return configFailure(error, 'config-save-failed')
          }
        }
        if (endpoint === 'deployment.read') {
          try {
            return {
              ok: true,
              value: readDeploymentConfig(ctx.get('configEditor'), {
                advertisedUrl: advertisedUrlOf(ctx),
                lanAddresses: selectLanAddresses(),
              }),
            }
          } catch (error) {
            return configFailure(error, 'config-read-failed')
          }
        }
        if (endpoint === 'deployment.validate') {
          try {
            const values = payload !== null && typeof payload === 'object' ? payload.values : undefined
            return {
              ok: true,
              value: await validateDeploymentValues(ctx.get('configEditor'), values, {
                advertisedUrl: advertisedUrlOf(ctx),
                lanAddresses: selectLanAddresses(),
              }),
            }
          } catch (error) {
            return configFailure(error, 'config-invalid')
          }
        }
        if (endpoint === 'deployment.applyRow') {
          try {
            const row = payload !== null && typeof payload === 'object' ? payload.row : undefined
            const values = payload !== null && typeof payload === 'object' ? payload.values : undefined
            return {
              ok: true,
              value: await applyDeploymentRow(ctx.get('configEditor'), row, values),
            }
          } catch (error) {
            return configFailure(error, 'config-save-failed')
          }
        }
        return {
          ok: false,
          error: { code: 'bad-request', message: `unknown endpoint: ${endpoint}`, details: {} },
        }
      })
    } else {
      state.registrationIssues.push(issue('rpc-missing'))
    }
  } catch (error) {
    state.registrationIssues.push(issue('rpc-register-failed', { detail: messageOf(error) }))
  }

  // Keep the fixed ingress owned by this plugin, not by remoteConnection:
  // saving the remote-connection row reloads that official plugin, and the
  // browser's in-flight save RPC and WebSocket must survive the reload.
  if (!validation.ok) {
    state.phase = 'disabled'
    return
  }
  const config = validation.config
  state.listenHost = config.listenHost
  state.listenPort = config.listenPort
  state.phase = 'starting'

  let relay
  let disposed = false
  ctx.effect(() => () => {
    disposed = true
    state.listening = false
    state.phase = 'closed'
    void relay?.close()
    for (const entry of state.lanEntries) {
      entry.listening = false
      void entry.relay?.close()
    }
  }, 'desktop-mobile-remote: fixed HTTPS ingress')

  const httpsEnabled = config.httpsEnabled === true
  if (httpsEnabled) {
    const issues = preflight(ctx, config)
    if (issues.length > 0) {
      state.phase = 'error'
      state.issues = issues
    } else {
      let material
      try {
        material = readAndValidateTls(config)
      } catch (error) {
        state.phase = 'error'
        state.issues = [issueFromError(error)]
        ctx.logger?.warn?.('desktop-mobile-remote: %s', describeIssue(state.issues[0]))
      }
      if (material !== undefined) {
        state.tls = { validTo: material.validTo, subject: material.subject }
        relay = createStableIngressServer({
          webServer: ctx.webServer,
          tls: material,
          onRuntimeError: error => {
            state.listening = false
            state.phase = 'error'
            state.issues = [issue('host-runtime-error', { detail: messageOf(error) })]
          },
        })
      }
    }
  }

  const settleLanOnly = () => {
    if (httpsEnabled || state.phase !== 'starting' || state.lanEntries.length === 0) return
    if (!state.lanEntries.every(entry => entry.listening || entry.issue !== null)) return
    state.phase = state.lanEntries.some(entry => entry.issue !== null) ? 'error' : 'listening'
    state.startedAt = new Date().toISOString()
  }

  if (config.lanAccess === true) {
    const lanHosts = config.lanHosts ?? selectLanAddresses()
    const lanPort = config.lanPort ?? config.listenPort
    state.lanPort = lanPort
    if (lanHosts.length === 0) state.lanIssues.push(issue('lan-no-address'))
    for (const host of lanHosts) {
      if (host === config.listenHost && lanPort === config.listenPort) {
        state.lanIssues.push(issue('lan-host-conflict', { host }))
        continue
      }
      const entry = { host, port: lanPort, relay: null, listening: false, issue: null }
      entry.relay = createHttpIngressServer({
        webServer: ctx.webServer,
        onRuntimeError: error => {
          entry.listening = false
          entry.issue = issue('lan-runtime-error', { host, detail: messageOf(error) })
        },
      })
      state.lanEntries.push(entry)
      void entry.relay.listen(host, lanPort).then(() => {
        if (disposed) return
        entry.listening = true
        settleLanOnly()
        ctx.logger?.info?.('desktop-mobile-remote: LAN HTTP ingress listening on %s:%d', host, lanPort)
      }).catch(error => {
        if (disposed) return
        entry.listening = false
        entry.issue = error?.code === 'EADDRINUSE'
          ? issue('lan-port-in-use', { host, port: lanPort })
          : issue('lan-listen-failed', { host, detail: messageOf(error) })
        settleLanOnly()
        ctx.logger?.warn?.('desktop-mobile-remote: %s', describeIssue(entry.issue))
      })
    }
  }

  if (relay !== undefined) {
    void relay.listen(config.listenHost, config.listenPort).then(() => {
      if (disposed) return
      state.listening = true
      state.phase = relay.listening ? 'listening' : 'closed'
      state.startedAt = new Date().toISOString()
      if (state.phase === 'listening') state.issues = []
      ctx.logger?.info?.('desktop-mobile-remote: fixed HTTPS ingress listening on %s:%d', config.listenHost, config.listenPort)
    }).catch(error => {
      if (disposed) return
      state.listening = false
      state.phase = 'error'
      state.issues = [error?.code === 'EADDRINUSE'
        ? issue('port-in-use', { host: config.listenHost, port: config.listenPort })
        : issue('listen-failed', { detail: messageOf(error) })]
      ctx.logger?.warn?.('desktop-mobile-remote: %s', describeIssue(state.issues[0]))
    })
  }
}
