import assert from 'node:assert/strict'
import test from 'node:test'
import {
  canonicalPublicUrl,
  deriveTrustedAuthority,
  readAndValidateTls,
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
