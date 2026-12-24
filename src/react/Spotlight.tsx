import { classed as coreClassed } from '@tw-classed/core'
import type { ComponentProps, ComponentType, ReactNode } from 'react'
import { createContext, useContext } from 'react'
import { TEXT_CLASSES } from './Text'
import type { AnyComponent } from './types'
import type { ClassifiableElement } from './utils'
import { classed, classify, withDisplayName } from './utils'

type SpotlightLayout = 'horizontal' | 'vertical' | 'background'
type ImagePosition = 'left' | 'right'

export type SpotlightProps = ComponentProps<typeof Wrapper> & {
  layout?: SpotlightLayout
  imagePosition?: ImagePosition
}

type ImageProps = {
  children?: ClassifiableElement | null
  layout?: SpotlightLayout
  attribution?: ReactNode
}

type SpotlightContextProps = Pick<SpotlightProps, 'layout' | 'imagePosition'>

const SpotlightContext = createContext<SpotlightContextProps>({})

const Wrapper = withContextVariant(
  classed('div', {
    base: [
      'relative',
      'grid grid-cols-1 items-center p-20 gap-16',
      'md:rounded-4 md:p-28 md:gap-28',
      'bg-theme-secondary text-primary800',
      /**
       * Theme-specific overrides. These should be part of the [data-theme]
       * custom variable configurations in colors.css.
       */
      'theme-teal:text-secondary800',
      'theme-orange:text-accent800',
      'theme-red:text-danger800',
      'theme-green:text-success800',
      'theme-black:text-white'
    ].join(' '),
    variants: {
      layout: {
        horizontal: 'md:grid-cols-2',
        vertical: '',
        // the image, content, and caption overlap in the first grid row
        background: [
          'items-start gap-0 p-0 bg-[transparent]',
          'md:grid-cols-2 md:gap-y-0 md:p-0 md:rounded-0',
          // background layouts don't apply theme colors?
          '!text-primary800'
        ].join(' ')
      },
      imagePosition: {
        left: '',
        right: ''
      }
    },
    defaultProps: {
      // @ts-expect-error data attributes are ok
      'data-testid': 'spotlight'
    }
  })
)

const imageClass = coreClassed({
  base: 'object-cover',
  variants: {
    layout: {
      horizontal: 'rounded-4 aspect-[2/1] md:aspect-[4/3]',
      vertical: 'rounded-4 aspect-[3/1]',
      background: [
        // Below md: bleed to the viewport edges from inside a centered container.
        'col-start-1 row-start-1 row-end-2 h-[268px] w-[100vw] max-w-[none] mx-[calc(50%-50vw)]',
        // At md+: absolutely positioned within its grid area, so it fills the
        // content row without contributing its intrinsic height to it.
        'md:absolute md:inset-0 md:col-end-3 md:size-full md:mx-0 md:rounded-4'
      ].join(' ')
    }
  }
})

const Image = withContextVariant(function Image({
  attribution,
  layout,
  children: image,
  ...rest
}: ImageProps) {
  if (!image) return null
  return (
    <Figure {...rest}>
      {classify(image, imageClass({ layout }))}
      {attribution ? <Caption>{attribution}</Caption> : null}
    </Figure>
  )
})

const Content = withContextVariant(
  classed('div', {
    base: [
      // space between children
      'space-y-20'
    ].join(' '),
    variants: {
      layout: {
        horizontal: 'order-2',
        // FIXME: add max-w-[65ch] (e.g.) to keep lines at a readable length
        vertical: 'order-2 w-full justify-self-start',
        background: [
          'relative z-10 col-start-1 row-start-1 mt-[240px] bg-white rounded-4 p-20 shadow-md',
          'md:m-28 md:p-28 md:shadow-none'
        ].join(' ')
      },
      imagePosition: {
        left: '',
        right: ''
      }
    },
    compoundVariants: [
      {
        // place the content before the image
        layout: 'horizontal',
        imagePosition: 'right',
        className: 'md:order-first'
      },
      {
        // in background layouts when the is on the left, adjust the right
        // margin to align with the layout grid
        layout: 'background',
        imagePosition: 'right',
        className: 'md:mr-0'
      },
      {
        // in background layouts when the content is on the right, adjust the
        // left margin to align with the layout grid
        layout: 'background',
        imagePosition: 'left',
        className: 'md:col-start-2 md:ml-0'
      }
    ],
    defaultProps: {
      // @ts-expect-error data attributes are ok
      'data-testid': 'spotlight-content'
    }
  })
)

const Figure = withContextVariant(
  classed('figure', {
    variants: {
      layout: {
        // the image comes "first" (left) by default
        horizontal: 'order-1',
        vertical: 'order-1',
        // lets the image and caption be placed on the wrapper's grid
        background: 'contents'
      },
      imagePosition: {
        left: '',
        right: ''
      }
    },
    defaultProps: {
      // @ts-expect-error data attributes are ok
      'data-testid': 'spotlight-figure'
    }
  })
)

const Caption = withContextVariant(
  classed('figcaption', {
    base: 'empty:hidden text-label-xs link:text-primary500 theme-black:link:text-inherit link:underline mt-[10px]',
    variants: {
      layout: {
        horizontal: '',
        vertical: '',
        background: 'col-span-full row-start-2'
      },
      imagePosition: {
        left: '',
        right: ''
      }
    },
    defaultProps: {
      // @ts-expect-error data attributes are ok
      'data-testid': 'spotlight-attribution'
    }
  })
)

const Heading = classed(
  'h2' as AnyComponent,
  TEXT_CLASSES.headingXl,
  'text-inherit mb-0'
)

export const Spotlight = Object.assign(
  function Spotlight({
    layout = 'horizontal',
    imagePosition = 'left',
    ...rest
  }: SpotlightProps) {
    return (
      <SpotlightContext.Provider value={{ layout, imagePosition }}>
        <Wrapper {...{ layout, imagePosition, ...rest }} />
      </SpotlightContext.Provider>
    )
  },
  {
    displayName: 'Spotlight',
    Content: withDisplayName(Content, 'Spotlight.Content'),
    Heading: withDisplayName(Heading, 'Spotlight.Heading'),
    Image: withDisplayName(Image, 'Spotlight.Image')
  }
)

/**
 * Create a component that always gets {@link SpotlightContextProps} props from
 * context provided by the enclosing `<Spotlight>`.
 */
function withContextVariant<
  // NB: we can't use Pick<SpotlightProps, '...'> here because that creates a
  // circular reference
  P extends {
    layout?: SpotlightLayout
    imagePosition?: ImagePosition
  }
>(Component: ComponentType<P>) {
  return function WithContextVariant(props: P) {
    const { layout, imagePosition } = useContext(SpotlightContext)
    return <Component {...{ layout, imagePosition, ...props }} />
  }
}
