import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const exists = file => fs.existsSync(path.join(root, file))
const pkg = JSON.parse(read('package.json'))

for (const file of [
  'index.js', 'lib/relay.mjs', 'lib/connection-config.mjs', 'lib/deployment-config.mjs', 'client.js', 'cordis.patch.yml',
  'client/app.js', 'client/official-locales.json', 'client/extra-locales.json', 'client/config-locales.json',
  'locale/zh.json', 'locale/en.json', 'icon.svg', 'docs/DETAIL.md', 'docs/DETAIL.zh.md',
  'deploy/README.md', 'deploy/README.zh-CN.md', 'deploy/cordis.example.yml',
  'README.md', 'README.zh-CN.md', 'SECURITY.md', 'LICENSE',
  'vendor/qrcode.js', 'vendor/qrcode-LICENSE.txt',
  'vendor/dsh-client-remote-connection-LICENSE.txt',
]) {
  assert.equal(exists(file), true, `missing packaged file: ${file}`)
}

assert.equal(pkg.name, 'dsh-desktop-mobile-remote')
assert.equal(pkg.private, undefined)
assert.equal(pkg.license, 'MIT')
assert.equal(pkg.publishConfig.access, 'public')
assert.ok(pkg.repository.url.includes(pkg.name), 'repository metadata points at the published repository')
// Keep the npm package limited to runtime and user-facing documentation files.
assert.deepEqual([...pkg.files].sort(), [
  'README.md', 'README.zh-CN.md', 'SECURITY.md', 'client', 'client.js', 'cordis.patch.yml',
  'deploy/README.md', 'deploy/README.zh-CN.md', 'deploy/cordis.example.yml',
  'docs/DETAIL.md', 'docs/DETAIL.zh.md', 'icon.svg', 'index.js', 'lib', 'locale',
  'vendor',
].sort())
// DSH's loading gate rejects a plugin whose engines.dsh misses the runtime version.
// Keep this range open-ended so a DSH upgrade never disables the phone entry by version
// number alone; runtime preflight handles genuine upstream API changes.
assert.ok(pkg.engines.dsh.startsWith('>='), 'engines.dsh needs a minimum version')
assert.ok(!pkg.engines.dsh.includes('<'), 'engines.dsh must not add an upper version bound')
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
assert.deepEqual(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-remote-connection'), true)
assert.equal(pkg.exports['./client'], './client.js')
assert.equal(pkg.exports['./locale/*.json'], './locale/*.json')
assert.equal(pkg.exports['./icon'], './icon.svg')
assert.ok(pkg.files.includes('client.js'))
assert.ok(pkg.files.includes('client'))
assert.ok(pkg.files.includes('icon.svg'))
assert.ok(pkg.files.includes('vendor'))

const officialLocales = JSON.parse(read('client/official-locales.json'))
const extraLocales = JSON.parse(read('client/extra-locales.json'))
const configLocales = JSON.parse(read('client/config-locales.json'))
for (const language of ['en', 'zh', 'ja', 'es', 'fr', 'de', 'ru', 'pt']) {
  assert.ok(officialLocales.remote[language], `official remote dictionary missing ${language}`)
  assert.ok(officialLocales.devices[language], `official device dictionary missing ${language}`)
  assert.ok(extraLocales[language]['extra.title'], `extra dictionary missing ${language}`)
  assert.ok(configLocales[language]['config.title'], `config dictionary missing ${language}`)
  assert.ok(configLocales[language]['deploy.title'], `deployment dictionary missing ${language}`)
}
assert.ok(read('vendor/dsh-client-remote-connection-LICENSE.txt').includes('MIT License'))

for (const locale of ['zh', 'en']) {
  const dict = JSON.parse(read(`locale/${locale}.json`))
  assert.ok(dict.meta.title.length > 0)
  assert.ok(dict.meta.description.length > 0)
  assert.equal(dict.meta.detail, locale === 'zh' ? 'docs/DETAIL.zh.md' : 'docs/DETAIL.md')
}

const icon = read('icon.svg')
assert.ok(Buffer.byteLength(icon) <= 256 * 1024)
assert.ok(!/<image\b|href\s*=\s*["']https?:/i.test(icon))
assert.ok(!/<script/i.test(icon))

const client = read('client.js')
new vm.Script(client, { filename: 'client.js' })
assert.ok(client.includes(`id: ${JSON.stringify(pkg.name)}`))
assert.ok(client.includes('settings.section'))
assert.ok(client.includes('dshDesktop'))
assert.ok(client.includes('desktopMobileRemote'))
assert.ok(client.includes('var LOCALES ='))
assert.ok(!/BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/.test(client))

const patch = read('cordis.patch.yml')
assert.ok(patch.includes('id: desktop-mobile-remote'))
assert.ok(patch.includes(`name: '${pkg.name}'`))

const deployment = read('deploy/cordis.example.yml')
for (const marker of ['web-runtime', 'connection', 'remote-connection', 'desktop-mobile-remote', 'dsh-desktop-mobile', 'logoutRealm']) {
  assert.ok(deployment.includes(marker), `deployment example missing ${marker}`)
}

console.log('package check passed')
