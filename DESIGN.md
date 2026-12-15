---
version: alpha
name: sf.gov design system
description: Design tokens and guidance for the City and County of San Francisco
colors:
  primary: "{colors.primary-500}"
  action:
    primary: "{colors.primary-500}"
    primary-hover: "{colors.primary-800}"
    on-primary: "{colors.white}"
    secondary: "{colors.primary-100}"
    secondary-hover: "{colors.primary-200}"
    on-secondary: "{colors.primary-700}"
    on-secondary-hover: "{colors.primary-900}"
    outline: "{colors.primary-500}"
    outline-hover: "{colors.primary-700}"
    outline-hover-surface: "{colors.primary-100}"
    disabled: "{colors.neutral-100}"
    on-disabled: "{colors.neutral-300}"
  link:
    default: "{colors.primary-500}"
    hover: "{colors.primary-700}"
  focus:
    ring: "{colors.primary-500}"
  themes:
    blue:
      primary: "{colors.primary-600}"
      secondary: "{colors.primary-50}"
      accent: "{colors.themes.blue.primary}"
      accent-secondary: "{colors.themes.blue.secondary}"
      calendar-primary: "{colors.themes.blue.primary}"
      calendar-accent: "{colors.themes.blue.secondary}"
    teal:
      primary: "{colors.secondary-600}"
      secondary: "{colors.secondary-50}"
      accent: "{colors.themes.teal.primary}"
      accent-secondary: "{colors.themes.teal.secondary}"
      calendar-primary: "{colors.themes.teal.primary}"
      calendar-accent: "{colors.themes.teal.secondary}"
    orange:
      primary: "{colors.accent-600}"
      secondary: "{colors.accent-50}"
      accent: "{colors.themes.orange.primary}"
      accent-secondary: "{colors.themes.orange.secondary}"
      calendar-primary: "{colors.themes.orange.primary}"
      calendar-accent: "{colors.themes.orange.secondary}"
    green:
      primary: "{colors.green-dark}"
      secondary: "{colors.green-light}"
      accent: "{colors.themes.green.primary}"
      accent-secondary: "{colors.themes.green.secondary}"
      calendar-primary: "{colors.themes.green.primary}"
      calendar-accent: "{colors.themes.green.secondary}"
    pink:
      primary: "{colors.pink-dark}"
      secondary: "{colors.pink-light}"
      accent: "{colors.themes.pink.primary}"
      accent-secondary: "{colors.themes.pink.secondary}"
      calendar-primary: "{colors.themes.pink.primary}"
      calendar-accent: "{colors.themes.pink.secondary}"
    brown:
      primary: "{colors.brown-dark}"
      secondary: "{colors.brown-light}"
      accent: "{colors.themes.brown.primary}"
      accent-secondary: "{colors.themes.brown.secondary}"
      calendar-primary: "{colors.themes.brown.primary}"
      calendar-accent: "{colors.themes.brown.secondary}"
    red:
      primary: "{colors.red-dark}"
      secondary: "{colors.red-light}"
      accent: "{colors.themes.red.primary}"
      accent-secondary: "{colors.themes.red.secondary}"
      calendar-primary: "{colors.themes.red.primary}"
      calendar-accent: "{colors.themes.red.secondary}"
  primary-10: "#F3F8FE"
  primary-50: "#e9f1fe"
  primary-100: "#dfebfd"
  primary-200: "#afccf7"
  primary-300: "#83aceb"
  primary-400: "#5a8dd9"
  primary-500: "#2A60AF"
  primary-600: "#1b519e"
  primary-700: "#043578"
  primary-800: "#001d4e"
  primary-900: "#000925"
  secondary-10: "#F2F9FA"
  secondary-50: "#E6F4F5"
  secondary-100: "#daeff0"
  secondary-200: "#a2d5d8"
  secondary-300: "#6ababf"
  secondary-400: "#2b9ea5"
  secondary-500: "#008189"
  secondary-600: "#00646c"
  secondary-700: "#00464e"
  secondary-800: "#002a30"
  secondary-900: "#001013"
  accent-10: "#FFF5F0"
  accent-50: "#FEEDE3"
  accent-100: "#fde4d7"
  accent-200: "#f6bc9b"
  accent-300: "#e79362"
  accent-400: "#d26d28"
  accent-500: "#b64a00"
  accent-600: "#942a00"
  accent-700: "#6f0f00"
  accent-800: "#470000"
  accent-900: "#200000"
  information-10: "#F2F8FF"
  information-50: "#E5F1FF"
  information-100: "#daebff"
  information-200: "#a3ccff"
  information-300: "#6faaff"
  information-400: "#4088fd"
  information-500: "#1066e5"
  information-600: "#0046c2"
  information-700: "#002996"
  information-800: "#001264"
  information-900: "#000331"
  success-10: "#F3FAF0"
  success-50: "#E8F5E2"
  success-100: "#def1d6"
  success-200: "#aed998"
  success-300: "#80bf5b"
  success-400: "#55a30f"
  success-500: "#2d8600"
  success-600: "#026800"
  success-700: "#004a00"
  success-800: "#002c00"
  success-900: "#001100"
  warning-50: "#faefe1"
  warning-100: "#f7e7d3"
  warning-200: "#e8c492"
  warning-300: "#d69f50"
  warning-400: "#bf7d00"
  warning-500: "#a35d00"
  warning-600: "#843f00"
  warning-700: "#612600"
  warning-800: "#3e1200"
  warning-900: "#1b0400"
  danger-10: "#FFF4F1"
  danger-50: "#FFEAE5"
  danger-100: "#ffe0d9"
  danger-200: "#ffb0a2"
  danger-300: "#ff7f6e"
  danger-400: "#ec4e3e"
  danger-500: "#d0110b"
  danger-600: "#ac0000"
  danger-700: "#810000"
  danger-800: "#550000"
  danger-900: "#280000"
  neutral-10: "#f7f8f8"
  neutral-50: "#eff0f0"
  neutral-100: "#e9eaea"
  neutral-200: "#c9caca"
  neutral-300: "#aaabab"
  neutral-400: "#8b8d8d"
  neutral-500: "#6e7070"
  neutral-600: "#535454"
  neutral-700: "#383939"
  neutral-800: "#202121"
  neutral-900: "#0b0b0b"
  white: "#fcfcfc"
  black: "#0b0c0c"
  green-dark: "#357430"
  green-light: "#E6F0DE"
  pink-dark: "#9E4273"
  pink-light: "#F6EBF1"
  brown-dark: "#564138"
  brown-light: "#EFE9E6"
  red-dark: "#8F0015"
  red-light: "#FFEBEE"
