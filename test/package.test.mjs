import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const bundle = fs.readFileSync(path.join(root, 'client.js'), 'utf8')
const languages = ['en', 'zh', 'ja', 'es', 'fr', 'de', 'ru', 'pt']
const labels = {
  en: 'Remote connection',
  zh: '远程连接',
  ja: 'リモート接続',
  es: 'Conexión remota',
  fr: 'Connexion à distance',
  de: 'Fernverbindung',
  ru: 'Удалённое подключение',
  pt: 'Conexão remota',
}

function loadPlugin(desktop) {
  let definition
  const sandbox = {
    window: { __ModuleLoader__: { load(value) { definition = value } } },
    console,
    setTimeout,
    clearTimeout,
    performance,
    navigator: { language: 'zh-CN' },
    document: {},
    Intl,
    URL,
  }
  if (desktop) sandbox.dshDesktop = {}
  const context = vm.createContext(sandbox)
  new vm.Script(bundle, { filename: 'client.js' }).runInContext(context)
  assert.equal(definition.id, pkg.name)
  const react = {
    createElement() { return null },
    useState() { throw new Error('hooks are not used during registration') },
    useEffect() { throw new Error('hooks are not used during registration') },
    useRef() { throw new Error('hooks are not used during registration') },
    useMemo() { throw new Error('hooks are not used during registration') },
    useCallback() { throw new Error('hooks are not used during registration') },
    useId() { throw new Error('hooks are not used during registration') },
    Fragment: Symbol('Fragment'),
  }
  const primitives = {
    Button() { return null },
    StateDot() { return null },
    Toast() { return null },
    Modal() { return null },
    IconWarningOutlineMedium() { return null },
    IconRemoteConnectionOutlineRegular() { return null },
    IconGlobeOutlineRegular() { return null },
    writeClipboard: async () => true,
    isBehindModal: () => false,
  }
  const plugin = definition.factory(id => {
    if (id === 'react') return react
    if (id === '@deepseek-ai/dsh-client-ui-primitives/client') return primitives
    throw new Error(`unexpected client module: ${id}`)
  })
  return { plugin, context }
}

function fakeClientCtx() {
  const calls = { inject: [], slots: [], dictionaries: [], effects: 0 }
  let active = 'zh'
  const dictionaries = []
  const locale = {
    register(namespace, dicts) {
      calls.dictionaries.push({ namespace, dicts })
      dictionaries.push({ namespace, dicts })
      return () => {}
    },
    bind(namespace) {
      return (key, params = {}) => {
        const entry = [...dictionaries].reverse().find(item => item.namespace === namespace)
        const dict = entry?.dicts?.[active] ?? entry?.dicts?.en ?? {}
        let text = dict[key] ?? key
        for (const [name, value] of Object.entries(params)) text = text.replaceAll(`{${name}}`, String(value))
        return text
      }
    },
  }
  const ctx = {
    effect(fn) {
      calls.effects += 1
      return fn()
    },
    locale,
    connection: { rpc: { call: async () => ({ ok: true, value: {} }) } },
    inject(names, callback) {
      calls.inject.push(names)
      callback(scope(calls, locale))
    },
    slots: {
      inject(name, factory) {
        calls.slots.push({ name, ...factory() })
      },
    },
  }
  return { ctx, calls, setActive(value) { active = value } }
}

function scope(calls, locale) {
  return {
    effect() {},
    locale,
    remote: {
      deviceHub: { list() {}, requestLogout() {} },
      remoteConnection: { status() {}, create() {}, cancel() {}, loginUrl() {}, pairingRequests() {}, decidePairing() {} },
    },
    slots: {
      inject(name, factory) {
        calls.slots.push({ name, ...factory() })
      },
      register(options, component) {
        return { options, component }
      },
    },
  }
}

