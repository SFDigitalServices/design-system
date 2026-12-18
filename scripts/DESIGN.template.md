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
element switches them to a brand's colors. Within a brand theme, `theme.accent`
and `theme.calendar-primary` follow `theme.primary`, and
`theme.accent-secondary` and `theme.calendar-accent` follow `theme.secondary`.

{{brand-themes.table}}

If you're using the Tailwind preset, import
`@sfgov/design-system/css/colors.css` to enable brand themes. Otherwise, use
this CSS, which sets the same custom properties using the ones above:

```css
{{brand-themes.css}}
```

Use the `theme-*` Tailwind colors (for example, `bg-theme-primary`) only for
elements that should follow the brand. Use other tokens for everything else.

## Typography

### Fonts

Our fonts are [Roboto Flex][] ("sans", the default body font) and [Roboto
Slab][] ("slab", primarily used for headings).

You can self-host the fonts via [Fontsource] or load both in the required
weights from the [Google Fonts] CDN with this HTML snippet in your document's
`<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Roboto+Flex:wght@300;400;500;600;700;800&amp;family=Roboto+Slab:wght@300;400;500;600;700&amp;display=swap"
  rel="stylesheet"
/>
```

[Roboto Mono] is our monospace font, but it's optional. Only the `<Monospace>`
text component uses it, and the fallback families (`ui-monospace, monospace`)
are an acceptable tradeoff for the performance impact of loading an additional
custom font.

### Text styles

Text styles are named by role and size, for example `heading-md` and `label-xs`.
`heading-lg`, `heading-xl`, `heading-xxl` and `display-xxxl` use Roboto Slab,
and all other styles use Roboto Flex. Styles in the `lg` group override the size
and line height of the style with the same name at the `lg` breakpoint (1024px)
and up.

The `Text` React components (for example, `HeadingMd`) apply these styles. If
you're not using React, use the corresponding Tailwind classes:

| Token             | React component     | Tailwind classes                                             |
| ----------------- | ------------------- | ------------------------------------------------------------ |
| `body`            | `BodyText`          | `font-sans text-body`                                        |
| `small`           | `SmallText`         | `font-sans text-small`                                       |
| `heading-xs`      | `HeadingXs`         | `font-sans text-heading-xs`                                  |
| `heading-sm`      | `HeadingSm`         | `font-sans text-heading-sm`                                  |
| `heading-md`      | `HeadingMd`         | `font-sans text-heading-md lg:text-desktop-heading-md`       |
| `heading-lg`      | `HeadingLg`         | `font-slab text-heading-lg lg:text-desktop-heading-lg`       |
| `heading-lg-li`   | `HeadingLgListItem` | `font-sans text-heading-lg-li lg:text-desktop-heading-lg-li` |
| `heading-xl`      | `HeadingXl`         | `font-slab text-heading-xl lg:text-desktop-heading-xl`       |
| `heading-xl-sans` | `HeadingXlSans`     | `font-sans text-heading-xl lg:text-desktop-heading-xl`       |
| `heading-xxl`     | `HeadingXXl`        | `font-slab text-heading-xxl lg:text-desktop-heading-xxl`     |
| `display-lg`      | `DisplayLg`         | `font-sans text-display-lg lg:text-desktop-display-lg`       |
| `display-xxxl`    | `DisplayXXXl`       | `font-slab text-display-xxxl lg:text-desktop-display-xxxl`   |
| `label-xs`        | `LabelXs`           | `font-sans text-label-xs`                                    |
| `label-sm`        | `LabelSm`           | `font-sans text-label-sm`                                    |
| `label-md`        | `LabelMd`           | `font-sans text-label-md`                                    |
| —                 | `Monospace`         | `font-monospace text-body`                                   |

Most of the React components also set a bottom margin, but this will be
deprecated in an upcoming major version.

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

Many components are polymorphic and can render other elements or components via
the `as` prop. See the [tw-classed docs] for more information.

[fontsource]: https://fontsource.org/docs/getting-started/introduction
[google fonts]: https://developers.google.com/fonts/docs/css2
[package]: https://www.npmjs.com/package/@sfgov/design-system
[roboto flex]: https://fonts.google.com/specimen/Roboto+Flex
[roboto mono]: https://fonts.google.com/specimen/Roboto+Mono
[roboto slab]: https://fonts.google.com/specimen/Roboto+Slab
[tw-classed docs]: https://tw-classed.vercel.app/docs/api
