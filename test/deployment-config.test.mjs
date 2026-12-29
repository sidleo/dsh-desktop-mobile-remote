import assert from 'node:assert/strict'
import net from 'node:net'
import test from 'node:test'
import {
  applyDeploymentRow,
  isTrustedPublicAuthority,
  readDeploymentConfig,
  validateDeploymentValues,
} from '../lib/deployment-config.mjs'
import { ConnectionConfigError } from '../lib/connection-config.mjs'
import { makeTlsFixture } from './helpers.mjs'

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer()
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address()
      server.close(() => resolve(port))
    })
  })
}

function fakeEditor(rows) {
  const entries = {}
  for (const [id, spec] of Object.entries(rows)) {
    entries[id] = {
      entry: { options: { id } },
      state: {
        inherited: structuredClone(spec.inherited ?? {}),
        override: structuredClone(spec.override ?? {}),
      },
    }
  }
  return {
    entries,
    configuration() {
      return Object.values(entries).map(({ entry, state }) => ({
        entry,
        inherited: state.inherited,
        override: state.override,
        inserted: false,
      }))
    },
    async edit(entry, change) {
      const row = Object.values(entries).find(item => item.entry === entry)
      if (row === undefined) throw new Error('unknown entry')
      row.state.override = change(structuredClone(row.state.override), structuredClone(row.state.inherited))
    },
  }
}

function deploymentEditor(tlsFixture, overrides = {}) {
  return fakeEditor({
    'web-runtime': {
      override: {
        publicUrl: 'https://example.com:8443/',
        openBrowser: false,
        trustedHosts: ['legacy-web-runtime-host'],
        ...overrides.webRuntime,
      },
    },
    connection: {
      override: {
        trustedHosts: ['example.com:8443'],
        recovery: { factor: 2 },
        ...overrides.connection,
      },
    },
    'desktop-mobile-remote': {
      override: {
        listenHost: '127.0.0.1',
        listenPort: 8443,
        publicUrl: 'https://example.com:8443/',
        certFile: tlsFixture.certFile,
        keyFile: tlsFixture.keyFile,
        keepMe: 'yes',
        ...overrides.plugin,
      },
    },
  })
}

function errorCodes(error) {
  return error.details.errors.map(entry => entry.code)
}

test('reads deployment values from all three rows with consistency metadata', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const editor = deploymentEditor(tlsFixture)
  const result = readDeploymentConfig(editor)
  assert.equal(result.values.publicUrl, 'https://example.com:8443/')
  assert.equal(result.values.webRuntimePublicUrl, 'https://example.com:8443/')
  assert.equal(result.values.pluginPublicUrl, 'https://example.com:8443/')
  assert.deepEqual(result.values.trustedHosts, ['example.com:8443'])
  assert.equal(result.values.listenHost, '127.0.0.1')
  assert.equal(result.values.listenPort, 8443)
  assert.equal(result.values.certFile, tlsFixture.certFile)
  assert.equal(result.meta.publicUrlMatches, true)
  assert.equal(result.meta.trusted, true)
  assert.equal(result.meta.publicAuthority, 'example.com:8443')
})

test('flags mismatched public URLs and missing trust entries', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const editor = deploymentEditor(tlsFixture, {
    connection: { trustedHosts: ['other.example.com'] },
    plugin: { publicUrl: 'https://mobile.example.com:8443/' },
  })
  const result = readDeploymentConfig(editor)
  assert.equal(result.meta.publicUrlMatches, false)
  assert.equal(result.meta.trusted, false)
  assert.equal(result.meta.publicAuthority, 'example.com:8443')
})

test('validates and normalizes a complete deployment change', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const port = await freePort()
  const editor = deploymentEditor(tlsFixture)
  const result = await validateDeploymentValues(editor, {
    publicUrl: `https://EXAMPLE.COM:${port}/`,
    trustedHosts: [` Example.COM:${port} `, 'example.com', 'example.com', 'example.com:443'],
    listenPort: port,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
  })
  assert.equal(result.values.publicUrl, `https://example.com:${port}/`)
  assert.deepEqual(result.values.trustedHosts, [`example.com:${port}`, 'example.com', 'example.com:443'])
  assert.equal(result.values.listenPort, port)
  assert.equal(result.values.listenHost, '127.0.0.1')
  assert.deepEqual(result.changedRows, ['connection', 'webRuntime', 'plugin'])
})

