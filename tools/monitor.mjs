// Monitor for the hermes-lang-pl pack. Checks the facts that broke the desktop
// once: a YAML leaf that sits where the app catalog has an object. Such a leaf
// replaces the object in mergeTranslations and the renderer crashes.
//
// Run with the bundled Electron used as Node (this PC has no node in PATH):
//   cd %LOCALAPPDATA%\hermes\hermes-agent\apps\desktop
//   $env:ELECTRON_RUN_AS_NODE=1; .\node_modules\electron\dist\electron.exe `
//     "%LOCALAPPDATA%\hermes\plugins\hermes-lang-pl\tools\monitor.mjs"
//
// Exit 0 = OK (warnings allowed). Exit 1 = problem that must be fixed.

import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'

import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const pluginDir = resolve(here, '..')
const home = resolve(pluginDir, '..', '..')
const agentDir = join(home, 'hermes-agent')

const require = createRequire(join(agentDir, 'apps', 'desktop', 'package.json'))
const YAML = require('yaml')

const problems = []
const warnings = []
const notes = []
const sha = text => createHash('sha256').update(text).digest('hex').slice(0, 12)

function walk(tree, prefix = '', out = []) {
  for (const [key, value] of Object.entries(tree ?? {})) {
    const path = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      walk(value, path, out)
    } else {
      out.push({ path, value })
    }
  }
  return out
}

// 1. Every locale file parses, and every leaf is a non-empty string.
const localesDir = join(pluginDir, 'locales')
const localeFiles = readdirSync(localesDir).filter(name => /^pl.*\.yaml$/.test(name))
const parsed = new Map()

for (const name of localeFiles) {
  const raw = readFileSync(join(localesDir, name), 'utf8')
  try {
    const tree = YAML.parse(raw)
    parsed.set(name, { leaves: walk(tree), hash: sha(raw) })
  } catch (error) {
    problems.push(`${name}: YAML does not parse: ${error.message.split('\n')[0]}`)
  }
}

for (const name of localeFiles) {
  for (const { path, value } of parsed.get(name)?.leaves ?? []) {
    if (typeof value !== 'string' || !value.trim()) {
      problems.push(`${name}: ${path} is not a non-empty string`)
    }
  }
}

// 2. Each desktop leaf must be a real catalog leaf. A leaf that is a prefix of
//    a catalog key is the crash class: text where the app has an object.
const catalogFile = join(agentDir, 'locales', '_keys.desktop.json')
const catalogKeys = JSON.parse(readFileSync(catalogFile, 'utf8')).keys
const catalog = new Set(catalogKeys)
const desktopLeaves = parsed.get('pl.desktop.yaml')?.leaves ?? []
const unknown = []
let collision = 0

for (const { path } of desktopLeaves) {
  if (catalog.has(path)) {
    continue
  }

  const children = catalogKeys.filter(key => key.startsWith(`${path}.`))

  if (children.length) {
    collision += 1
    problems.push(
      `pl.desktop.yaml: "${path}" is an OBJECT in the app catalog ` +
        `(${children.length} keys under it, e.g. ${children[0]}). ` +
        'Text here replaces the object and the renderer crashes.'
    )
  } else {
    unknown.push(path)
  }
}

const live = desktopLeaves.length - unknown.length - collision
notes.push(
  `pl.desktop.yaml: ${desktopLeaves.length} keys, ${live} used by the app, ` +
    `${collision} object collisions (${catalogKeys.length} keys in the app catalog)`
)

if (unknown.length) {
  warnings.push(
    `${unknown.length} key(s) are not in the desktop catalog and never reach the UI: ` +
      unknown.slice(0, 10).join(', ') +
      (unknown.length > 10 ? ', …' : '')
  )
}

// 2b. Quality signal, no English reference needed: the app labels come from the
//     key names. A value that still spells its own key (tabImages -> "Tab Images")
//     was never translated. Catches machine glosses that leave English in place.
const englishLabel = path => {
  const leaf = path.split('.').at(-1)
  return leaf
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .toLowerCase()
}

const untranslated = desktopLeaves
  .filter(({ path, value }) => englishLabel(path) === String(value).trim().toLowerCase())
  .map(({ path }) => path)

