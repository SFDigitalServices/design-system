#!/usr/bin/env -S npx tsx
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import { stringify } from 'yaml'
import tailwindPreset from '../src/tailwind-preset'
import {
  brandThemes,
  colorPrimitiveTokens,
  colors,
  components,
  rounded,
  spacing,
  typography
} from '../src/tokens/semantic'

const OUT = resolve(__dirname, '../DESIGN.md')
const TEMPLATE = resolve(__dirname, 'DESIGN.template.md')

function frontMatter() {
  return (
    '---\n' +
    stringify({
      version: 'alpha',
      name: 'sf.gov design system',
      description:
        'Design tokens and guidance for the City and County of San Francisco',
      colors,
      typography,
      rounded,
      spacing,
      components
    }).trimEnd() +
    '\n---'
  )
}

function brandThemesTable() {
  const cell = (name: string) => `\`${name}\` (${colorPrimitiveTokens[name]})`
  return [
    '| `data-theme` | `theme.primary` | `theme.secondary` |',
    '| --- | --- | --- |',
    ...Object.entries(brandThemes).map(
      ([name, [primary, secondary]]) =>
        `| \`${name}\` | ${cell(primary)} | ${cell(secondary)} |`
    )
  ].join('\n')
}

async function transformCSS(css: string) {
  const result = await postcss([
    tailwindcss({
      presets: [tailwindPreset],
      content: []
    })
  ]).process(css, { from: undefined })
  return result.css.replace(/ {4}/g, '  ')
}

async function containerCSS() {
  return transformCSS(
    // copied from Container.tsx
    '.Container { @apply mx-20 max-w-xl md:mx-28 lg:mx-96 xl:mx-auto; }'
  )
}

async function gridCSS() {
  return transformCSS(
    // copied from Grid.tsx
    '.Grid { @apply grid grid-cols-6 md:grid-cols-12 gap-20 md:gap-28; }'
  )
}

async function main() {
  const output = readFileSync(TEMPLATE, 'utf8')
    .replace('{{frontmatter}}', frontMatter)
    .replace('{{brand-themes.table}}', brandThemesTable)
    .replace('{{container.css}}', await containerCSS())
    .replace('{{grid.css}}', await gridCSS())

  if (process.argv.includes('--check')) {
    if (readFileSync(OUT, 'utf8') !== output) {
      console.error('DESIGN.md is out of date. Run `npm run design:generate`.')
      process.exit(1)
    }
  } else {
    writeFileSync(OUT, output)
    console.error(`Wrote ${OUT}`)
  }
}

main()