test('rejects invalid addresses, trust entries, paths and certificates', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const editor = deploymentEditor(tlsFixture)
  let error = await validateDeploymentValues(editor, {
    publicUrl: 'https://example.com/', trustedHosts: ['https://example.com'], listenPort: 70000,
    certFile: 'relative/cert.pem', keyFile: '/tmp/key.pem',
  }).then(() => null, caught => caught)
  assert.ok(error instanceof ConnectionConfigError)
  assert.equal(error.code, 'config-invalid')
  assert.ok(errorCodes(error).includes('trusted-host-invalid'))
  assert.ok(errorCodes(error).includes('listen-port-invalid'))
  assert.ok(errorCodes(error).includes('cert-path-required'))
  assert.ok(errorCodes(error).includes('trusted-host-missing'))

  error = await validateDeploymentValues(editor, {
    publicUrl: 'http://example.com/', trustedHosts: ['example.com'], listenPort: 8443,
    certFile: tlsFixture.certFile, keyFile: tlsFixture.keyFile,
  }).then(() => null, caught => caught)
  assert.ok(errorCodes(error).includes('public-url-not-https'))

  error = await validateDeploymentValues(editor, {
    publicUrl: 'https://other.example.com:8443/', trustedHosts: ['other.example.com:8443'], listenPort: 8443,
    certFile: tlsFixture.certFile, keyFile: tlsFixture.keyFile,
  }).then(() => null, caught => caught)
  assert.ok(errorCodes(error).includes('tls-host-mismatch'))
})

test('rejects a fixed ingress port that is already in use', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const occupied = net.createServer()
  await new Promise(resolve => occupied.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise(resolve => occupied.close(resolve)))
  const port = occupied.address().port
  const editor = deploymentEditor(tlsFixture)
  const error = await validateDeploymentValues(editor, {
    publicUrl: `https://example.com:${port}/`,
    trustedHosts: [`example.com:${port}`],
    listenPort: port,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
  }).then(() => null, caught => caught)
  assert.ok(error instanceof ConnectionConfigError)
  assert.ok(errorCodes(error).includes('port-in-use'))
})

test('updates one row at a time and preserves unrelated fields', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const editor = deploymentEditor(tlsFixture)
  await applyDeploymentRow(editor, 'connection', { trustedHosts: ['Example.COM:9443'] })
  assert.deepEqual(editor.entries.connection.state.override, {
    trustedHosts: ['example.com:9443'],
    recovery: { factor: 2 },
  })
  await applyDeploymentRow(editor, 'webRuntime', { publicUrl: 'https://example.com:9443/' })
  assert.deepEqual(editor.entries['web-runtime'].state.override, {
    publicUrl: 'https://example.com:9443/',
    openBrowser: false,
    trustedHosts: ['legacy-web-runtime-host'],
  })
  const port = await freePort()
  await applyDeploymentRow(editor, 'plugin', {
    publicUrl: `https://example.com:${port}/`,
    listenPort: port,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
  })
  assert.deepEqual(editor.entries['desktop-mobile-remote'].state.override, {
    listenHost: '127.0.0.1',
    listenPort: port,
    publicUrl: `https://example.com:${port}/`,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
    keepMe: 'yes',
  })
})

test('rejects unsupported fields and invalid row updates before editing', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const editor = deploymentEditor(tlsFixture)
  const before = JSON.stringify(editor.configuration())
  await assert.rejects(applyDeploymentRow(editor, 'connection', { trustedHosts: ['example.com'], maxRequestBodyBytes: 1 }), error => error.code === 'config-invalid')
  await assert.rejects(applyDeploymentRow(editor, 'plugin', {
    publicUrl: 'https://example.com:8443/', listenPort: 8443,
    certFile: 'relative/cert.pem', keyFile: tlsFixture.keyFile,
  }), error => error.code === 'config-invalid')
  assert.equal(JSON.stringify(editor.configuration()), before)
})

