import { classed, withDisplayName } from './utils'

export const HeadingDivider = withDisplayName(
  classed('div', 'w-[58px] h-4 rounded bg-theme-accent'),
  'HeadingDivider'
)
