import type { ComponentProps } from 'react'
import { classed, withDisplayName } from './utils'

/**
 * Container provides shared horizontal bounds for content at different viewport
 * widths. Passing `relative` (or `relative={true}`) swaps the responsive sizes
 * for container queries, which will size relative to the closest element with
 * the `@container` class.
 */
export const Container = withDisplayName(
  classed('div', {
    base: 'mx-20 max-w-xl',
    variants: {
      relative: {
        true: '@md:mx-28 @lg:mx-96 @xl:mx-auto',
        false: 'md:mx-28 lg:mx-96 xl:mx-auto'
      }
    }
  }),
  'Container'
)

export type ContainerProps = ComponentProps<typeof Container>
