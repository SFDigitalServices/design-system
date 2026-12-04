import { Grid, Highlight } from '#src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  HEADER_IMAGES,
  disableArgs,
  mappingInput,
  renderImage,
  withContainer
} from '../helpers'

type HighlightArgs = {
  image: keyof typeof HEADER_IMAGES
  heading: string
  description: string
}

const meta: Meta<HighlightArgs> = {
  title: 'React/Highlight',
  args: {
    image: 'SodaTax',
    heading: 'Highlight title reaches the 50 character max limit',
    description:
      'The highlight component description must not exceed 120 characters and should be kept between 80 and 100 characters now.'
  },
  argTypes: {
    image: {
      name: 'Image',
      ...mappingInput(HEADER_IMAGES)
    },
    heading: {
      name: 'Heading'
    },
    description: {
      name: 'Description'
    }
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/2sMxDPHy2gTjuCWAZhF3VQ/Components?node-id=21537-26527&t=ZjWk3cbnv6afb0LB-0'
    }
  },
  render({ image, heading, description }) {
    return (
      <Highlight href="#" image={renderImage(image)}>
        <Highlight.Heading>{heading}</Highlight.Heading>
        <Highlight.Description>{description}</Highlight.Description>
      </Highlight>
    )
  },
  decorators: [withContainer()]
}

export default meta

type HighlightStory = StoryObj<typeof meta>

export const Default: HighlightStory = {}

const SPECIMENS: Array<HighlightArgs> = [
  {
    image: 'ASR',
    heading: 'Highlight title reaches the 50 character max limit',
    description:
      'The highlight component description must not exceed 120 characters'
  },
  {
    image: 'DPH',
    heading: 'This is a title with more than 50 characters just in case',
    description: 'A very short description'
  },
  {
    image: 'D8',
    heading: 'Another with a short title',
    description:
      'And a description with more than 120 characters because you just never know'
  }
]

export const Highlights: StoryObj<{ count: number }> = {
  args: {
    count: 3
  },
  argTypes: {
    count: {
      name: 'Count',
      type: 'number',
      control: {
        min: 1,
        max: 9
      }
    },
    ...disableArgs('image', 'heading', 'description')
  },
  render({ count }) {
    const specimens = Array.from({ length: count }).map(
      (_, i) => SPECIMENS[i % SPECIMENS.length]
    )
    return (
      <Grid>
        {specimens.map(({ image, heading, description }, i) => (
          <Highlight href="#" image={renderImage(HEADER_IMAGES[image])} key={i}>
            <Highlight.Heading>{heading}</Highlight.Heading>
            <Highlight.Description>{description}</Highlight.Description>
          </Highlight>
        ))}
      </Grid>
    )
  }
}

export const TwoUp: HighlightStory = {
  render({ image, heading, description }) {
    return (
      <Grid>
        {Array.from({ length: 2 }).map((_, i) => (
          <Highlight
            href="#"
            className="lg:col-span-6"
            image={renderImage(image)}
            key={i}
          >
            <Highlight.Heading>{heading}</Highlight.Heading>
            <Highlight.Description>{description}</Highlight.Description>
          </Highlight>
        ))}
      </Grid>
    )
  }
}
