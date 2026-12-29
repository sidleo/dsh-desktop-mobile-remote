import assert from 'node:assert/strict'
import test from 'node:test'
import {
  canonicalPublicUrl,
  deriveTrustedAuthority,
  insecureSetCookie,
  readAndValidateTls,
  selectLanAddresses,
  secureSetCookie,
  validateDeploymentConfig,
} from '../lib/relay.mjs'
import { makeTlsFixture } from './helpers.mjs'

test('public URL is limited to a canonical HTTPS root', () => {
  assert.equal(canonicalPublicUrl('https://DSH.Example:443/'), 'https://dsh.example/')
  assert.equal(canonicalPublicUrl('https://dsh.example:8443/'), 'https://dsh.example:8443/')
  for (const bad of [
    'http://dsh.example/',
    'https://dsh.example/path',
    'https://dsh.example/?x=1',
    'https://dsh.example/#frag',
    'https://user:pass@dsh.example/',
    'https://localhost/',
    'https://127.0.0.1/',
    'https://[::1]/',
    'https://*.example.com/',
    '',
  ]) {
    assert.throws(() => canonicalPublicUrl(bad), bad)
  }
})

test('trusted authority follows browser Host normalization', () => {
  assert.equal(deriveTrustedAuthority('https://dsh.example/'), 'dsh.example')
  assert.equal(deriveTrustedAuthority('https://dsh.example:443/'), 'dsh.example')
  assert.equal(deriveTrustedAuthority('https://dsh.example:8443/'), 'dsh.example:8443')
})

test('deployment config validates fixed host, port, URL and absolute certificate paths', () => {
  const ok = validateDeploymentConfig({
    listenHost: '127.0.0.1',
    listenPort: 3090,
    publicUrl: 'https://dsh.example:8443/',
    certFile: '/tmp/cert.pem',
    keyFile: '/tmp/key.pem',
  })
  assert.equal(ok.ok, true)
  assert.equal(ok.config.publicAuthority, 'dsh.example:8443')
  assert.equal(ok.config.listenHost, '127.0.0.1')

  const bad = validateDeploymentConfig({
    listenHost: '0.0.0.0',
    listenPort: 0,
    publicUrl: 'http://dsh.example/',
    certFile: 'relative/cert.pem',
    keyFile: '/tmp/key.pem',
  })
  assert.equal(bad.ok, false)
  assert.equal(bad.errors.length, 4)
  assert.deepEqual(bad.issues.map(issue => issue.code), [
    'listen-host-wildcard', 'listen-port-invalid', 'public-url-not-https',
    'cert-path-required',
  ])
})

test('Secure is added to Set-Cookie without changing credential material', () => {
  const original = 'dsh-remote-abc=v2.abc.def; Max-Age=2592000; Path=/; HttpOnly; SameSite=Strict'
  const secured = secureSetCookie(original)
  assert.equal(secured, `${original}; Secure`)
  assert.equal(secureSetCookie(secured), secured)
  assert.equal(secureSetCookie(`${original}; secure`), `${original}; secure`)
})

test('insecureSetCookie removes only the Secure attribute', () => {
  const cookie = 'dsh-remote-abc=v2.abc.def; Max-Age=2592000; Path=/; HttpOnly; SameSite=Strict; Secure'
  assert.equal(insecureSetCookie(cookie),
    'dsh-remote-abc=v2.abc.def; Max-Age=2592000; Path=/; HttpOnly; SameSite=Strict')
  const noSecure = 'dsh-auth-other=v1.xyz; Path=/; SameSite=Strict'
  assert.equal(insecureSetCookie(noSecure), noSecure)
})