test('reports unavailable config editor and missing rows with stable codes', async () => {
  assert.throws(() => readDeploymentConfig(null), error => error.code === 'config-unavailable')
  const editor = deploymentEditor(makeTlsFixture())
  editor.configuration = () => []
  assert.throws(() => readDeploymentConfig(editor), error => error.code === 'config-row-missing' && error.details.row === 'web-runtime')
})

test('trust matching follows the official plain-HTTP Host semantics behind the proxy', () => {
  assert.equal(isTrustedPublicAuthority('https://example.com:8443/', ['example.com']), true)
  assert.equal(isTrustedPublicAuthority('https://example.com:8443/', ['example.com:8443']), true)
  assert.equal(isTrustedPublicAuthority('https://example.com:8443/', ['example.com:443']), false)
  // Browsers omit :443 from the Host header for an HTTPS root URL. The official
  // listener parses that Host as HTTP, so `:80` is the explicit equivalent.
  assert.equal(isTrustedPublicAuthority('https://example.com/', ['example.com']), true)
  assert.equal(isTrustedPublicAuthority('https://example.com/', ['example.com:443']), false)
  assert.equal(isTrustedPublicAuthority('https://example.com/', ['example.com:80']), true)
})

test('reads LAN deployment values and flags missing LAN trusted hosts', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const editor = deploymentEditor(tlsFixture, {
    plugin: { lanAccess: true, lanHosts: ['192.168.1.50'], lanPort: 3092 },
  })
  const result = readDeploymentConfig(editor)
  assert.equal(result.values.lanAccess, true)
  assert.equal(result.values.lanPort, 3092)
  assert.deepEqual(result.meta.lanAddresses, ['192.168.1.50'])
  assert.equal(result.meta.lanPortExplicit, true)

  const detected = deploymentEditor(tlsFixture, { plugin: { lanAccess: true, lanPort: 3092 } })
  const auto = readDeploymentConfig(detected, { lanAddresses: ['10.0.0.7'] })
  assert.deepEqual(auto.meta.lanAddresses, ['10.0.0.7'])

  const error = await validateDeploymentValues(editor, {
    publicUrl: 'https://example.com:8443/',
    trustedHosts: ['example.com:8443'],
    listenPort: 8443,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
    lanAccess: true,
  }).then(() => null, caught => caught)
  assert.ok(error instanceof ConnectionConfigError)
  assert.ok(error.details.errors.some(entry => entry.code === 'trusted-host-missing'
    && entry.params?.authority === '192.168.1.50:3092'))

  const accepted = await validateDeploymentValues(editor, {
    publicUrl: 'https://example.com:8443/',
    trustedHosts: ['example.com:8443', '192.168.1.50:3092'],
    listenPort: 8443,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
    lanAccess: true,
  })
  assert.equal(accepted.values.lanAccess, true)
  assert.ok(accepted.changedRows.includes('connection'))
  assert.ok(!accepted.changedRows.includes('plugin'))
})

test('rejects LAN access when no private LAN address is detected', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const editor = deploymentEditor(tlsFixture)
  const error = await validateDeploymentValues(editor, {
    publicUrl: 'https://example.com:8443/',
    trustedHosts: ['example.com:8443'],
    listenPort: 8443,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
    lanAccess: true,
  }).then(() => null, caught => caught)
  assert.ok(error instanceof ConnectionConfigError)
  assert.ok(errorCodes(error).includes('lan-no-address'))
})

test('saves the LAN access switch on the plugin row and preserves LAN overrides', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const editor = deploymentEditor(tlsFixture, {
    plugin: { lanHosts: ['192.168.1.50'], lanPort: 3092 },
  })
  await applyDeploymentRow(editor, 'plugin', {
    publicUrl: 'https://example.com:8443/',
    listenPort: 8443,
    certFile: tlsFixture.certFile,
    keyFile: tlsFixture.keyFile,
    lanAccess: true,
  })
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.lanAccess, true)
  assert.deepEqual(editor.entries['desktop-mobile-remote'].state.override.lanHosts, ['192.168.1.50'])
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.lanPort, 3092)
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.keepMe, 'yes')
})

