import type { ComponentProps, ReactNode } from 'react'
import { TEXT_CLASSES } from './Text'
import type { AnyComponent } from './types'
import type { ClassifiableElement } from './utils'
import { classed, classify, withDisplayName } from './utils'

type SpotlightVariant = 'horizontal' | 'vertical' | 'background'

export type SpotlightProps = ComponentProps<typeof Wrapper> & {
  layout?: SpotlightVariant
  reverse?: boolean
}

// Children style themselves from the wrapper's data-layout attribute via
// named group variants, so no runtime context is needed.
const Wrapper = classed('div', {
  base: [
    'group/spotlight',
    'flex flex-col flex-nowrap items-center p-20 gap-16 md:rounded-4 md:p-28 md:gap-28',
    // defaults
    'bg-theme-secondary text-primary800',
    // themed overrides
    'theme-teal:text-secondary800',
    'theme-orange:text-accent800',
    'theme-red:text-danger800',
    'theme-green:text-success800',
    'theme-black:bg-neutral800'
  ].join(' '),
  variants: {
    layout: {
      horizontal: 'md:flex-row *:basis-1/2',
      vertical: 'md:flex-col',
      background: 'bg-[transparent] relative mb-28 md:flex-row *:basis-1/2'
    },
    reverse: {
      true: 'md:flex-row-reverse',
      false: ''
    }
  },
  defaultProps: {
    // @ts-expect-error data attributes are ok
    'data-testid': 'spotlight'
  }
})

const imageClass = [
  'rounded-4 object-cover',
  'group-data-[layout=horizontal]/spotlight:aspect-[4/3]',
  'group-data-[layout=vertical]/spotlight:aspect-[3/1]',
  'group-data-[layout=background]/spotlight:rounded-0 group-data-[layout=background]/spotlight:absolute group-data-[layout=background]/spotlight:top-0 group-data-[layout=background]/spotlight:left-0 group-data-[layout=background]/spotlight:size-full'
].join(' ')

const Content = classed('div', {
  base: [
    'space-y-20',
    'group-data-[layout=vertical]/spotlight:order-2 group-data-[layout=vertical]/spotlight:w-full',
    'group-data-[layout=background]/spotlight:relative group-data-[layout=background]/spotlight:z-10 group-data-[layout=background]/spotlight:rounded-4 group-data-[layout=background]/spotlight:p-20 md:group-data-[layout=background]/spotlight:p-28',
    'theme-black:text-white',
    'group-data-[layout=background]/spotlight:bg-white group-data-[layout=background]/spotlight:text-black'
  ].join(' '),
  defaultProps: {
    // @ts-expect-error data attributes are ok
    'data-testid': 'spotlight-content'
  }
})

const Figure = classed(
  'figure',
  // the image always comes first in vertical layouts
  'group-data-[layout=vertical]/spotlight:order-1',
  {
    defaultProps: {
      // @ts-expect-error data attributes are ok
      'data-testid': 'spotlight-figure'
    }
  }
)

type FigureProps = Omit<ComponentProps<typeof Figure>, 'children'> & {
  children?: ClassifiableElement | null
  attribution?: ReactNode
}

const Caption = classed(
  'figcaption',
  'empty:hidden text-label-xs mt-[10px]',
  'link:text-primary500 link:underline',
  'theme-black:text-white theme-black:link:text-inherit',
  'group-data-[layout=background]/spotlight:absolute group-data-[layout=background]/spotlight:z-0 group-data-[layout=background]/spotlight:top-full group-data-[layout=background]/spotlight:left-0',
  {
    defaultProps: {
      // @ts-expect-error data attributes are ok
      'data-testid': 'spotlight-attribution'
    }
  }
)

function Image({ attribution, children: image, ...rest }: FigureProps) {
  if (!image) return null
  return (
    <Figure {...rest}>
      {classify(image, imageClass)}
      {attribution ? <Caption>{attribution}</Caption> : null}
    </Figure>
  )
}

const Heading = classed(
  'h2' as AnyComponent,
  TEXT_CLASSES.headingXl,
  'text-inherit mb-0'
)

export const Spotlight = Object.assign(
  function Spotlight({ layout = 'horizontal', ...rest }: SpotlightProps) {
    return <Wrapper {...{ layout, ...rest }} data-layout={layout} />
  },
  {
    displayName: 'Spotlight',
    Content: withDisplayName(Content, 'Spotlight.Content'),
    Heading: withDisplayName(Heading, 'Spotlight.Heading'),
    Image: withDisplayName(Image, 'Spotlight.Image')
  }
)
