import type { ComponentProps } from 'react'
import { TEXT_CLASSES } from './Text'
import type { ClassifiableElement } from './utils'
import { classed, classify, withDisplayName } from './utils'

const HighlightWrapper = classed('a', {
  base: 'block space-y-20 col-span-full md:col-span-6 lg:col-span-4 group'
})

const Heading = classed(
  'div',
  TEXT_CLASSES.headingLgListItem,
  'text-primary500 group-hover:text-primary800'
)

const Description = classed('p', TEXT_CLASSES.body, 'text-black')

export type HighlightProps = ComponentProps<typeof HighlightWrapper> & {
  image: ClassifiableElement | null | undefined
}

function HighlightSkeleton({ image, children, ...rest }: HighlightProps) {
  return (
    <HighlightWrapper data-testid="highlight" {...rest}>
      {image
        ? classify(image, 'w-full aspect-video object-cover object-center')
        : null}
      <div className="space-y-12">{children}</div>
    </HighlightWrapper>
  )
}

export const Highlight = Object.assign(HighlightSkeleton, {
  displayName: 'Highlight',
  Heading: withDisplayName(Heading, 'Highlight.Heading'),
  Description: withDisplayName(Description, 'Highlight.Description')
})
