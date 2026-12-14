#!/usr/bin/env -S npx tsx
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { colors as semanticColors } from '../src/tokens/semantic'

const FILE = resolve(__dirname, '../DESIGN.md')

function flatten(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) =>
    typeof value === 'string'
      ? [`${prefix}${key}`]
      : flatten(value, `${prefix}${key}.`)
  )
}

// Primitives are expected to be mostly unreferenced; only semantic tokens should be used.
const semanticPaths = new Set(
  flatten(semanticColors).map((path) => `colors.${path}`)
)

async function main() {
  // The package is ESM-only, so it must be loaded with a dynamic import.
  const { lint } = await import('@google/design.md/linter')
  const { findings } = lint(readFileSync(FILE, 'utf8'))
  const kept = findings.filter(
    (f) =>
      (f.rule !== 'orphaned-tokens' || (f.path && semanticPaths.has(f.path))) &&
      // WCAG SC 1.4.3 exempts text in inactive (disabled) UI components.
      !(f.rule === 'contrast-ratio' && f.path?.endsWith('-disabled'))
  )

  const count = (severity: string) =>
    kept.filter((f) => f.severity === severity).length
  const summary = {
    errors: count('error'),
    warnings: count('warning'),
    infos: count('info')
  }

  console.log(JSON.stringify({ findings: kept, summary }, null, 2))
  process.exit(summary.errors > 0 ? 1 : 0)
}

main()
