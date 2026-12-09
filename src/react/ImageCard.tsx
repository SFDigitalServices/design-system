import type { ComponentProps } from 'react'
import { TEXT_CLASSES } from './Text'
import type { ClassifiableElement } from './utils'
import { classed, classify, withDisplayName } from './utils'

const ImageCardWrapper = withDisplayName(
  classed('a', {
    base: 'col-span-full md:col-span-6 lg:col-span-4 group',
    variants: {
      size: {
        large: 'block space-y-20',
        small: [
          'flex flex-row-reverse gap-16 items-center justify-between',
          'border-solid border-b-1 border-neutral300',
          // bottom padding should match Grid's vertical gap for consistent spacing
          // FIXME: these should use the same spacing tokens!
          'pb-20 mb:pb-28'
        ].join(' ')
      }
    },
    defaultVariants: {
      size: 'large'
    }
  }),
  'ImageCard.Wrapper'
)

const LINK_CLASSES = 'text-primary500 group-hover:text-primary800'

const HeadingLg = withDisplayName(
  classed(
    'div',
    TEXT_CLASSES.headingLgListItem,
    LINK_CLASSES,
    '!mb-12 line-clamp-2'
  ),
  'ImageCard.HeadingLg'
)

const HeadingSm = withDisplayName(
  classed('div', TEXT_CLASSES.headingSm, LINK_CLASSES, '!mb-0 line-clamp-2'),
  'ImageCard.HeadingSm'
)

const Description = withDisplayName(
  classed('p', TEXT_CLASSES.body, 'text-black line-clamp-3'),
  'ImageCard.Description'
)

export type ImageCardProps = ComponentProps<typeof ImageCardWrapper> & {
  image: ClassifiableElement | null | undefined
}

const imageClasses = {
  large: 'w-full aspect-video object-cover object-center',
  small: 'w-80 aspect-square object-cover object-center'
} as const

export const ImageCard = Object.assign(
  function ImageCard({ image, children, ...rest }: ImageCardProps) {
    return (
      <ImageCardWrapper data-testid="highlight" {...rest}>
        {image ? classify(image, imageClasses[rest.size || 'large']) : null}
        <div>{children}</div>
      </ImageCardWrapper>
    )
  },
  {
    displayName: 'ImageCard',
    HeadingLg,
    HeadingSm,
    Description
  }
)
