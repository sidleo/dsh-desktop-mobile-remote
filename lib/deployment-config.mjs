/** Visual editing of deployment rows through DSH's config editor. */

import net from 'node:net'
import path from 'node:path'
import { ConnectionConfigError } from './connection-config.mjs'
import {
  canonicalPublicUrl,
  deriveTrustedAuthority,
  readAndValidateTls,
  validateDeploymentConfig,
} from './relay.mjs'

export const DEPLOYMENT_ROWS = Object.freeze({
  connection: 'connection',
  webRuntime: 'web-runtime',
  plugin: 'desktop-mobile-remote',
})

export const DEPLOYMENT_APPLY_ORDER = Object.freeze(['connection', 'webRuntime', 'plugin'])

const ROW_IDS = new Set(Object.values(DEPLOYMENT_ROWS))

function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function findTarget(editor, rowId) {
  if (editor === null || editor === undefined || typeof editor.configuration !== 'function') {
    throw new ConnectionConfigError('config-unavailable', 'The current DSH runtime has no configEditor service', {})
  }
  let rows
  try {
    rows = editor.configuration()
  } catch (error) {
    throw new ConnectionConfigError('config-read-failed', `Could not read the profile configuration: ${messageOf(error)}`, {
      detail: messageOf(error),
    })
  }
  const target = Array.isArray(rows)
    ? rows.find(row => row?.entry?.options?.id === rowId)
    : undefined
  if (target === undefined) {
    throw new ConnectionConfigError('config-row-missing', `The current profile has no "${rowId}" row`, { row: rowId })
  }
  return target
}

function readRow(target) {
  return {
    ...(isPlainObject(target.inherited) ? target.inherited : {}),
    ...(isPlainObject(target.override) ? target.override : {}),
  }
}

function canonicalOrNull(value) {
  if (typeof value !== 'string' || value.trim() === '') return null
  try {
    return canonicalPublicUrl(value)
  } catch {
    return null
  }
}

function parseAuthority(authority, scheme = 'http:') {
  try {
    return new URL(`${scheme}//${authority}`)
  } catch {
    return undefined
  }
}

/** Canonical `host` or `host:port` form used by the official connection plugin. */
function canonicalAuthority(entry, entryUrl) {
  const port = entryUrl.port !== ''
    ? entryUrl.port
    : new URL(`${entryUrl.protocol === 'http:' ? 'https:' : 'http:'}//${entry}`).port
  return port === '' ? entryUrl.hostname : `${entryUrl.hostname}:${port}`
}

/** Mirror the official bare-authority rule: an entry must survive parsing unchanged. */
function normalizeTrustedAuthority(entry) {
  const entryUrl = parseAuthority(entry)
  if (entryUrl === undefined) return null
  const normalized = entry.toLowerCase()
  return canonicalAuthority(entry, entryUrl) === normalized ? normalized : null
}

function normalizeTrustedHosts(value, errors) {
  if (!Array.isArray(value)) {
    errors.push({ code: 'trusted-host-invalid' })
    return null
  }
  const normalized = []
  let invalid = false
  for (const raw of value) {
    if (typeof raw !== 'string') {
      invalid = true
      continue
    }
    const entry = raw.trim()
    const authority = entry === '' ? null : normalizeTrustedAuthority(entry)
    if (authority === null) {
      invalid = true
      continue
    }
    if (!normalized.includes(authority)) normalized.push(authority)
  }
  if (invalid) errors.push({ code: 'trusted-host-invalid' })
  return normalized
}

/** Whether a configured authority list trusts the origin of a URL. */
export function isTrustedAuthorityUrl(rawUrl, trustedHosts) {
  let hostUrl
  try {
    hostUrl = new URL(rawUrl)
  } catch {
    return false
  }
  // The official web listener receives proxied plain HTTP requests, so its
  // Host comparison uses the `http:` default port even though the public URL
  // is HTTPS. That means an explicit `host:443` does not match the port-less
  // Host header browsers send for HTTPS, while `host` (or `host:80`) does.
  const requestHost = parseAuthority(hostUrl.host, 'http:')
  if (requestHost === undefined) return false
  return trustedHosts.some(entry => {
    const entryUrl = parseAuthority(entry, 'http:')
    if (entryUrl === undefined) return false
    return canonicalAuthority(entry, entryUrl) === entryUrl.hostname
      ? entryUrl.hostname === hostUrl.hostname
      : entryUrl.host === requestHost.host
  })
}

