import type { ThemeConfig } from 'tailwindcss/types/config'
import { borderRadius, borderWidth } from './borders'
import { colors } from './colors'
import { screens } from './screens'
import spacing from './space'
import * as typography from './typography'
import width from './width'

// available column grid templates
const gridColumns = [1, 2, 3, 4, 6, 12]
// possible per-column spans
const gridColumnSpans = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
// available row grid templates
const gridRows = [1, 2, 3]
// possible per-row spans
const gridRowSpans = gridRows

const theme: Partial<ThemeConfig> = {
  colors: {
    transparent: 'transparent',
    ...colors
  },
  screens: {
    ...screens,
    mobile: { max: `calc(${screens.md} - 1px)` }
  },
  spacing, // TODO [>=3]: add line heights to spacing scale
  ...typography,
  textColor: {
    inherit: 'inherit',
    ...colors // TODO [>=3]: remove this in favor of only textColor
  },
  borderColor: {
    current: 'currentColor',
    transparent: 'transparent',
    ...colors
  },
  borderRadius,
  borderWidth,
  outlineWidth: borderWidth,
  ringColor: ({ theme }) => theme('borderColor'),
  ringOffsetWidth: borderWidth,
  ringWidth: borderWidth,
  gap: {
    ...spacing
  },
  gridColumn: {
    'span-auto': 'auto',
    'span-full': '1 / -1',
    ...Object.fromEntries(
      gridColumnSpans.map((n) => [`span-${n}`, `span ${n} / span ${n}`])
    )
  },
  gridRow: {
    'span-auto': 'auto',
    'span-full': '1 / -1',
    ...Object.fromEntries(
      gridRowSpans.map((n) => [`span-${n}`, `span ${n} / span ${n}`])
    )
  },
  gridTemplateColumns: {
    ...Object.fromEntries(
      gridColumns.map((n) => [n, `repeat(${n}, minmax(0, 1fr))`])
    )
  },
  gridTemplateRows: {
    ...Object.fromEntries(
      gridRows.map((n) => [n, `repeat(${n}, minmax(0, auto))`])
    )
  },
  height: {
    auto: 'auto',
    full: '100%',
    ...spacing
  },
  margin: {
    auto: 'auto',
    ...spacing
  },
  width: {
    auto: 'auto',
    '1/1': '100%',
    '1/2': '50%',
    '1/3': '33.3333333%',
    '1/4': '25%',
    '2/2': '100%',
    '2/3': '66.6666666%',
    '2/4': '50%',
    '3/3': '100%',
    '3/4': '75%',
    '4/4': '100%',
    full: '100%',
    ...width,
    ...spacing
  },
  // this uses the theme() helper so we don't have to declare the shared width
  // values first; it just copies the values we inlined into `width` above.
  maxWidth: ({ theme }) => ({
    ...theme('width')
  })
}

export default theme
