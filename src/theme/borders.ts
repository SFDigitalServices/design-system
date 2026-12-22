import type { ThemeConfig } from 'tailwindcss/types/config'
import borders from '../tokens/borders'
import rounded from '../tokens/rounded'
import { pxMap, tokenMap } from './utils'

export const borderWidth = {
  DEFAULT: borders.md.value,
  ...tokenMap(borders),
  // TODO: delete this
  ...pxMap([0, 1, 2, 3])
} satisfies ThemeConfig['borderWidth']

export const borderRadius = {
  DEFAULT: rounded.lg.value,
  ...tokenMap(rounded),
  ...pxMap([0, 2, 4])
} satisfies ThemeConfig['borderRadius']
