/** Visual editing of the official remote-connection row through DSH's config editor. */

export const CONNECTION_ROW_ID = 'remote-connection'

const MAX_TIMER_MS = 2_147_483_647
const MAX_SAFE = Number.MAX_SAFE_INTEGER

/** Mirrors the defaults of @deepseek-ai/dsh-client-remote-connection 0.4.0-rc.1. */
export const CONNECTION_CONFIG_DEFAULTS = Object.freeze({
  cookieMaxAgeDays: 30,
  browserLogout: 'revoke',
  logoutRealm: null,
  logoutCloseTimeoutMs: 3000,
  ticketLifetimeMs: 120_000,
  pollIntervalMs: 1000,
  pairing: Object.freeze({
    requestTtlMs: 300_000,
    maxRequests: 32,
    requestIntervalMs: 1000,
    pollIntervalMs: 2000,
    requestTimeoutMs: 10_000,
    maxRetries: 3,
    retryMaxDelayMs: 10_000,
  }),
})

const TOP_LEVEL_INTEGER_FIELDS = Object.freeze({
  cookieMaxAgeDays: { min: 1, max: MAX_SAFE },
  logoutCloseTimeoutMs: { min: 1, max: MAX_TIMER_MS },
  ticketLifetimeMs: { min: 1, max: MAX_TIMER_MS },
  pollIntervalMs: { min: 100, max: MAX_TIMER_MS },
})

const PAIRING_INTEGER_FIELDS = Object.freeze({
  requestTtlMs: { min: 1, max: MAX_TIMER_MS },
  maxRequests: { min: 1, max: MAX_SAFE },
  requestIntervalMs: { min: 1, max: MAX_TIMER_MS },
  pollIntervalMs: { min: 1, max: MAX_TIMER_MS },
  requestTimeoutMs: { min: 1, max: MAX_TIMER_MS },
  maxRetries: { min: 0, max: MAX_SAFE },
  retryMaxDelayMs: { min: 1, max: MAX_TIMER_MS },
})

const TOP_LEVEL_KEYS = new Set(['cookieMaxAgeDays', 'browserLogout', 'logoutRealm', 'pairing', ...Object.keys(TOP_LEVEL_INTEGER_FIELDS)])
const PAIRING_KEYS = new Set(Object.keys(PAIRING_INTEGER_FIELDS))

export class ConnectionConfigError extends Error {
  constructor(code, message, details = {}) {
    super(message)
    this.name = 'ConnectionConfigError'
    this.code = code
    this.details = details
  }
}

function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function defaults() {
  return { ...CONNECTION_CONFIG_DEFAULTS, pairing: { ...CONNECTION_CONFIG_DEFAULTS.pairing } }
}

/** Compose defaults, inherited layer and the editable layer into the raw shape understood by the plugin. */
function mergeConfig(...layers) {
  const result = defaults()
  for (const layer of layers) {
    if (!isPlainObject(layer)) continue
    for (const key of ['cookieMaxAgeDays', 'browserLogout', 'logoutRealm', 'logoutCloseTimeoutMs', 'ticketLifetimeMs', 'pollIntervalMs']) {
      if (Object.hasOwn(layer, key)) result[key] = layer[key]
    }
    if (isPlainObject(layer.pairing)) {
      for (const key of PAIRING_KEYS) {
        if (Object.hasOwn(layer.pairing, key)) result.pairing[key] = layer.pairing[key]
      }
    }
  }
  return result
}

function findTarget(editor) {
  if (editor === null || editor === undefined || typeof editor.configuration !== 'function') {
    throw new ConnectionConfigError('config-unavailable', 'The current DSH runtime has no configEditor service')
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
    ? rows.find(row => row?.entry?.options?.id === CONNECTION_ROW_ID)
    : undefined
  if (target === undefined) {
    throw new ConnectionConfigError('config-row-missing', `The current profile has no "${CONNECTION_ROW_ID}" row`)
  }
  return target
}

/**
 * Read effective, serializable values for the official remote-connection row.
 * @param editor - the injected `ctx.configEditor` service.
 * @returns effective values plus the defaults mirrored from the official plugin.
 */
export function readRemoteConnectionConfig(editor) {
  const target = findTarget(editor)
  return {
    values: mergeConfig(target.inherited, target.override),
    defaults: defaults(),
  }
}

function invalid(path, code, params) {
  return params === undefined ? { path, code } : { path, code, params }
}

function checkInteger(errors, path, value, { min, max }) {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) {
    errors.push(invalid(path, 'range', { min, max }))
    return undefined
  }
  return value
}

