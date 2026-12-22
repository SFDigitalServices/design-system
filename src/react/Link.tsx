import type { ComponentProps } from 'react'
import { classed, withDisplayName } from './utils'

export const Link = withDisplayName(
  classed('a', 'text-primary500 cursor-pointer'),
  'Link'
)

export type LinkProps = ComponentProps<typeof Link>
