import type { ComponentProps } from 'react'
import { classed, withDisplayName } from './utils'

export const StackedContainer = withDisplayName(
  classed('div', {
    base: 'flex flex-col md:flex-row w-full gap-16',
    defaultProps: {
      // @ts-expect-error data-testid isn't in the literal typed props
      'data-testid': 'stacked-content-container'
    }
  }),
  'StackedContainer'
)

export type StackedContainerProps = ComponentProps<typeof StackedContainer>
