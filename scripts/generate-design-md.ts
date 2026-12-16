#!/usr/bin/env -S npx tsx
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import { stringify } from 'yaml'
import tailwindPreset from '../src/tailwind-preset'
import { fontFamily, fontSize } from '../src/theme/typography'
import { colors, components, rounded, spacing } from '../src/tokens/semantic'

const OUT = resolve(__dirname, '../DESIGN.md')
const TEMPLATE = resolve(__dirname, 'DESIGN.template.md')

type FontSizeSpec = [
  string,
  string | { lineHeight?: string; letterSpacing?: string; fontWeight?: string }
]

// Token name -> [font-* class key, text-* class key], copied by hand from TEXT_CLASSES in Text.tsx.
// TODO: generate fully-qualified `font` property values as tokens instead of mapping them here.
const TEXT_STYLES: Record<string, [family: string, size: string]> = {
  body: ['body', 'body'],
  small: ['body', 'small'],
  mono: ['monospace', 'body'],
  'heading-xs': ['body', 'heading-xs'],
  'heading-sm': ['body', 'heading-sm'],
  'heading-md': ['body', 'heading-md'],
  'desktop-heading-md': ['body', 'desktop-heading-md'],
  'heading-lg': ['slab', 'heading-lg'],
  'desktop-heading-lg': ['slab', 'desktop-heading-lg'],
  'heading-lg-li': ['body', 'heading-lg-li'],
  'desktop-heading-lg-li': ['body', 'desktop-heading-lg-li'],
  'heading-xl': ['slab', 'heading-xl'],
  'desktop-heading-xl': ['slab', 'desktop-heading-xl'],
  'heading-xl-sans': ['sans', 'heading-xl'],
  'desktop-heading-xl-sans': ['sans', 'desktop-heading-xl'],
  'heading-xxl': ['slab', 'heading-xxl'],
  'desktop-heading-xxl': ['slab', 'desktop-heading-xxl'],
  'display-lg': ['body', 'display-lg'],
  'desktop-display-lg': ['body', 'desktop-display-lg'],
  'display-xxxl': ['slab', 'display-xxxl'],
  'desktop-display-xxxl': ['slab', 'desktop-display-xxxl'],
  'label-xs': ['body', 'label-xs'],
  'label-sm': ['body', 'label-sm'],
  'label-md': ['body', 'label-md']
}

function typographyTokens() {
  const families = fontFamily as Record<string, string>
  const sizes = fontSize as Record<string, FontSizeSpec>
  return Object.fromEntries(
    Object.entries(TEXT_STYLES).map(([name, [familyKey, sizeKey]]) => {
      const [size, rest] = sizes[sizeKey]
      const opts = typeof rest === 'string' ? { lineHeight: rest } : rest
      return [
        name,
        {
          fontFamily: families[familyKey].split(',')[0].replace(/["']/g, ''),
          fontSize: size,
          ...(opts.fontWeight && { fontWeight: Number(opts.fontWeight) }),
          ...(opts.lineHeight && { lineHeight: opts.lineHeight })
        }
      ]
    })
  )
}

function frontMatter() {
  return (
    '---\n' +
    stringify({
      version: 'alpha',
      name: 'sf.gov design system',
      description:
        'Design tokens and guidance for the City and County of San Francisco',
      colors,
      typography: typographyTokens(),
      rounded,
      spacing,
      components
    }).trimEnd() +
    '\n---'
  )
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