test('client bundle evaluates and registers only in the desktop window', () => {
  const mobile = loadPlugin(false)
  const mobileCtx = fakeClientCtx()
  mobile.plugin.apply(mobileCtx.ctx)
  assert.equal(mobileCtx.calls.inject.length, 0)
  assert.equal(mobileCtx.calls.slots.length, 0)
  assert.equal(mobileCtx.calls.dictionaries.length, 0)

  const desktop = loadPlugin(true)
  const desktopCtx = fakeClientCtx()
  desktop.plugin.apply(desktopCtx.ctx)
  assert.deepEqual(Array.from(desktop.plugin.inject), ['slots', 'locale', 'remote', 'connection'])
  assert.deepEqual(desktopCtx.calls.inject.map(names => Array.from(names)), [['remote:deviceHub'], ['remote:remoteConnection']])

  const section = desktopCtx.calls.slots.find(entry => entry.name === 'settings.section')
  assert.ok(section, 'desktop settings section is registered')
  assert.equal(section.options.id, 'desktop-mobile-remote')
  assert.equal(section.options.order, 25)
  assert.equal(section.options.locale, 'desktopMobileRemote')
  assert.equal(typeof section.component, 'function')
  for (const [language, label] of Object.entries(labels)) {
    desktopCtx.setActive(language)
    assert.equal(section.options.label(), label, `navigation label follows the active locale (${language})`)
  }
  desktopCtx.setActive('zh')
  const face = section.options.inject()
  assert.equal(face.getDeviceHub().list instanceof Function, true)
  assert.equal(face.hooks.locale, desktopCtx.ctx.locale)

  assert.equal(desktopCtx.calls.dictionaries.length, 1)
  const { namespace, dicts } = desktopCtx.calls.dictionaries[0]
  assert.equal(namespace, 'desktopMobileRemote')
  assert.deepEqual(Object.keys(dicts).sort(), [...languages].sort())
  const baseline = Object.keys(dicts.en).sort()
  for (const language of languages) {
    assert.deepEqual(Object.keys(dicts[language]).sort(), baseline, `${language} has the complete dictionary`)
    for (const key of baseline) assert.ok(dicts[language][key].length > 0, `${language}.${key} is not empty`)
  }
  assert.equal(dicts.en.title, 'Remote connection')
  assert.equal(dicts.zh.title, '远程连接')
  assert.equal(dicts.en['device.title'], 'Device management')
  assert.equal(dicts.zh['device.title'], '设备管理')
  assert.equal(dicts.en['pairing.title'], 'Pairing requests')
  assert.equal(dicts.zh['extra.title'], '本机固定入口')
  assert.equal(dicts.ja['extra.title'], '固定エントリ')
  assert.equal(dicts.en['config.title'], 'Remote connection parameters')
  assert.equal(dicts.zh['config.title'], '远程连接参数')
  assert.equal(dicts.zh['config.sectionTitle'], '高级设置')
  assert.equal(dicts.en['deploy.title'], 'Deployment and fixed entry')
  assert.equal(dicts.zh['deploy.title'], '部署与固定入口')
  assert.equal(dicts.zh['deploy.saved'], '部署与固定入口已保存')
  assert.ok(dicts.de['extra.issue.tls-expired'].includes('TLS-Zertifikat'))
  assert.equal(dicts.en['extra.issue.port-in-use'].replace('{host}:{port}', '127.0.0.1:3091'),
    'The fixed port 127.0.0.1:3091 is already in use.')
  assert.equal(dicts.en['device.logout.completed'].includes('{name}'), true)
})

test('every locale dictionary keeps the same placeholders', () => {
  const official = JSON.parse(fs.readFileSync(path.join(root, 'client/official-locales.json'), 'utf8'))
  const extra = JSON.parse(fs.readFileSync(path.join(root, 'client/extra-locales.json'), 'utf8'))
  const config = JSON.parse(fs.readFileSync(path.join(root, 'client/config-locales.json'), 'utf8'))
  const placeholders = value => [...value.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort().join(',')
  for (const group of [official.remote, official.devices, extra, config]) {
    const baseline = Object.keys(group.en).sort()
    for (const language of languages) {
      assert.deepEqual(Object.keys(group[language]).sort(), baseline, `${language} official keys`)
      for (const key of baseline) {
        assert.equal(placeholders(group[language][key]), placeholders(group.en[key]), `${language} placeholders for ${key}`)
      }
    }
  }
})

test('every host issue code is translated in all eight languages', () => {
  const sources = [
    fs.readFileSync(path.join(root, 'index.js'), 'utf8'),
    fs.readFileSync(path.join(root, 'lib/relay.mjs'), 'utf8'),
  ].join('\n')
  const codes = new Set(
    [...sources.matchAll(/(?:issue|codedError|fail)\('([a-z][a-z0-9-]+)'/g)].map(match => match[1]),
  )
  codes.add('host-status-failed')
  assert.ok(codes.size >= 25, `expected all host issue codes, found ${codes.size}`)
  const extra = JSON.parse(fs.readFileSync(path.join(root, 'client/extra-locales.json'), 'utf8'))
  for (const language of languages) {
    for (const code of codes) {
      const value = extra[language][`extra.issue.${code}`]
      assert.equal(typeof value, 'string', `${language} is missing extra.issue.${code}`)
      assert.ok(value.length > 0)
    }
  }
})

test('config dialogs keep their layout and focus guards', () => {
  const app = fs.readFileSync(path.join(root, 'client/app.js'), 'utf8')
  // The dialog is portaled outside .dmr-settings, so the input must own its border-box sizing.
  assert.match(app, /\.dmr-config-input\s*\{[^}]*box-sizing:\s*border-box/)
  assert.match(app, /\.dmr-config-field--full\s*\{[^}]*grid-column:\s*1\s*\/\s*-1/)
  assert.match(app, /useInitialFieldFocus\(open,/)
  assert.match(app, /body:has\(\.dmr-config-dialog\)[^{]*\{[^}]*visibility:\s*hidden/)
})
