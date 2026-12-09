import type { ComponentProps } from 'react'
import { classed, withDisplayName } from '../utils'

export const QuickLinkSet = withDisplayName(
  classed('div', {
    base: 'grid gap-28 grid-cols-1 lg:grid-cols-2 lg:gap-y-[32px]',
    defaultProps: {
      // @ts-expect-error wtf
      'data-testid': 'quick-link-set'
    }
  }),
  'QuickLinkSet'
)

export type QuickLinkSetProps = ComponentProps<typeof QuickLinkSet>
