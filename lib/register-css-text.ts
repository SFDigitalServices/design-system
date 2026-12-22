import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

// Tailwind loads tailwind.config.ts (and src/tailwind-preset.ts) with jiti,
// which hands unknown extensions like .css to Node's require. Load CSS as
// text, matching tsup (loader: text) and Jest (lib/jest-css-text-transform.js).
createRequire(__filename).extensions['.css'] = (module, filename) => {
  module.exports = readFileSync(filename, 'utf8')
}
