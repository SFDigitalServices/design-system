import { classed, withDisplayName } from './utils'

/**
 * The Stack component adds responsive vertical margins between adjacent
 * children.
 */
export const Stack = withDisplayName(
  classed(
    'div',
    'flow-root space-y-stack-sm md:space-y-stack-md lg:space-y-stack-lg'
  ),
  'Stack'
)
