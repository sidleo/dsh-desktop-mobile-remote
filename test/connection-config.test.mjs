import assert from 'node:assert/strict'
import test from 'node:test'
import {
  CONNECTION_ROW_ID,
  ConnectionConfigError,
  readRemoteConnectionConfig,
  updateRemoteConnectionConfig,
} from '../lib/connection-config.mjs'

function fakeEditor({ inherited = {}, override = {}, editError } = {}) {
  const entry = { options: { id: CONNECTION_ROW_ID } }
  const state = { inherited: structuredClone(inherited), override: structuredClone(override) }
  const calls = []
  return {
    entry,
    calls,
    state,
    configuration() {
      return [{ entry, inherited: state.inherited, override: state.override, inserted: false }]
    },
    async edit(target, change) {
      calls.push(target)
      if (editError) throw editError
      const next = change(structuredClone(state.override), structuredClone(state.inherited))
      state.override = structuredClone(next)
    },
  }
}

async function configError(promise) {
  try {
    await promise
  } catch (error) {
    assert.ok(error instanceof ConnectionConfigError, String(error))
    return error
  }
  assert.fail('expected a ConnectionConfigError')
}

test('reads effective remote-connection values over defaults and both layers', () => {
  const editor = fakeEditor({
    inherited: { ticketLifetimeMs: 90_000, pairing: { maxRequests: 10 } },
    override: { cookieMaxAgeDays: 45, logoutRealm: 'dsh-desktop-mobile', pairing: { maxRetries: 5 } },
  })
  const result = readRemoteConnectionConfig(editor)
  assert.equal(result.values.cookieMaxAgeDays, 45)
  assert.equal(result.values.browserLogout, 'revoke')
  assert.equal(result.values.logoutRealm, 'dsh-desktop-mobile')
  assert.equal(result.values.logoutCloseTimeoutMs, 3000)
  assert.equal(result.values.ticketLifetimeMs, 90_000)
  assert.equal(result.values.pollIntervalMs, 1000)
  assert.deepEqual(result.values.pairing, {
    requestTtlMs: 300_000,
    maxRequests: 10,
    requestIntervalMs: 1000,
    pollIntervalMs: 2000,
    requestTimeoutMs: 10_000,
    maxRetries: 5,
    retryMaxDelayMs: 10_000,
  })
  assert.equal(result.defaults.cookieMaxAgeDays, 30)
  assert.equal(result.defaults.logoutRealm, null)
  assert.deepEqual(result.defaults.pairing, {
    requestTtlMs: 300_000,
    maxRequests: 32,
    requestIntervalMs: 1000,
    pollIntervalMs: 2000,
    requestTimeoutMs: 10_000,
    maxRetries: 3,
    retryMaxDelayMs: 10_000,
  })
})

test('reads defaults when the row has no explicit config', () => {
  const result = readRemoteConnectionConfig(fakeEditor())
  assert.equal(result.values.cookieMaxAgeDays, 30)
  assert.equal(result.values.logoutRealm, null)
  assert.equal(result.values.pairing.retryMaxDelayMs, 10_000)
})

test('updates only provided fields and preserves other override and pairing fields', async () => {
  const editor = fakeEditor({
    override: {
      logoutRealm: 'old-realm',
      cookieMaxAgeDays: 30,
      someFutureField: 'keep-me',
      pairing: { maxRequests: 32, requestIntervalMs: 1500 },
    },
  })
  const result = await updateRemoteConnectionConfig(editor, {
    cookieMaxAgeDays: 45,
    browserLogout: 'none',
    logoutRealm: 'new-realm',
    logoutCloseTimeoutMs: 5000,
    ticketLifetimeMs: 90_000,
    pollIntervalMs: 1500,
    pairing: { maxRequests: 40, pollIntervalMs: 2500, requestTtlMs: 300_000, retryMaxDelayMs: 2500 },
  })
  assert.equal(editor.calls.length, 1)
  assert.equal(editor.calls[0], editor.entry)
  assert.deepEqual(editor.state.override, {
    logoutRealm: 'new-realm',
    cookieMaxAgeDays: 45,
    someFutureField: 'keep-me',
    browserLogout: 'none',
    logoutCloseTimeoutMs: 5000,
    ticketLifetimeMs: 90_000,
    pollIntervalMs: 1500,
    pairing: {
      maxRequests: 40,
      requestIntervalMs: 1500,
      pollIntervalMs: 2500,
      requestTtlMs: 300_000,
      retryMaxDelayMs: 2500,
    },
  })
  assert.equal(result.values.cookieMaxAgeDays, 45)
  assert.equal(result.values.logoutRealm, 'new-realm')
  assert.equal(result.values.browserLogout, 'none')
  assert.equal(result.values.pairing.requestIntervalMs, 1500)
  assert.equal(result.values.pairing.pollIntervalMs, 2500)
  assert.equal(result.values.pairing.maxRequests, 40)
})

test('clearing logoutRealm removes only that override key', async () => {
  const editor = fakeEditor({
    override: { logoutRealm: 'old-realm', cookieMaxAgeDays: 40 },
  })
  const result = await updateRemoteConnectionConfig(editor, { logoutRealm: null })
  assert.deepEqual(editor.state.override, { cookieMaxAgeDays: 40 })
  assert.equal(result.values.logoutRealm, null)
  assert.equal(result.values.cookieMaxAgeDays, 40)
})

