import type { TokenMap } from './types'

export default {
  none: {
    value: '0px',
    type: 'dimension'
  },
  sm: {
    value: '1px',
    type: 'dimension'
  },
  md: {
    value: '3px',
    type: 'dimension'
  },
  lg: {
    value: '4px',
    type: 'dimension'
  }
} satisfies TokenMap