/** Whether a configured authority list trusts a canonical public URL. */
export function isTrustedPublicAuthority(publicUrl, trustedHosts) {
  let canonical
  try {
    canonical = canonicalPublicUrl(publicUrl)
  } catch {
    return false
  }
  return isTrustedAuthorityUrl(canonical, trustedHosts)
}

function dedupeErrors(errors) {
  const seen = new Set()
  const unique = []
  for (const error of errors) {
    const key = `${error.code}:${JSON.stringify(error.params ?? {})}`
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(error)
  }
  return unique
}

function checkPortAvailable(host, port) {
  return new Promise(resolve => {
    const server = net.createServer()
    let settled = false
    const finish = error => {
      if (settled) return
      settled = true
      try { server.close() } catch {}
      if (error === null) {
        resolve({ ok: true })
      } else if (error?.code === 'EADDRINUSE') {
        resolve({ ok: false, code: 'port-in-use', params: { host, port } })
      } else {
        resolve({ ok: false, code: 'listen-failed', params: { detail: messageOf(error) } })
      }
    }
    server.once('error', error => finish(error))
    try {
      server.listen({ host, port }, () => finish(null))
    } catch (error) {
      finish(error)
    }
  })
}

/**
 * Read the deployment fields from the official and plugin rows.
 * @param editor - the `ctx.configEditor` service.
 * @param options - optional advertised URL fallback for an unset web-runtime publicUrl.
 */
export function readDeploymentConfig(editor, options = {}) {
  const webConfig = readRow(findTarget(editor, DEPLOYMENT_ROWS.webRuntime))
  const connectionConfig = readRow(findTarget(editor, DEPLOYMENT_ROWS.connection))
  const pluginConfig = readRow(findTarget(editor, DEPLOYMENT_ROWS.plugin))

  const rawWebPublicUrl = typeof webConfig.publicUrl === 'string' && webConfig.publicUrl.trim() !== ''
    ? webConfig.publicUrl.trim()
    : null
  const pluginPublicRaw = typeof pluginConfig.publicUrl === 'string' ? pluginConfig.publicUrl.trim() : ''
  const displayCandidate = rawWebPublicUrl ?? (pluginPublicRaw !== '' ? pluginPublicRaw : '')
  const displayUrl = canonicalOrNull(displayCandidate) ?? displayCandidate
  const webRuntimePublicUrl = canonicalOrNull(rawWebPublicUrl) ?? rawWebPublicUrl
  const pluginPublicUrl = canonicalOrNull(pluginConfig.publicUrl) ?? (typeof pluginConfig.publicUrl === 'string' ? pluginConfig.publicUrl : null)
  const webCanonical = canonicalOrNull(webRuntimePublicUrl)
  const pluginCanonical = canonicalOrNull(pluginPublicUrl)
  const publicConfigured = rawWebPublicUrl !== null || pluginPublicRaw !== ''
  const trustedHosts = Array.isArray(connectionConfig.trustedHosts)
    ? connectionConfig.trustedHosts.filter(entry => typeof entry === 'string')
    : []
  const publicAuthority = webCanonical !== null
    ? deriveTrustedAuthority(webCanonical)
    : pluginCanonical !== null ? deriveTrustedAuthority(pluginCanonical) : null
  const listenPort = Number.isInteger(Number(pluginConfig.listenPort)) && String(pluginConfig.listenPort ?? '').trim() !== ''
    ? Number(pluginConfig.listenPort)
    : null
  const explicitLanPort = Number.isInteger(Number(pluginConfig.lanPort))
    && String(pluginConfig.lanPort ?? '').trim() !== ''
    ? Number(pluginConfig.lanPort)
    : null
  const lanAccess = pluginConfig.lanAccess === true
  const configuredLanHosts = Array.isArray(pluginConfig.lanHosts)
    ? pluginConfig.lanHosts.filter(entry => typeof entry === 'string' && entry.trim() !== '').map(entry => entry.trim())
    : []
  const detectedLanAddresses = Array.isArray(options.lanAddresses)
    ? options.lanAddresses.filter(entry => typeof entry === 'string' && entry.trim() !== '')
    : []
  const lanAddresses = configuredLanHosts.length > 0 ? [...new Set(configuredLanHosts)] : [...new Set(detectedLanAddresses)]

  return {
    values: {
      publicUrl: displayUrl,
      webRuntimePublicUrl,
      pluginPublicUrl,
      trustedHosts,
      listenHost: typeof pluginConfig.listenHost === 'string' && pluginConfig.listenHost.trim() !== ''
        ? pluginConfig.listenHost.trim()
        : '127.0.0.1',
      listenPort,
      certFile: typeof pluginConfig.certFile === 'string' ? pluginConfig.certFile : '',
      keyFile: typeof pluginConfig.keyFile === 'string' ? pluginConfig.keyFile : '',
      lanAccess,
      lanPort: explicitLanPort ?? listenPort,
    },
    meta: {
      publicConfigured,
      publicUrlMatches: !publicConfigured || (webCanonical !== null && pluginCanonical !== null && webCanonical === pluginCanonical),
      trusted: !publicConfigured || (webCanonical !== null && isTrustedPublicAuthority(webCanonical, trustedHosts)),
      publicAuthority,
      lanAddresses,
      lanPortExplicit: explicitLanPort !== null,
    },
  }
}

