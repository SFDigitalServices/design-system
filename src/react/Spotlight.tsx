import type { ComponentProps, ReactElement, ReactNode } from 'react'
import type { AnyComponent } from './types'
import { classed, classify, withDisplayName } from './utils'

type SpotlightVariant = 'horizontal' | 'vertical' | 'background'

export type SpotlightProps = ComponentProps<typeof Wrapper> & {
  layout?: SpotlightVariant
  reverse?: boolean
}

const Wrapper = classed('div', 'Spotlight')

const imageClass = 'Spotlight-image'

const Content = classed('div', {
  base: 'Spotlight-content'
})

const Heading = classed('h2' as AnyComponent, 'Spotlight-heading')

const FullWidthWrapper = classed('div', 'Spotlight')

function Image({
  attribution,
  children: image,
  ...rest
}: ComponentProps<'figure'> & {
  children?: ReactElement | null
  attribution?: ReactNode
}) {
  if (!image) return null
  return (
    <figure {...rest}>
      {classify(image, imageClass)}
      {attribution ? <figcaption>{attribution}</figcaption> : null}
    </figure>
  )
}

export const Spotlight = Object.assign(
  function Spotlight({
    layout = 'horizontal',
    reverse,
    ...rest
  }: SpotlightProps) {
    return (
      <Wrapper {...rest} data-layout={layout} data-reverse={String(reverse)} />
    )
  },
  {
    displayName: 'Spotlight',
    Content: withDisplayName(function ContentWrapper({
      children,
      ...rest
    }: ComponentProps<typeof Content>) {
      return (
        <Content {...rest}>
          <div>{children}</div>
        </Content>
      )
    },
    'Spotlight.Content'),
    Heading: withDisplayName(Heading, 'Spotlight.Heading'),
    Image: withDisplayName(Image, 'Spotlight.Image'),
    FullWidth: function FullImage({
      children,
      ...rest
    }: Omit<SpotlightProps, 'layout' | 'reverse'>) {
      return (
        <FullWidthWrapper data-layout="full-width" {...rest}>
          {children}
        </FullWidthWrapper>
      )
    }
  }
)
