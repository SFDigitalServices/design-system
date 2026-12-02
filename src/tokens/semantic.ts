/**
 * Draft semantic layer, seeded from Button, Link and the `outline-focus` utility.
 * Values are DESIGN.md references into the primitive tokens in ./colors.
 * Not exported from ./index until the names have survived review.
 */
export const colors = {
  // Brand primary; Button, Link and focus all use primary-500.
  primary: '{colors.primary-500}',
  action: {
    primary: '{colors.primary-500}',
    'primary-hover': '{colors.primary-800}',
    'on-primary': '{colors.white}',
    secondary: '{colors.primary-100}',
    'secondary-hover': '{colors.primary-200}',
    'on-secondary': '{colors.primary-700}',
    'on-secondary-hover': '{colors.primary-900}',
    outline: '{colors.primary-500}',
    'outline-hover': '{colors.primary-700}',
    'outline-hover-surface': '{colors.primary-100}',
    disabled: '{colors.neutral-100}',
    'on-disabled': '{colors.neutral-300}'
  },
  link: {
    default: '{colors.primary-500}',
    hover: '{colors.primary-700}'
  },
  focus: {
    ring: '{colors.primary-500}'
  }
}

export const rounded = {
  sm: '4px',
  md: '8px',
  lg: '16px'
}

export const components = {
  'button-primary': {
    backgroundColor: '{colors.action.primary}',
    textColor: '{colors.action.on-primary}',
    typography: '{typography.label-xs}',
    rounded: '{rounded.sm}'
  },
  'button-primary-hover': {
    backgroundColor: '{colors.action.primary-hover}',
    textColor: '{colors.action.on-primary}'
  },
  'button-secondary': {
    backgroundColor: '{colors.action.secondary}',
    textColor: '{colors.action.on-secondary}',
    typography: '{typography.label-xs}',
    rounded: '{rounded.sm}'
  },
  'button-secondary-hover': {
    backgroundColor: '{colors.action.secondary-hover}',
    textColor: '{colors.action.on-secondary-hover}'
  },
  'button-tertiary': {
    backgroundColor: '{colors.white}',
    textColor: '{colors.action.outline}',
    typography: '{typography.label-xs}',
    rounded: '{rounded.sm}'
  },
  'button-tertiary-hover': {
    backgroundColor: '{colors.action.outline-hover-surface}',
    textColor: '{colors.action.outline-hover}'
  },
  'button-disabled': {
    backgroundColor: '{colors.action.disabled}',
    textColor: '{colors.action.on-disabled}'
  },
  link: {
    textColor: '{colors.link.default}'
  },
  'link-hover': {
    textColor: '{colors.link.hover}'
  }
}