/**
 * Validate a complete desired deployment state without writing it. The returned
 * values are normalized and `changedRows` lists the rows that still need a write.
 */
export async function validateDeploymentValues(editor, rawValues, options = {}) {
  const current = readDeploymentConfig(editor, options)
  if (!isPlainObject(rawValues)) {
    throw new ConnectionConfigError('config-invalid', 'Invalid deployment configuration', {
      errors: [{ code: 'config-missing' }],
    })
  }
  const pluginTarget = findTarget(editor, DEPLOYMENT_ROWS.plugin)
  const pluginConfig = readRow(pluginTarget)
  const errors = []

  const publicUrlInput = Object.hasOwn(rawValues, 'publicUrl')
    ? rawValues.publicUrl
    : current.values.publicUrl
  const trustedHostsInput = Object.hasOwn(rawValues, 'trustedHosts')
    ? rawValues.trustedHosts
    : current.values.trustedHosts
  const trustedHosts = normalizeTrustedHosts(trustedHostsInput, errors)

  const lanAccessInput = Object.hasOwn(rawValues, 'lanAccess')
    ? rawValues.lanAccess === true
    : current.values.lanAccess
  const certFile = String(Object.hasOwn(rawValues, 'certFile') ? rawValues.certFile ?? '' : current.values.certFile).trim()
  const keyFile = String(Object.hasOwn(rawValues, 'keyFile') ? rawValues.keyFile ?? '' : current.values.keyFile).trim()
  const publicUrlText = String(publicUrlInput ?? '').trim()
  const publicEnabled = !lanAccessInput || publicUrlText !== ''
  let publicUrl = null
  if (publicEnabled) {
    try {
      publicUrl = canonicalPublicUrl(publicUrlInput)
    } catch (error) {
      errors.push({ code: typeof error?.code === 'string' && error.code.startsWith('public-url-') ? error.code : 'public-url-invalid' })
    }
  }

  const listenPortInput = Object.hasOwn(rawValues, 'listenPort')
    ? rawValues.listenPort
    : current.values.listenPort
  const listenPortMissing = listenPortInput === null || listenPortInput === undefined || String(listenPortInput).trim() === ''
  const listenPort = listenPortMissing && lanAccessInput ? 3091 : Number(listenPortInput)
  if (!Number.isInteger(listenPort) || listenPort < 1 || listenPort > 65535) {
    errors.push({ code: 'listen-port-invalid' })
  }
  const lanPort = current.meta.lanPortExplicit ? current.values.lanPort : listenPort
  if (publicEnabled) {
    if (certFile === '' || !path.isAbsolute(certFile)) errors.push({ code: 'cert-path-required' })
    if (keyFile === '' || !path.isAbsolute(keyFile)) errors.push({ code: 'key-path-required' })
  }

  const pluginCheck = validateDeploymentConfig({
    ...pluginConfig,
    publicUrl: publicEnabled ? (publicUrl ?? publicUrlInput) : '',
    listenPort,
    certFile: publicEnabled ? certFile : '',
    keyFile: publicEnabled ? keyFile : '',
    lanAccess: lanAccessInput,
  })
  for (const issue of pluginCheck.issues) errors.push(issue)

  if (publicEnabled && publicUrl !== null && trustedHosts !== null && !isTrustedPublicAuthority(publicUrl, trustedHosts)) {
    errors.push({ code: 'trusted-host-missing', params: { authority: deriveTrustedAuthority(publicUrl) } })
  }

  if (lanAccessInput) {
    if (current.meta.lanAddresses.length === 0) {
      errors.push({ code: 'lan-no-address' })
    } else if (Number.isInteger(lanPort) && lanPort >= 1 && lanPort <= 65535 && trustedHosts !== null) {
      for (const host of current.meta.lanAddresses) {
        const authority = `${host}:${lanPort}`
        if (!isTrustedAuthorityUrl(`http://${authority}/`, trustedHosts)) {
          errors.push({ code: 'trusted-host-missing', params: { authority } })
        }
      }
    }
  }

  if (publicEnabled && publicUrl !== null && certFile !== '' && keyFile !== '' && path.isAbsolute(certFile) && path.isAbsolute(keyFile)) {
    try {
      readAndValidateTls({ publicUrl, certFile, keyFile })
    } catch (error) {
      errors.push({ code: typeof error?.code === 'string' ? error.code : 'tls-invalid', params: error?.params })
    }
  }

  if (publicEnabled && publicUrl !== null
    && Number.isInteger(listenPort)
    && listenPort >= 1
    && listenPort <= 65535
    && listenPort !== current.values.listenPort) {
    const portCheck = await checkPortAvailable(current.values.listenHost, listenPort)
    if (!portCheck.ok) errors.push({ code: portCheck.code, params: portCheck.params })
  }

  const uniqueErrors = dedupeErrors(errors)
  if (uniqueErrors.length > 0) {
    throw new ConnectionConfigError('config-invalid', 'Invalid deployment configuration', { errors: uniqueErrors })
  }

  const normalized = {
    publicUrl: publicEnabled ? publicUrl : '',
    trustedHosts,
    listenPort,
    certFile: publicEnabled ? certFile : '',
    keyFile: publicEnabled ? keyFile : '',
    lanAccess: lanAccessInput,
    publicEnabled,
  }
  const webRuntimeCanonical = canonicalOrNull(current.values.webRuntimePublicUrl)
  const pluginCanonical = canonicalOrNull(current.values.pluginPublicUrl)
  const changedRows = []
  if (JSON.stringify(current.values.trustedHosts) !== JSON.stringify(trustedHosts)) changedRows.push('connection')
  if (publicEnabled ? webRuntimeCanonical !== publicUrl : webRuntimeCanonical !== null) changedRows.push('webRuntime')
  if ((publicEnabled ? pluginCanonical !== publicUrl : pluginCanonical !== null)
    || current.values.listenPort !== listenPort
    || current.values.certFile !== (publicEnabled ? certFile : '')
    || current.values.keyFile !== (publicEnabled ? keyFile : '')
    || current.values.lanAccess !== lanAccessInput) changedRows.push('plugin')

  return {
    values: { ...normalized, listenHost: current.values.listenHost },
    changedRows,
  }
}