typography:
  small:
    fontFamily: Roboto Flex
    fontSize: 14px
    lineHeight: 24px
  h1:
    fontFamily: Roboto Flex
    fontSize: 36px
    lineHeight: 24px
  h2:
    fontFamily: Roboto Flex
    fontSize: 32px
    lineHeight: 24px
  h3:
    fontFamily: Roboto Flex
    fontSize: 26px
    lineHeight: 24px
  h4:
    fontFamily: Roboto Flex
    fontSize: 20px
    lineHeight: 24px
  h6:
    fontFamily: Roboto Flex
    fontSize: 16px
    lineHeight: 24px
  desktop-display-xxxl:
    fontFamily: Roboto Flex
    fontSize: 46px
    fontWeight: 600
    lineHeight: 56px
  desktop-display-lg:
    fontFamily: Roboto Flex
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
  desktop-heading-xxl:
    fontFamily: Roboto Flex
    fontSize: 40px
    fontWeight: 500
    lineHeight: 52px
  desktop-heading-xl:
    fontFamily: Roboto Flex
    fontSize: 32px
    fontWeight: 600
    lineHeight: 44px
  desktop-heading-lg:
    fontFamily: Roboto Flex
    fontSize: 24px
    fontWeight: 500
    lineHeight: 32px
  desktop-heading-lg-li:
    fontFamily: Roboto Flex
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
  desktop-heading-md:
    fontFamily: Roboto Flex
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
  desktop-heading-sm:
    fontFamily: Roboto Flex
    fontSize: 16px
    fontWeight: 800
    lineHeight: 24px
  desktop-heading-xs:
    fontFamily: Roboto Flex
    fontSize: 14px
    fontWeight: 300
    lineHeight: 20px
  display-xxxl:
    fontFamily: Roboto Flex
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
  display-lg:
    fontFamily: Roboto Flex
    fontSize: 20px
    fontWeight: 400
    lineHeight: 24px
  heading-xxl:
    fontFamily: Roboto Flex
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
  heading-xl:
    fontFamily: Roboto Flex
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
  heading-lg:
    fontFamily: Roboto Flex
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
  heading-lg-li:
    fontFamily: Roboto Flex
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
  heading-md:
    fontFamily: Roboto Flex
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
  heading-sm:
    fontFamily: Roboto Flex
    fontSize: 16px
    fontWeight: 800
    lineHeight: 24px
  heading-xs:
    fontFamily: Roboto Flex
    fontSize: 14px
    fontWeight: 300
    lineHeight: 20px
  body:
    fontFamily: Roboto Flex
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  label-md:
    fontFamily: Roboto Flex
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
  label-sm:
    fontFamily: Roboto Flex
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  label-xs:
    fontFamily: Roboto Flex
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
rounded:
  sm: 4px
  md: 8px
  lg: 16px
