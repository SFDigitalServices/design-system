import type { TokenMap } from './types'

export default {
  none: {
    value: '0',
    type: 'dimension'
  },
  'stack-sm': {
    value: '20px',
    type: 'dimension'
  },
  'stack-md': {
    value: '40px',
    type: 'dimension'
  },
  'stack-lg': {
    value: '60px',
    type: 'dimension'
  },
  // TODO: deprecate space-*
  'space-xs': {
    value: '12',
    type: 'dimension'
  },
  'space-sm': {
    value: '16',
    type: 'dimension'
  },
  'space-md': {
    value: '20',
    type: 'dimension'
  },
  'space-lg': {
    value: '28',
    type: 'dimension'
  },
  'space-xl': {
    value: '32',
    type: 'dimension'
  },
  'space-xxl': {
    value: '36',
    type: 'dimension'
  },
  'dimension-3xl': {
    value: '28',
    type: 'dimension'
  },
  'space-body': {
    value: '12',
    type: 'dimension'
  },
  'space-label': {
    value: '4',
    type: 'dimension'
  },
  'space-tablet-xxl': {
    value: '40',
    type: 'dimension'
  },
  'space-desktop-md': {
    value: '24',
    type: 'dimension'
  },
  'space-desktop-lg': {
    value: '32',
    type: 'dimension'
  },
  'space-desktop-xl': {
    value: '44',
    type: 'dimension'
  },
  'space-desktop-xxl': {
    value: '60',
    type: 'dimension'
  }
} satisfies TokenMap