test('empty patch returns current values without editing', async () => {
  const editor = fakeEditor({ override: { cookieMaxAgeDays: 40 } })
  const result = await updateRemoteConnectionConfig(editor, {})
  assert.equal(editor.calls.length, 0)
  assert.equal(result.values.cookieMaxAgeDays, 40)
})

test('rejects invalid fields before touching the config editor', async () => {
  const editor = fakeEditor()
  for (const [patch, path] of [
    [{ unknown: 1 }, 'unknown'],
    [{ cookieMaxAgeDays: 0 }, 'cookieMaxAgeDays'],
    [{ cookieMaxAgeDays: 1.5 }, 'cookieMaxAgeDays'],
    [{ cookieMaxAgeDays: '30' }, 'cookieMaxAgeDays'],
    [{ pollIntervalMs: 99 }, 'pollIntervalMs'],
    [{ logoutCloseTimeoutMs: 2_147_483_648 }, 'logoutCloseTimeoutMs'],
    [{ browserLogout: 'sometimes' }, 'browserLogout'],
    [{ logoutRealm: '' }, 'logoutRealm'],
    [{ logoutRealm: '   ' }, 'logoutRealm'],
    [{ logoutRealm: 12 }, 'logoutRealm'],
    [{ pairing: { maxRequests: 0 } }, 'pairing.maxRequests'],
    [{ pairing: { maxRetries: -1 } }, 'pairing.maxRetries'],
    [{ pairing: { retryMaxDelayMs: 2_147_483_648 } }, 'pairing.retryMaxDelayMs'],
    [{ pairing: { nope: 1 } }, 'pairing.nope'],
    [{ pairing: [] }, 'pairing'],
  ]) {
    const error = await configError(updateRemoteConnectionConfig(editor, patch))
    assert.equal(error.code, 'config-invalid', JSON.stringify(patch))
    assert.ok(error.details.errors.some(item => item.path === path), `${JSON.stringify(patch)} should report ${path}`)
  }
  assert.equal(editor.calls.length, 0)
})

test('enforces cross-field pairing limits against the resulting values', async () => {
  const editor = fakeEditor()
  let error = await configError(updateRemoteConnectionConfig(editor, { pairing: { requestTtlMs: 2000 } }))
  assert.equal(error.code, 'config-invalid')
  assert.equal(error.details.errors[0].path, 'pairing.requestTtlMs')
  error = await configError(updateRemoteConnectionConfig(editor, { pairing: { retryMaxDelayMs: 1999 } }))
  assert.equal(error.details.errors[0].path, 'pairing.retryMaxDelayMs')
  assert.equal(editor.calls.length, 0)
  // Same patch passes once the poll interval moves with the other fields.
  const result = await updateRemoteConnectionConfig(editor, {
    pairing: { pollIntervalMs: 2000, requestTtlMs: 2001, retryMaxDelayMs: 2000 },
  })
  assert.equal(editor.calls.length, 1)
  assert.equal(result.values.pairing.requestTtlMs, 2001)
  assert.equal(result.values.pairing.retryMaxDelayMs, 2000)
  // Current inherited values are used for fields omitted from the patch.
  const editor2 = fakeEditor({ inherited: { pairing: { pollIntervalMs: 5000 } } })
  error = await configError(updateRemoteConnectionConfig(editor2, { pairing: { requestTtlMs: 4000 } }))
  assert.equal(error.details.errors[0].path, 'pairing.requestTtlMs')
})

test('reports unavailable, missing-row and read failures as stable error codes', async () => {
  const readError = editor => {
    try {
      readRemoteConnectionConfig(editor)
    } catch (error) {
      assert.ok(error instanceof ConnectionConfigError, String(error))
      return error
    }
    assert.fail('expected a ConnectionConfigError')
  }
  let error = readError(null)
  assert.equal(error.code, 'config-unavailable')
  error = readError({})
  assert.equal(error.code, 'config-unavailable')
  error = readError({ configuration: () => [] })
  assert.equal(error.code, 'config-row-missing')
  error = readError({
    configuration() { throw new Error('broken profile') },
  })
  assert.equal(error.code, 'config-read-failed')
  assert.equal(error.details.detail, 'broken profile')
  error = readError({ configuration: () => ({}) })
  assert.equal(error.code, 'config-row-missing')
})

test('wraps config editor write failures and keeps the detail', async () => {
  const editor = fakeEditor({ editError: new Error('plugin failed to start') })
  const error = await configError(updateRemoteConnectionConfig(editor, { cookieMaxAgeDays: 31 }))
  assert.equal(error.code, 'config-save-failed')
  assert.equal(error.details.detail, 'plugin failed to start')
  assert.equal(editor.calls.length, 1)
})

test('an edit that changes the entry reference is re-read after reconciliation', async () => {
  const entry = { options: { id: CONNECTION_ROW_ID } }
  const state = { override: {} }
  const editor = {
    configuration: () => [{ entry, inherited: {}, override: state.override, inserted: false }],
    async edit(_entry, change) {
      state.override = change(structuredClone(state.override), {})
    },
  }
  const result = await updateRemoteConnectionConfig(editor, { ticketLifetimeMs: 60_000 })
  assert.equal(result.values.ticketLifetimeMs, 60_000)
})