spacing:
  xxs: 4px
  xs: 12px
  sm: 16px
  md: 20px
  lg: 28px
  xl: 40px
  xxl: 60px
components:
  button-primary:
    backgroundColor: "{colors.action.primary}"
    textColor: "{colors.action.on-primary}"
    typography: "{typography.label-xs}"
    rounded: "{rounded.sm}"
  button-primary-hover:
    backgroundColor: "{colors.action.primary-hover}"
    textColor: "{colors.action.on-primary}"
  button-secondary:
    backgroundColor: "{colors.action.secondary}"
    textColor: "{colors.action.on-secondary}"
    typography: "{typography.label-xs}"
    rounded: "{rounded.sm}"
  button-secondary-hover:
    backgroundColor: "{colors.action.secondary-hover}"
    textColor: "{colors.action.on-secondary-hover}"
  button-tertiary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.action.outline}"
    typography: "{typography.label-xs}"
    rounded: "{rounded.sm}"
  button-tertiary-hover:
    backgroundColor: "{colors.action.outline-hover-surface}"
    textColor: "{colors.action.outline-hover}"
  button-disabled:
    backgroundColor: "{colors.action.disabled}"
    textColor: "{colors.action.on-disabled}"
  link:
    textColor: "{colors.link.default}"
  link-hover:
    textColor: "{colors.link.hover}"
---

# sf.gov design system

## Overview

The `@sfgov/design-system` npm package provides React components, design tokens,
and a Tailwind preset for City and County of San Francisco websites. See the
[package] for more information about the React components and Tailwind
configuration.

## Colors

Primitive palettes (with the `primary`, `secondary`, `accent`, `information`,
`success`, `warning`, `danger`, `neutral` prefixes) are numbered ramps from 10
(lightest) to 900 (darkest). Prefer the semantic groups, which map roles to
primitives:

- `action.*`: button fills, hover states and their foreground colors
- `link.*`: inline link colors
- `focus.ring`: the focus outline color

## Typography

Type styles come from the Tailwind theme and are named by role and size, for
example `heading-md` and `label-xs`. `desktop-*` variants apply at larger
breakpoints.

## Layout

Spacing tokens are named `space-*`. Breakpoints are `xs` (375px), `sm` (640px),
`md` (768px), `lg` (1024px) and `xl` (1280px).

### Containers

Content should be wrapped in a container element with the same styles as the
`Container` React component, which provides standard horizontal margins and
centers content with a max-width on larger viewports:

```css
.Container {
  margin-left: 20px;
  margin-right: 20px;
  max-width: 1076px
}
@media (min-width: 768px) {
  .Container {
    margin-left: 28px;
    margin-right: 28px
  }
}
@media (min-width: 1024px) {
  .Container {
    margin-left: 96px;
    margin-right: 96px
  }
}
@media (min-width: 1280px) {
  .Container {
    margin-left: auto;
    margin-right: auto
  }
}
```

### Layout grid

Our layout grid is a CSS grid with 6 initial columns and 12 at the `md`
breakpoint with a responsive gap:

```css
.Grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 20px
}
@media (min-width: 768px) {
  .Grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 28px
  }
}
```

Use `grid-column` styles to set column spans for individual grid elements.

## Components

Import the React components from `@sfgov/design-system/react`. Our components
use Tailwind classes, so you'll need to use Tailwind with our preset to generate
the required CSS. See the [package] for more information.

All of our components are polymorphic and can render other elements (or
components) with the `as` prop. See the [tw-classed docs] for more information.

[package]: https://www.npmjs.com/package/@sfgov/design-system
[tw-classed docs]: https://tw-classed.vercel.app/docs/api