test('LAN-only deployment saves without public URL, trusted public host, or certificate', async t => {
  const editor = fakeEditor({
    'web-runtime': { override: { openBrowser: false } },
    connection: { override: { trustedHosts: [] } },
    'desktop-mobile-remote': { override: { listenHost: '127.0.0.1', keepMe: 'yes' } },
  })
  const read = readDeploymentConfig(editor, { lanAddresses: ['10.0.0.7'] })
  assert.equal(read.values.publicUrl, '')
  assert.equal(read.meta.publicConfigured, false)
  assert.equal(read.meta.publicUrlMatches, true)
  assert.equal(read.meta.trusted, true)
  assert.deepEqual(read.meta.lanAddresses, ['10.0.0.7'])

  const error = await validateDeploymentValues(editor, {
    publicUrl: '', trustedHosts: [], listenPort: '', certFile: '', keyFile: '', lanAccess: true,
  }, { lanAddresses: ['10.0.0.7'] }).then(() => null, caught => caught)
  assert.ok(error instanceof ConnectionConfigError)
  assert.ok(error.details.errors.some(entry => entry.code === 'trusted-host-missing'
    && entry.params?.authority === '10.0.0.7:3091'))

  const plan = await validateDeploymentValues(editor, {
    publicUrl: '', trustedHosts: ['10.0.0.7:3091'], listenPort: '', certFile: '', keyFile: '', lanAccess: true,
  }, { lanAddresses: ['10.0.0.7'] })
  assert.equal(plan.values.publicUrl, '')
  assert.equal(plan.values.listenPort, 3091)
  assert.equal(plan.values.certFile, '')
  assert.equal(plan.values.keyFile, '')
  assert.equal(plan.values.lanAccess, true)
  assert.deepEqual(plan.changedRows, ['connection', 'plugin'])

  await applyDeploymentRow(editor, 'connection', { trustedHosts: plan.values.trustedHosts })
  await applyDeploymentRow(editor, 'plugin', {
    publicUrl: '', listenPort: 3091, certFile: '', keyFile: '', lanAccess: true,
  })
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.publicUrl, '')
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.listenPort, 3091)
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.lanAccess, true)
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.keepMe, 'yes')
})

test('switching from public HTTPS to LAN-only clears public rows', async t => {
  const tlsFixture = makeTlsFixture('DNS:example.com')
  t.after(() => tlsFixture.cleanup())
  const editor = deploymentEditor(tlsFixture)
  const plan = await validateDeploymentValues(editor, {
    publicUrl: '', trustedHosts: ['10.0.0.7:8443'], listenPort: 8443, certFile: '', keyFile: '', lanAccess: true,
  }, { lanAddresses: ['10.0.0.7'] })
  assert.equal(plan.values.publicUrl, '')
  assert.equal(plan.values.certFile, '')
  assert.equal(plan.values.keyFile, '')
  assert.ok(plan.changedRows.includes('connection'))
  assert.ok(plan.changedRows.includes('webRuntime'))
  assert.ok(plan.changedRows.includes('plugin'))

  await applyDeploymentRow(editor, 'webRuntime', { publicUrl: '' })
  assert.equal('publicUrl' in editor.entries['web-runtime'].state.override, false)
  assert.equal(editor.entries['web-runtime'].state.override.openBrowser, false)
  await applyDeploymentRow(editor, 'plugin', {
    publicUrl: '', listenPort: 8443, certFile: '', keyFile: '', lanAccess: true,
  })
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.publicUrl, '')
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.certFile, '')
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.keyFile, '')
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.lanAccess, true)
  assert.equal(editor.entries['desktop-mobile-remote'].state.override.keepMe, 'yes')

  const after = readDeploymentConfig(editor, { lanAddresses: ['10.0.0.7'] })
  assert.equal(after.values.publicUrl, '')
  assert.equal(after.meta.publicConfigured, false)
  assert.equal(after.meta.publicUrlMatches, true)
  assert.equal(after.meta.trusted, true)
})
