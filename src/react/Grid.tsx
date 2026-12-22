import type { ComponentProps } from 'react'
import { classed, withDisplayName } from './utils'

export const Grid = withDisplayName(classed('div', 'Grid'), 'Grid')

export type GridProps = ComponentProps<typeof Grid>
