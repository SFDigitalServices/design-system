import type { ComponentProps } from 'react'
import type { AnyComponent } from './types'
import { classed, withDisplayName } from './utils'

export const Link = withDisplayName(
  classed('a' as AnyComponent, 'text-primary500 cursor-pointer'),
  'Link'
)

export type LinkProps = ComponentProps<typeof Link>