/** Validate a partial patch and return a detached normalized copy. */
function normalizePatch(patch) {
  const errors = []
  if (!isPlainObject(patch)) {
    throw new ConnectionConfigError('config-invalid', 'The configuration update must be an object', {
      errors: [invalid('', 'object')],
    })
  }
  for (const key of Object.keys(patch)) {
    if (!TOP_LEVEL_KEYS.has(key)) errors.push(invalid(key, 'unknown'))
  }
  const normalized = {}
  for (const [key, bounds] of Object.entries(TOP_LEVEL_INTEGER_FIELDS)) {
    if (!Object.hasOwn(patch, key)) continue
    const value = checkInteger(errors, key, patch[key], bounds)
    if (value !== undefined) normalized[key] = value
  }
  if (Object.hasOwn(patch, 'browserLogout')) {
    if (patch.browserLogout === 'revoke' || patch.browserLogout === 'none') {
      normalized.browserLogout = patch.browserLogout
    } else {
      errors.push(invalid('browserLogout', 'option'))
    }
  }
  if (Object.hasOwn(patch, 'logoutRealm')) {
    if (patch.logoutRealm === null) {
      normalized.logoutRealm = null
    } else if (typeof patch.logoutRealm === 'string' && patch.logoutRealm.trim() !== '') {
      normalized.logoutRealm = patch.logoutRealm.trim()
    } else {
      errors.push(invalid('logoutRealm', 'string'))
    }
  }
  if (Object.hasOwn(patch, 'pairing')) {
    if (!isPlainObject(patch.pairing)) {
      errors.push(invalid('pairing', 'object'))
    } else {
      for (const key of Object.keys(patch.pairing)) {
        if (!PAIRING_KEYS.has(key)) errors.push(invalid(`pairing.${key}`, 'unknown'))
      }
      const pairing = {}
      for (const [key, bounds] of Object.entries(PAIRING_INTEGER_FIELDS)) {
        if (!Object.hasOwn(patch.pairing, key)) continue
        const value = checkInteger(errors, `pairing.${key}`, patch.pairing[key], bounds)
        if (value !== undefined) pairing[key] = value
      }
      normalized.pairing = pairing
    }
  }
  if (errors.length > 0) {
    throw new ConnectionConfigError('config-invalid', 'Invalid remote connection configuration', { errors })
  }
  if (isPlainObject(normalized.pairing) && Object.keys(normalized.pairing).length === 0) {
    delete normalized.pairing
  }
  return normalized
}

function validateEffective(values) {
  const errors = []
  const { pairing } = values
  if (pairing.requestTtlMs <= pairing.pollIntervalMs) errors.push(invalid('pairing.requestTtlMs', 'requestTtl'))
  if (pairing.retryMaxDelayMs < pairing.pollIntervalMs) errors.push(invalid('pairing.retryMaxDelayMs', 'retryDelay'))
  if (errors.length > 0) {
    throw new ConnectionConfigError('config-invalid', 'Invalid remote connection configuration', { errors })
  }
}

/**
 * Validate and persist a partial update to the official remote-connection row.
 * DSH's config editor writes the active patch layer atomically, reloads the row and
 * rolls the file back when validation or activation fails.
 * @param editor - the injected `ctx.configEditor` service.
 * @param patch - only the fields the user changed; nested `pairing` holds changed limits.
 * @returns the effective values after the update, plus the official defaults.
 */
export async function updateRemoteConnectionConfig(editor, patch) {
  const target = findTarget(editor)
  const normalized = normalizePatch(patch)
  if (Object.keys(normalized).length === 0) {
    return {
      values: mergeConfig(target.inherited, target.override),
      defaults: defaults(),
    }
  }
  const finalValues = mergeConfig(target.inherited, target.override, normalized)
  validateEffective(finalValues)
  if (typeof editor.edit !== 'function') {
    throw new ConnectionConfigError('config-unavailable', 'The current DSH runtime cannot edit configuration rows')
  }
  try {
    await editor.edit(target.entry, current => {
      const base = isPlainObject(current) ? structuredClone(current) : {}
      for (const [key, value] of Object.entries(normalized)) {
        if (key === 'pairing') {
          const existing = isPlainObject(base.pairing) ? base.pairing : {}
          base.pairing = { ...existing, ...value }
        } else if (value === null) {
          delete base[key]
        } else {
          base[key] = value
        }
      }
      return base
    })
  } catch (error) {
    if (error instanceof ConnectionConfigError) throw error
    throw new ConnectionConfigError('config-save-failed', `Could not save the remote connection configuration: ${messageOf(error)}`, {
      detail: messageOf(error),
    })
  }
  let values = finalValues
  try {
    const updated = findTarget(editor)
    values = mergeConfig(updated.inherited, updated.override)
  } catch {
    // The write already succeeded; fall back to the values we just validated.
  }
  return { values, defaults: defaults() }
}
