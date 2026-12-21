import type { ComponentProps } from 'react'
import type { AnyComponent } from './types'
import { classed, withDefaultProps, withDisplayName } from './utils'

/**
 * These are the Tailwind classes necessary for each of our distinct text styles
 * that determine both the <Text> variants and variant components (<BodyText>,
 * etc.).
 *
 * FIXME: we shouldn't set margins here. Doing so means that we have to override
 * with !mb-* utilities (side note: shouldn't tailwind-merge handle this?), and
 * spacing decisions should be made at the component level.
 */
export const TEXT_CLASSES = Object.freeze({
  body: 'font-body text-body',
  small: 'font-body text-small',
  headingXs: 'font-body text-heading-xs text-neutral900 mb-space-label',
  headingSm: 'font-body text-heading-sm text-neutral900 mb-space-body lg:mb-8',
  headingMd:
    'font-body text-heading-md lg:text-desktop-heading-md text-neutral900 mb-space-body',
  headingLg:
    'font-slab text-heading-lg lg:text-desktop-heading-lg text-neutral900 mb-space-body',
  headingLgListItem:
    'font-body text-heading-lg-li lg:text-desktop-heading-lg-li text-neutral900 mb-space-body',
  headingXl:
    'font-slab text-heading-xl lg:text-desktop-heading-xl text-neutral900 mb-space-body',
  headingXlSans:
    'font-sans text-heading-xl lg:text-desktop-heading-xl text-neutral900 mb-space-body',
  headingXXl:
    'font-slab text-heading-xxl lg:text-desktop-heading-xxl text-neutral900 mb-space-body',
  displayLg: 'font-body text-display-lg lg:text-desktop-display-lg',
  displayXXXl:
    'font-slab text-display-xxxl lg:text-desktop-display-xxxl text-neutral900 mb-space-body lg:mb-16',
  mono: 'font-monospace text-body',
  /**
   * TODO: delete this variant along with {@link Label}
   */
  label: 'font-body text-label',
  labelXs: 'font-body text-label-xs mb-space-body',
  labelSm: 'font-body text-label-sm mb-space-body',
  labelMd: 'font-body text-label-md mb-space-body'
})

export const Text = withDisplayName(
  // FIXME: this should render a div. The cast keeps `as` polymorphic.
  classed('span' as AnyComponent, {
    variants: {
      variant: TEXT_CLASSES,
      romanType: {
        serif: 'font-slab',
        sans: 'font-body'
      }
    }
  }),
  'Text'
)

export type TextProps = ComponentProps<typeof Text>

export type TextVariant = NonNullable<TextProps['variant']>

/**
 * FIXME: these should use withFixedProps() because overriding the `variant`
 * doesn't make sense.
 */

export const BodyText = withDefaultProps(Text, { variant: 'body' }, 'BodyText')
export const SmallText = withDefaultProps(
  Text,
  { variant: 'small' },
  'SmallText'
)
export const HeadingXs = withDefaultProps(
  Text,
  { variant: 'headingXs' },
  'HeadingXs'
)
export const HeadingSm = withDefaultProps(
  Text,
  { variant: 'headingSm' },
  'HeadingSm'
)
export const HeadingMd = withDefaultProps(
  Text,
  { variant: 'headingMd' },
  'HeadingMd'
)
export const HeadingLg = withDefaultProps(
  Text,
  { variant: 'headingLg' },
  'HeadingLg'
)
export const HeadingLgListItem = withDefaultProps(
  Text,
  {
    variant: 'headingLgListItem'
  },
  'HeadingLgListItem'
)
export const HeadingXl = withDefaultProps(
  Text,
  { variant: 'headingXl' },
  'HeadingXl'
)
export const HeadingXlSans = withDefaultProps(
  Text,
  {
    variant: 'headingXlSans'
  },
  'HeadingXlSans'
)
export const HeadingXXl = withDefaultProps(
  Text,
  { variant: 'headingXXl' },
  'HeadingXXl'
)
export const DisplayLg = withDefaultProps(
  Text,
  { variant: 'displayLg' },
  'DisplayLg'
)
export const DisplayXXXl = withDefaultProps(
  Text,
  { variant: 'displayXXXl' },
  'DisplayXXXl'
)
export const Monospace = withDefaultProps(
  Text,
  { variant: 'mono' },
  'Monospace'
)
/**
 * @deprecated This has the same exact style as {@link BodyText}, and will be
 * removed in a future major version.
 */
export const Label = withDefaultProps(Text, { variant: 'label' }, 'Label')
export const LabelXs = withDefaultProps(Text, { variant: 'labelXs' }, 'LabelXs')
export const LabelSm = withDefaultProps(Text, { variant: 'labelSm' }, 'LabelSm')
export const LabelMd = withDefaultProps(Text, { variant: 'labelMd' }, 'LabelMd')
