import { classed, withDisplayName } from './utils'

/**
 * The Stack component arranges its children into a vertical flexbox layout with
 * responsive spacing.
 */
export const Stack = withDisplayName(
  classed('div', 'flex flex-col gap-stack-sm md:gap-stack-md lg:gap-stack-lg'),
  'Stack'
)
