import type { ComponentProps } from 'react'
import { classed, withDisplayName } from './utils'

export const Container = withDisplayName(
  classed('div', 'Container'),
  'Container'
)

export type ContainerProps = ComponentProps<typeof Container>
