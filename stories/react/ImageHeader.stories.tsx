import { Container, DisplayXXXl, ImageHeader } from '#src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  HEADER_IMAGES,
  PlaceholderSiteHeader,
  mappingInput,
  renderImage
} from '../helpers'

export type ImageHeaderArgs = {
  heading: string
  image?: keyof typeof HEADER_IMAGES
}

const meta: Meta<ImageHeaderArgs> = {
  title: 'React/ImageHeader',
  argTypes: {
    heading: {
      name: 'Heading',
      description: 'rendered as &lt;DisplayXXL&gt;{...}&lt;/DisplayXXL&gt;'
    },
    image: {
      type: 'string',
      ...mappingInput(HEADER_IMAGES)
    }
  },
  render({ heading, image }) {
    return (
      <>
        <PlaceholderSiteHeader />
        <ImageHeader image={renderImage(image)}>
          <DisplayXXXl>{heading}</DisplayXXXl>
        </ImageHeader>
        <Container className="py-20">
          <p>This is content in a container after the ImageHeader.</p>
        </Container>
      </>
    )
  }
}

export default meta

type ImageHeaderStory = StoryObj<typeof meta>

export const WithImage = {
  args: {
    heading: 'Assessor-Recorder',
    image: 'ASR'
  },
  argTypes: {
    image: {
      name: 'Image',
      ...mappingInput(HEADER_IMAGES)
    }
  }
} satisfies ImageHeaderStory

export const NoImage: ImageHeaderStory = {
  args: {
    heading: 'This is an ImageHeader without an image',
    image: undefined
  },
  argTypes: {
    image: {
      table: {
        disable: true
      }
    }
  }
}