test('LAN address selection keeps concrete private IPv4 interfaces only', () => {
  const interfaces = {
    lo0: [{ address: '127.0.0.1', family: 'IPv4', internal: true }],
    en0: [
      { address: '192.168.1.50', family: 'IPv4', internal: false },
      { address: 'fe80::1', family: 'IPv6', internal: false },
    ],
    en1: [{ address: '10.0.0.7', family: 4, internal: false }],
    utun0: [{ address: '100.64.0.1', family: 'IPv4', internal: false }],
    bridge0: [
      { address: '172.16.5.4', family: 'IPv4', internal: false },
      { address: '172.32.0.1', family: 'IPv4', internal: false },
      { address: '192.168.1.50', family: 'IPv4', internal: false },
      { address: '169.254.2.3', family: 'IPv4', internal: false },
    ],
  }
  assert.deepEqual(selectLanAddresses(interfaces), ['192.168.1.50', '10.0.0.7', '172.16.5.4'])
  assert.deepEqual(selectLanAddresses({}), [])
})

test('deployment config accepts optional LAN access without a certificate change', () => {
  const base = {
    listenHost: '127.0.0.1',
    listenPort: 3091,
    publicUrl: 'https://dsh.example:8443/',
    certFile: '/tmp/cert.pem',
    keyFile: '/tmp/key.pem',
  }
  const off = validateDeploymentConfig(base)
  assert.equal(off.ok, true)
  assert.equal(off.config.lanAccess, false)
  assert.equal(off.config.lanHosts, null)
  assert.equal(off.config.lanPort, null)

  const on = validateDeploymentConfig({
    ...base,
    lanAccess: true,
    lanHosts: ['192.168.1.50', '192.168.1.50'],
    lanPort: 3092,
  })
  assert.equal(on.ok, true)
  assert.equal(on.config.lanAccess, true)
  assert.deepEqual(on.config.lanHosts, ['192.168.1.50'])
  assert.equal(on.config.lanPort, 3092)

  const bad = validateDeploymentConfig({
    ...base,
    lanAccess: true,
    lanHosts: ['0.0.0.0'],
    lanPort: 70000,
  })
  assert.equal(bad.ok, false)
  assert.deepEqual(bad.issues.map(entry => entry.code), ['lan-host-invalid', 'lan-port-invalid'])
})

test('LAN-only deployment config needs no public URL or certificate', () => {
  const result = validateDeploymentConfig({ lanAccess: true, lanHosts: ['192.168.1.50'] })
  assert.equal(result.ok, true)
  assert.equal(result.config.httpsEnabled, false)
  assert.equal(result.config.listenPort, 3091)
  assert.equal(result.config.publicUrl, null)
  assert.equal(result.config.publicAuthority, null)
  assert.equal(result.config.certFile, '')
  assert.equal(result.config.keyFile, '')

  const partial = validateDeploymentConfig({ lanAccess: true, publicUrl: 'https://dsh.example/' })
  assert.equal(partial.ok, false)
  assert.deepEqual(partial.issues.map(entry => entry.code), ['cert-path-required', 'key-path-required'])

  const clearedPublic = validateDeploymentConfig({
    lanAccess: true,
    publicUrl: '',
    certFile: '/tmp/example-cert.pem',
    keyFile: '/tmp/example-key.pem',
  })
  assert.equal(clearedPublic.ok, true)
  assert.equal(clearedPublic.config.httpsEnabled, false)
  assert.equal(clearedPublic.config.certFile, '')
  assert.equal(clearedPublic.config.keyFile, '')
})

test('TLS validation covers expiry, key pair and hostname', () => {
  const fixture = makeTlsFixture('DNS:dsh.test')
  try {
    const good = readAndValidateTls({
      certFile: fixture.certFile,
      keyFile: fixture.keyFile,
      publicUrl: 'https://dsh.test:8443/',
    })
    assert.match(good.validTo, /GMT$/)
    assert.match(good.subject, /CN=dsh\.test/)
    assert.throws(() => readAndValidateTls({
      certFile: fixture.certFile,
      keyFile: fixture.keyFile,
      publicUrl: 'https://other.test/',
    }), /不覆盖/)
    assert.throws(() => readAndValidateTls({
      certFile: fixture.certFile,
      keyFile: '/does/not/exist.pem',
      publicUrl: 'https://dsh.test/',
    }), /无法读取/)
  } finally {
    fixture.cleanup()
  }
})
