import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const vendor = fs.readFileSync(path.join(root, 'vendor/qrcode.js'), 'utf8')
const app = fs.readFileSync(path.join(root, 'client/app.js'), 'utf8')
const official = JSON.parse(fs.readFileSync(path.join(root, 'client/official-locales.json'), 'utf8'))
const extra = JSON.parse(fs.readFileSync(path.join(root, 'client/extra-locales.json'), 'utf8'))
const config = JSON.parse(fs.readFileSync(path.join(root, 'client/config-locales.json'), 'utf8'))

const languages = ['en', 'zh', 'ja', 'es', 'fr', 'de', 'ru', 'pt']
const locales = {}
for (const language of languages) {
  const remote = official.remote[language]
  const devices = official.devices[language]
  const extras = extra[language]
  const configs = config[language]
  if (!remote || !devices || !extras || !configs) throw new Error(`missing locale dictionaries for ${language}`)
  const dict = { ...remote, ...extras, ...configs }
  for (const [key, value] of Object.entries(devices)) dict[`device.${key}`] = value
  locales[language] = dict
}

const baseline = locales.en
for (const language of languages) {
  const keys = Object.keys(locales[language])
  if (keys.length !== Object.keys(baseline).length || keys.some(key => !(key in baseline))) {
    throw new Error(`locale ${language} does not cover the same keys as English`)
  }
  for (const key of keys) {
    const placeholders = value => [...value.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort().join(',')
    if (placeholders(locales[language][key]) !== placeholders(baseline[key])) {
      throw new Error(`locale ${language} has different placeholders for ${key}`)
    }
  }
}

const wrapped = [
  'window.__ModuleLoader__.load({',
  `  id: ${JSON.stringify(pkg.name)},`,
  '  factory(require) {',
  '    var React = require("react");',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  `    var LOCALES = ${JSON.stringify(locales)};`,
  vendor,
  '    // The vendored generator is now available as `qrcode` in this factory scope.',
  app,
  '  },',
  '});',
  '',
].join('\n')

fs.writeFileSync(path.join(root, 'client.js'), wrapped)
console.log(`built client.js (${Buffer.byteLength(wrapped)} bytes, ${languages.length} languages, ${Object.keys(baseline).length} keys each)`)
