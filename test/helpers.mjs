import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

/** Generate a fresh self-signed TLS fixture at test time. No private keys live in the repository. */
export function makeTlsFixture(subjectAltName = 'DNS:dsh.test,IP:127.0.0.1') {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dmr-test-'))
  const config = path.join(directory, 'openssl.cnf')
  const certFile = path.join(directory, 'cert.pem')
  const keyFile = path.join(directory, 'key.pem')
  fs.writeFileSync(config, [
    '[req]',
    'distinguished_name = dn',
    'x509_extensions = ext',
    'prompt = no',
    '[dn]',
    'CN = dsh.test',
    '[ext]',
    `subjectAltName = ${subjectAltName}`,
    'basicConstraints = critical,CA:TRUE',
    '',
  ].join('\n'))
  execFileSync('openssl', [
    'req', '-x509', '-newkey', 'rsa:2048', '-nodes',
    '-keyout', keyFile, '-out', certFile,
    '-days', '2', '-config', config,
  ], { stdio: 'ignore' })
  return {
    directory,
    certFile,
    keyFile,
    cleanup() { fs.rmSync(directory, { recursive: true, force: true }) },
  }
}

export function listen(server) {
  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      server.off('error', reject)
      resolve(server.address())
    })
  })
}

export function close(server) {
  return new Promise(resolve => server.close(() => resolve()))
}

export async function waitFor(predicate, { timeout = 3000, interval = 20 } = {}) {
  const started = Date.now()
  while (Date.now() - started < timeout) {
    const result = await predicate()
    if (result) return result
    await new Promise(resolve => setTimeout(resolve, interval))
  }
  throw new Error('timed out waiting for condition')
}
