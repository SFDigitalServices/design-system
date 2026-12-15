import colorPrimitives from './colors'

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

export const colorPrimitiveTokens = Object.fromEntries(
  Object.entries(flattenColors(colorPrimitives)).filter(
    ([k]) => !/(external|source)/.test(k)
  )
)

/**
 * Generate a theme ("brand")'s semantic tokens from a theme name and primary
 * and secondary values.
 */
function theme(name: string, primary: string, secondary: string) {
  return {
    primary,
    secondary,
    accent: `{colors.themes.${name}.primary}`,
    'accent-secondary': `{colors.themes.${name}.secondary}`,
    'calendar-primary': `{colors.themes.${name}.primary}`,
    'calendar-accent': `{colors.themes.${name}.secondary}`
  }
}

/**
 * Draft semantic layer, seeded from Button, Link and the `outline-focus` utility.
 * Values are DESIGN.md references into the primitive tokens in ./colors.
 * Not exported from ./index until the names have survived review.
 */
export const colors = {
  // Brand primary; Button, Link and focus all use primary-500.
  primary: '{colors.primary-500}',
  action: {
    primary: '{colors.primary-500}',
    'primary-hover': '{colors.primary-800}',
    'on-primary': '{colors.white}',
    secondary: '{colors.primary-100}',
    'secondary-hover': '{colors.primary-200}',
    'on-secondary': '{colors.primary-700}',
    'on-secondary-hover': '{colors.primary-900}',
    outline: '{colors.primary-500}',
    'outline-hover': '{colors.primary-700}',
    'outline-hover-surface': '{colors.primary-100}',
    disabled: '{colors.neutral-100}',
    'on-disabled': '{colors.neutral-300}'
  },
  link: {
    default: '{colors.primary-500}',
    hover: '{colors.primary-700}'
  },
  focus: {
    ring: '{colors.primary-500}'
  },
  // Mirrors the [data-theme] selectors in src/css/colors.css
  themes: {
    blue: theme('blue', '{colors.primary-600}', '{colors.primary-50}'),
    teal: theme('teal', '{colors.secondary-600}', '{colors.secondary-50}'),
    orange: theme('orange', '{colors.accent-600}', '{colors.accent-50}'),
    green: theme('green', '{colors.green-dark}', '{colors.green-light}'),
    pink: theme('pink', '{colors.pink-dark}', '{colors.pink-light}'),
    brown: theme('brown', '{colors.brown-dark}', '{colors.brown-light}'),
    red: theme('red', '{colors.red-dark}', '{colors.red-light}')
  },
  ...colorPrimitiveTokens
}

// this is a simpler set of spacing tokens than what we have in tokens/spacing
export const spacing = {
  xxs: '4px',
  xs: '12px',
  sm: '16px',
  md: '20px',
  lg: '28px',
  xl: '40px',
  xxl: '60px'
}

export const rounded = {
  sm: '4px',
  md: '8px',
  lg: '16px'
}

export const components = {
  'button-primary': {
    backgroundColor: '{colors.action.primary}',
    textColor: '{colors.action.on-primary}',
    typography: '{typography.label-xs}',
    rounded: '{rounded.sm}'
  },
  'button-primary-hover': {
    backgroundColor: '{colors.action.primary-hover}',
    textColor: '{colors.action.on-primary}'
  },
  'button-secondary': {
    backgroundColor: '{colors.action.secondary}',
    textColor: '{colors.action.on-secondary}',
    typography: '{typography.label-xs}',
    rounded: '{rounded.sm}'
  },
  'button-secondary-hover': {
    backgroundColor: '{colors.action.secondary-hover}',
    textColor: '{colors.action.on-secondary-hover}'
  },
  'button-tertiary': {
    backgroundColor: '{colors.white}',
    textColor: '{colors.action.outline}',
    typography: '{typography.label-xs}',
    rounded: '{rounded.sm}'
  },
  'button-tertiary-hover': {
    backgroundColor: '{colors.action.outline-hover-surface}',
    textColor: '{colors.action.outline-hover}'
  },
  'button-disabled': {
    backgroundColor: '{colors.action.disabled}',
    textColor: '{colors.action.on-disabled}'
  },
  link: {
    textColor: '{colors.link.default}'
  },
  'link-hover': {
    textColor: '{colors.link.hover}'
  }
}
