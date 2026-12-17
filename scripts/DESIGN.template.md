{{frontmatter}}

# sf.gov design system

## Overview

The `@sfgov/design-system` npm package provides React components, design tokens,
and a Tailwind preset for City and County of San Francisco websites. See the
[package] for more information about the React components and Tailwind
configuration.

### CSS custom properties

All of the design tokens are available as CSS custom properties ("variables").
Typography tokens are `font` shorthands, so apply them with `font:
var(--typography-body)`.

```css
{{tokens.css}}
```

## Colors

Primitive palettes (with the `primary`, `secondary`, `accent`, `information`,
`success`, `warning`, `danger`, `neutral` prefixes) are numbered ramps from 10
(lightest) to 900 (darkest). Prefer the semantic groups, which map roles to
primitives:

- `surface` and `on-surface`: the default page background and text colors
- `action.*`: button fills, hover states and their foreground colors
- `link.*`: inline link colors
- `focus.ring`: the focus outline color
- `theme.*`: brand colors that change with the active brand theme

### Brand themes

The `theme.*` tokens are the defaults. Setting the `data-theme` attribute on an
element switches to a brand's colors, using the CSS custom properties in
`@sfgov/design-system/css/colors.css`. Within a brand theme, `theme.accent` and
`theme.calendar-primary` follow `theme.primary`, and `theme.accent-secondary`
and `theme.calendar-accent` follow `theme.secondary`.

{{brand-themes.table}}

Use the `theme-*` Tailwind colors (for example, `bg-theme-primary`) only for
elements that should follow the brand. Use other tokens for everything else.

## Typography

Type styles are named by role and size, for example `heading-md` and
`label-xs`. `heading-lg`, `heading-xl`, `heading-xxl` and `display-xxxl` use
Roboto Slab, and all other styles use Roboto Flex. Styles in the `lg` group
override the size and line height of the style with the same name at the `lg`
breakpoint (1024px) and up.

The `Text` React components (for example, `HeadingMd`) apply these styles. In
Tailwind, use the `text-*` class with its `lg:text-desktop-*` counterpart (for
example, `text-heading-md lg:text-desktop-heading-md`).

## Layout

Spacing tokens range from `xxs` (4px) to `xxl` (60px). Breakpoints are `xs`
(375px), `sm` (640px), `md` (768px), `lg` (1024px) and `xl` (1280px).

### Containers

Content should be wrapped in a container element with the same styles as the
`Container` React component, which provides standard horizontal margins and
centers content with a max-width on larger viewports:

```css
{{container.css}}
```

### Layout grid

Our layout grid is a CSS grid with 6 initial columns and 12 at the `md`
breakpoint with a responsive gap:

```css
{{grid.css}}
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
