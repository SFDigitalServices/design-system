import type { TokenMap } from './types'

export default {
  sm: {
    value: '2px',
    type: 'dimension'
  },
  md: {
    value: '4px',
    type: 'dimension'
  },
  lg: {
    value: '8px',
    type: 'dimension'
  },
  xl: {
    value: '16px',
    type: 'dimension'
  },
  full: {
    value: '9999px',
    type: 'dimension'
  }
} satisfies TokenMap
