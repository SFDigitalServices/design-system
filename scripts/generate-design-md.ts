#!/usr/bin/env -S npx tsx
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import { stringify } from 'yaml'
import tailwindPreset from '../src/tailwind-preset'
import { breakpoints } from '../src/tokens'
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
  const cell = (name: string) =>
    `\`${name}\` (\`${colorPrimitiveTokens[name]}\`)`
  return [
    '| `data-theme` | `theme.primary` | `theme.secondary` |',
    '| --- | --- | --- |',
    ...Object.entries(brandThemes).map(
      ([name, [primary, secondary]]) =>
        `| \`${name}\` | ${cell(primary)} | ${cell(secondary)} |`
    )
  ].join('\n')
}

type TextStyle = {
  fontFamily: string
  fontSize: string
  fontWeight?: number
  lineHeight: string
}

const fontFamilies: Record<string, { name: string; fallbacks: string[] }> = {
  'Roboto Flex': { name: 'sans', fallbacks: ['ui-sans-serif', 'sans-serif'] },
  'Roboto Slab': { name: 'slab', fallbacks: ['ui-serif', 'serif'] }
}

const ROOT_SELECTOR = 'html'

const fontStack = (family: string) =>
  [family, ...(fontFamilies[family]?.fallbacks ?? [])]
    .map((name) => (name.includes(' ') ? `"${name}"` : name))
    .join(', ')

const fontFamilyValue = (family: string) =>
  family in fontFamilies
    ? `var(--font-${fontFamilies[family].name})`
    : fontStack(family)

const fontShorthand = (style: TextStyle) =>
  [
    style.fontWeight,
    `${style.fontSize}/${style.lineHeight}`,
    fontFamilyValue(style.fontFamily)
  ]
    .filter(Boolean)
    .join(' ')

const declarations = (styles: Record<string, TextStyle>, indent: string) =>
  Object.entries(styles)
    .map(
      ([name, style]) =>
        `${indent}--typography-${name}: ${fontShorthand(style)};`
    )
    .join('\n')

const fontFamilyDeclarations = () =>
  Object.entries(fontFamilies)
    .map(([family, { name }]) => `  --font-${name}: ${fontStack(family)};`)
    .join('\n')

// The css-vars exporter has no typography output, so emit `font` shorthands here.
function typographyCSS() {
  const { lg, ...base } = typography
  return [
    `${ROOT_SELECTOR} {\n${fontFamilyDeclarations()}\n${declarations(
      base,
      '  '
    )}\n}`,
    `@media (min-width: ${
      breakpoints.lg.value
    }) {\n  ${ROOT_SELECTOR} {\n${declarations(lg, '    ')}\n  }\n}`
  ].join('\n\n')
}

const cssVarPrefixes: Record<string, string> = {
  colors: 'color',
  typography: 'typography',
  spacing: 'spacing',
  rounded: 'rounded'
}

const cssVarName = (group: string, path: string) =>
  `${cssVarPrefixes[group]}-${path.replace(/\./g, '-')}`

function flattenTokens(obj: object, prefix = ''): [string, unknown][] {
  return Object.entries(obj).flatMap(([key, value]) =>
    value && typeof value === 'object'
      ? flattenTokens(value, `${prefix}${key}.`)
      : [[`${prefix}${key}`, value]]
  )
}

// The css-vars exporter resolves references to values, so map them back to var().
function referenceValues() {
  const refs = new Map<string, string>()
  for (const [group, tokens] of Object.entries({ colors, spacing, rounded })) {
    for (const [path, value] of flattenTokens(tokens)) {
      const match =
        typeof value === 'string' && value.match(/^\{(\w+)\.(.+)\}$/)
      if (match) {
        refs.set(
          cssVarName(group, path),
          `var(--${cssVarName(match[1], match[2])})`
        )
      }
    }
  }
  return refs
}

const kebab = (name: string) =>
  name.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)

// Mirrors src/css/colors.css, but references the custom properties above.
function brandThemesCSS() {
  const primitive = (name: string) => {
    if (!(name in colorPrimitiveTokens)) {
      throw new Error(`Unknown brand theme color: ${name}`)
    }
    return `var(--${cssVarName('colors', name)})`
  }
  return Object.entries(brandThemes)
    .map(([name, [primary, secondary]]) =>
      [
        `[data-theme='${name}'] {`,
        `  --color-theme-primary: ${primitive(primary)};`,
        `  --color-theme-secondary: ${primitive(secondary)};`,
        '  --color-theme-accent: var(--color-theme-primary);',
        '  --color-theme-accent-secondary: var(--color-theme-secondary);',
        '  --color-theme-calendar-primary: var(--color-theme-primary);',
        '  --color-theme-calendar-accent: var(--color-theme-secondary);',
        '}'
      ].join('\n')
    )
    .join('\n\n')
}

function cssValue(value: string) {
  const match = value.match(/^\{(\w+)\.(.+)\}$/)
  if (!match) return value
  if (!(match[1] in cssVarPrefixes)) {
    throw new Error(`No custom property prefix for reference: ${value}`)
  }
  return `var(--${cssVarName(match[1], match[2])})`
}

// Typography tokens are `font` shorthands, so name their properties after `font`.
const cssPropNames: Record<string, string> = { typography: 'font' }

// The css-vars exporter has no component output, so emit them here.
function componentsCSS() {
  const lines = Object.entries(components).flatMap(([component, props]) =>
    Object.entries(props).map(
      ([prop, value]) =>
        `  --${component}-${cssPropNames[prop] ?? kebab(prop)}: ${cssValue(
          value
        )};`
    )
  )
  return `${ROOT_SELECTOR} {\n${lines.join('\n')}\n}`
}

async function tokensCSS() {
  // The package is ESM-only, so it must be loaded with a dynamic import.
  const { lint, CssVarsEmitterHandler, serializeCssVars } = await import(
    '@google/design.md/linter'
  )
  const result = new CssVarsEmitterHandler().execute(
    lint(frontMatter()).designSystem
  )
  if (!result.success) throw new Error(result.error.message)
  const refs = referenceValues()
  const names = new Set(result.data.declarations.map(({ name }) => name))
  const missing = Array.from(refs.keys()).filter((name) => !names.has(name))
  if (missing.length) {
    throw new Error(`No css-vars output for: ${missing.join(', ')}`)
  }
  const declarations = result.data.declarations.map((decl) => ({
    ...decl,
    value: refs.get(decl.name) ?? decl.value
  }))
  return [
    serializeCssVars(declarations)
      .replace(':root {', `${ROOT_SELECTOR} {`)
      .trimEnd(),
    typographyCSS(),
    componentsCSS()
  ].join('\n\n')
}

async function transformCSS(css: string) {
  const result = await postcss([
    tailwindcss({
      presets: [tailwindPreset],
      // silence tailwind's empty content warning
      content: [{ raw: '' }]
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
    .replace('{{frontmatter}}', frontMatter())
    .replace('{{brand-themes.table}}', brandThemesTable())
    .replace('{{brand-themes.css}}', brandThemesCSS())
    .replace('{{tokens.css}}', await tokensCSS())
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