async function editRow(editor, target, row, change) {
  if (typeof editor.edit !== 'function') {
    throw new ConnectionConfigError('config-unavailable', 'The current DSH runtime cannot edit configuration rows', {})
  }
  try {
    await editor.edit(target.entry, change)
  } catch (error) {
    if (error instanceof ConnectionConfigError) throw error
    throw new ConnectionConfigError('config-save-failed', `Could not save the ${row} deployment row: ${messageOf(error)}`, {
      row,
      detail: messageOf(error),
    })
  }
  return { row }
}

/**
 * Validate and persist one deployment row. Intermediate cross-row states are
 * allowed; the caller applies rows in dependency order and verifies the final state.
 */
export async function applyDeploymentRow(editor, row, rawValues) {
  const rowKey = Object.hasOwn(DEPLOYMENT_ROWS, row) ? row : Object.keys(DEPLOYMENT_ROWS).find(key => DEPLOYMENT_ROWS[key] === row)
  if (rowKey === undefined) {
    throw new ConnectionConfigError('config-invalid', 'Unknown deployment row', { errors: [{ code: 'config-missing' }] })
  }
  if (!isPlainObject(rawValues)) {
    throw new ConnectionConfigError('config-invalid', 'Invalid deployment row values', { errors: [{ code: 'config-missing' }] })
  }
  const target = findTarget(editor, DEPLOYMENT_ROWS[rowKey])
  const base = readRow(target)

  if (rowKey === 'connection') {
    for (const key of Object.keys(rawValues)) {
      if (key !== 'trustedHosts') {
        throw new ConnectionConfigError('config-invalid', `Unsupported deployment field: ${key}`, { errors: [{ code: 'config-missing' }] })
      }
    }
    const errors = []
    const trustedHosts = normalizeTrustedHosts(rawValues.trustedHosts, errors)
    if (errors.length > 0 || trustedHosts === null) {
      throw new ConnectionConfigError('config-invalid', 'Invalid trusted hosts', { errors })
    }
    return editRow(editor, target, rowKey, current => ({
      ...(isPlainObject(current) ? structuredClone(current) : {}),
      trustedHosts,
    }))
  }

  if (rowKey === 'webRuntime') {
    for (const key of Object.keys(rawValues)) {
      if (key !== 'publicUrl') {
        throw new ConnectionConfigError('config-invalid', `Unsupported deployment field: ${key}`, { errors: [{ code: 'config-missing' }] })
      }
    }
    if (rawValues.publicUrl === '') {
      return editRow(editor, target, rowKey, current => {
        const next = isPlainObject(current) ? structuredClone(current) : {}
        delete next.publicUrl
        return next
      })
    }
    let publicUrl
    try {
      publicUrl = canonicalPublicUrl(rawValues.publicUrl)
    } catch (error) {
      throw new ConnectionConfigError('config-invalid', 'Invalid public URL', {
        errors: [{ code: typeof error?.code === 'string' ? error.code : 'public-url-invalid' }],
      })
    }
    return editRow(editor, target, rowKey, current => ({
      ...(isPlainObject(current) ? structuredClone(current) : {}),
      publicUrl,
    }))
  }

  for (const key of Object.keys(rawValues)) {
    if (!['publicUrl', 'listenPort', 'certFile', 'keyFile', 'lanAccess'].includes(key)) {
      throw new ConnectionConfigError('config-invalid', `Unsupported deployment field: ${key}`, { errors: [{ code: 'config-missing' }] })
    }
  }
  const lanAccessProvided = Object.hasOwn(rawValues, 'lanAccess')
  const lanAccess = lanAccessProvided ? rawValues.lanAccess === true : base.lanAccess === true
  const publicUrlText = String(rawValues.publicUrl ?? '').trim()
  const certFile = String(rawValues.certFile ?? '').trim()
  const keyFile = String(rawValues.keyFile ?? '').trim()
  const publicEnabled = !lanAccess || publicUrlText !== ''
  let publicUrl = ''
  if (publicEnabled) {
    try {
      publicUrl = canonicalPublicUrl(rawValues.publicUrl)
    } catch (error) {
      throw new ConnectionConfigError('config-invalid', 'Invalid public URL', {
        errors: [{ code: typeof error?.code === 'string' ? error.code : 'public-url-invalid' }],
      })
    }
  }
  const listenPortMissing = rawValues.listenPort === null || rawValues.listenPort === undefined || String(rawValues.listenPort).trim() === ''
  const listenPort = listenPortMissing && lanAccess ? 3091 : Number(rawValues.listenPort)
  if (!Number.isInteger(listenPort) || listenPort < 1 || listenPort > 65535) {
    throw new ConnectionConfigError('config-invalid', 'Invalid listen port', { errors: [{ code: 'listen-port-invalid' }] })
  }
  if (publicEnabled && (certFile === '' || !path.isAbsolute(certFile))) {
    throw new ConnectionConfigError('config-invalid', 'Invalid certificate path', { errors: [{ code: 'cert-path-required' }] })
  }
  if (publicEnabled && (keyFile === '' || !path.isAbsolute(keyFile))) {
    throw new ConnectionConfigError('config-invalid', 'Invalid key path', { errors: [{ code: 'key-path-required' }] })
  }
  const next = {
    publicUrl: publicEnabled ? publicUrl : '',
    listenPort,
    certFile: publicEnabled ? certFile : '',
    keyFile: publicEnabled ? keyFile : '',
    ...(lanAccessProvided ? { lanAccess } : {}),
  }
  const merged = { ...base, ...next }
  const pluginCheck = validateDeploymentConfig(merged)
  if (!pluginCheck.ok) {
    throw new ConnectionConfigError('config-invalid', 'Invalid fixed ingress configuration', { errors: pluginCheck.issues })
  }
  if (pluginCheck.config.httpsEnabled) {
    try {
      readAndValidateTls({ publicUrl, certFile, keyFile })
    } catch (error) {
      throw new ConnectionConfigError('config-invalid', 'Invalid TLS configuration', {
        errors: [{ code: typeof error?.code === 'string' ? error.code : 'tls-invalid', params: error?.params }],
      })
    }
  }
  return editRow(editor, target, rowKey, current => ({
    ...(isPlainObject(current) ? structuredClone(current) : {}),
    ...next,
  }))
}

// Keep these values exported for callers that want to check row identity without
// duplicating the row ids in client or tests.
export { ROW_IDS }