const share = desktopLeaves.length ? (untranslated.length / desktopLeaves.length) * 100 : 0
if (untranslated.length > 5 && share > 2) {
  warnings.push(
    `pl.desktop.yaml: ${untranslated.length} values (${share.toFixed(1)}%) still spell their ` +
      `own key, so the UI shows English there: ${untranslated.slice(0, 5).join(', ')}` +
      (untranslated.length > 5 ? ', …' : '')
  )
} else {
  notes.push(`pl.desktop.yaml: ${untranslated.length} value(s) left as the raw key name`)
}

// 2c. The TUI pack must match the TUI catalog by path. A duplicated section
//     prefix (billing.billing.buy) makes every key dead, so the TUI stays English.
const tuiFile = join(agentDir, 'locales', '_keys.tui.json')
try {
  const tuiData = JSON.parse(readFileSync(tuiFile, 'utf8'))
  const tuiCatalog = new Set(Array.isArray(tuiData) ? tuiData : Object.keys(tuiData.keys ?? tuiData))
  const tuiLeaves = parsed.get('pl.tui.yaml')?.leaves ?? []
  const hit = tuiLeaves.filter(leaf => tuiCatalog.has(leaf.path)).length
  const tuiUnknown = tuiLeaves.filter(leaf => !tuiCatalog.has(leaf.path))
  const tuiCollisions = tuiUnknown.filter(leaf => [...tuiCatalog].some(key => key.startsWith(`${leaf.path}.`)))
  const tuiPercent = tuiCatalog.size ? (hit / tuiCatalog.size) * 100 : 0

  if (tuiCollisions.length) {
    problems.push(
      `pl.tui.yaml: ${tuiCollisions.length} key(s) are objects in the TUI catalog: ` +
        `${tuiCollisions.slice(0, 5).map(leaf => leaf.path).join(', ')}`
    )
  }

  const line =
    `pl.tui.yaml: ${hit}/${tuiCatalog.size} catalog keys (${tuiPercent.toFixed(1)}%), ` +
    `${tuiUnknown.length} key(s) not in the TUI catalog`
  if (tuiPercent < 80) warnings.push(`${line}; the rest of the TUI stays English`)
  else notes.push(line)
} catch {
  warnings.push('pl.tui.yaml: TUI catalog not readable, coverage check skipped')
}

// 3. The installer archive must carry the same pl.desktop.yaml as the plugin.
//    Without unzip the check is skipped, never assumed good.
const zip = join(home, 'desktop-plugins', 'hermes-lang-pl.zip')
const localHash = parsed.get('pl.desktop.yaml')?.hash
try {
  const fromZip = execFileSync('unzip', ['-p', zip, 'hermes-lang-pl/locales/pl.desktop.yaml'], {
    encoding: 'utf8'
  })
  if (sha(fromZip) === localHash) {
    notes.push('hermes-lang-pl.zip: pl.desktop.yaml matches the installed plugin')
  } else {
    problems.push('hermes-lang-pl.zip: pl.desktop.yaml differs from the installed plugin; reinstalling would restore the old file')
  }
} catch (error) {
  warnings.push(`hermes-lang-pl.zip: could not read the entry (${error.code ?? error.message}); check by hand`)
}

// 4. No renderer crash newer than the newest locale file.
const logPath = join(home, 'logs', 'desktop.log')
const markers = [/rollbackBody/, /\[error-boundary:root\]/, /\[renderer crash/]
try {
  const newest = Math.max(...localeFiles.map(name => statSync(join(localesDir, name)).mtimeMs))
  const crashLines = readFileSync(logPath, 'utf8')
    .split('\n')
    .filter(line => markers.some(marker => marker.test(line)))
    .map(line => ({ line, at: Date.parse(line.slice(0, 23)) }))
    .filter(entry => Number.isFinite(entry.at) && entry.at > newest)

  if (crashLines.length) {
    problems.push(
      `${crashLines.length} renderer crash line(s) in desktop.log after the last locale edit: ` +
        crashLines.at(-1).line.slice(0, 160)
    )
  } else {
    notes.push('desktop.log: no renderer crash after the last locale edit')
  }
} catch {
  warnings.push('desktop.log: not readable, log check skipped')
}

for (const note of notes) console.log(`ok      ${note}`)
for (const warning of warnings) console.log(`warn    ${warning}`)
for (const problem of problems) console.log(`PROBLEM ${problem}`)
console.log(problems.length ? `monitor: ${problems.length} problem(s)` : 'monitor: OK')
process.exit(problems.length ? 1 : 0)
