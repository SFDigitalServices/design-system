#!/usr/bin/env -S npx tsx
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { stringify } from 'yaml'
import { fontFamily, fontSize } from '../src/theme/typography'
import { colors, rounded, spacing } from '../src/tokens'
import { components, colors as semanticColors } from '../src/tokens/semantic'

const OUT = resolve(__dirname, '../DESIGN.md')
const TEMPLATE = resolve(__dirname, 'DESIGN.template.md')

type Leaf = { type: string; value: string }
type Tree = Leaf | { [key: string]: Tree }

const isLeaf = (node: Tree): node is Leaf => 'value' in node && 'type' in node

const slug = (key: string) => key.toLowerCase().replace(/\s+/g, '-')

// Flat hyphenated names: the linter only recognizes a flat `primary` token.
function flattenColors(node: Tree, prefix = ''): Record<string, string> {
  if (isLeaf(node)) return { [prefix]: node.value }
  return Object.assign(
    {},
    ...Object.entries(node).map(([key, child]) =>
      flattenColors(child, prefix ? `${prefix}-${slug(key)}` : slug(key))
    )
  )
}

// Stopgap: typography is not in src/tokens yet, so read it from the theme.
function typographyTokens() {
  const family = String(fontFamily?.sans).split(',')[0].replace(/["']/g, '')
  return Object.fromEntries(
    Object.entries(fontSize ?? {}).map(([name, spec]) => {
      const [size, rest] = spec as [
        string,
        (
          | string
          | { lineHeight?: string; letterSpacing?: string; fontWeight?: string }
        )
      ]
      const opts = typeof rest === 'string' ? { lineHeight: rest } : rest
      return [
        name,
        {
          fontFamily: family,
          fontSize: size,
          ...(opts.fontWeight && { fontWeight: Number(opts.fontWeight) }),
          ...(opts.lineHeight && { lineHeight: opts.lineHeight })
        }
      ]
    })
  )
}

function frontMatter() {
  return stringify({
    version: 'alpha',
    name: 'SF Design System',
    description: 'Design tokens for @sfgov/design-system.',
    colors: {
      ...semanticColors,
      ...flattenColors(colors as unknown as Tree)
    },
    typography: typographyTokens(),
    rounded: Object.fromEntries(
      Object.entries(rounded).map(([name, { value }]) => [name, value])
    ),
    spacing: Object.fromEntries(
      Object.entries(spacing).map(([name, { value }]) => [name, `${value}px`])
    ),
    components
  }).trimEnd()
}

const output = readFileSync(TEMPLATE, 'utf8').replace('{{frontmatter}}', () =>
  frontMatter()
)

if (process.argv.includes('--check')) {
  if (readFileSync(OUT, 'utf8') !== output) {
    console.error('DESIGN.md is out of date. Run `npm run design:generate`.')
    process.exit(1)
  }
} else {
  writeFileSync(OUT, output)
  console.error(`Wrote ${OUT}`)
}
