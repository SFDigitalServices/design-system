import type { ComponentProps } from 'react'
import { classed, withDisplayName } from './utils'

export const Container = withDisplayName(
  classed('div', {
    base: 'mx-20 max-w-xl md:mx-28 lg:mx-96 xl:mx-auto'
  }),
  'Container'
)

export type ContainerProps = ComponentProps<typeof Container>
