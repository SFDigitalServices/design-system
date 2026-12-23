import { Button, Container } from '#src/react'
import type { SpotlightProps } from '#src/react/Spotlight'
import { Spotlight } from '#src/react/Spotlight'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { HEADER_IMAGES, RawHTML, mappingInput, renderImage } from '../helpers'
import { disableArgTypes } from '../utils'

type SpotlightArgs = {
  layout: SpotlightProps['layout']
  imagePosition?: 'left' | 'right'
  heading: string
  text: string
  buttonText: string
  image?: string
  attribution?: string
}

const IMAGES = {
  ...HEADER_IMAGES,
  bunnies:
    'https://media.api.sf.gov/original_images/Sofie__Her_Friend_A416659_EL_07_DHtxrJw.jpg',
  kitty: 'https://media.api.sf.gov/original_images/Louie_A321423_DO_03X.jpg'
}

const meta: Meta<SpotlightArgs> = {
  args: {
    layout: 'horizontal',
    imagePosition: 'left',
    heading: 'This Spotlight title must not exceed 65 characters allowed total',
    text: 'The description of this Spotlight component must not exceed 125 characters in total length, ensuring clarity and conciseness.',
    buttonText: 'Button text',
    image: 'DPH',
    attribution: '"Title of the image" by <a href="#">Artist Name</a>'
  },
  argTypes: {
    layout: {
      name: 'Layout',
      control: 'inline-radio',
      options: ['horizontal', 'vertical', 'background']
    },
    heading: {
      name: 'Heading'
    },
    text: {
      name: 'Text content'
    },
    buttonText: {
      name: 'Button text'
    },
    image: {
      name: 'Image',
      type: 'string',
      ...mappingInput(IMAGES)
    },
    imagePosition: {
      name: 'Image position',
      control: 'inline-radio',
      options: ['left', 'right'],
      if: {
        arg: 'image',
        truthy: true
      }
    },
    attribution: {
      name: 'Image attribution',
      if: {
        arg: 'image',
        truthy: true
      }
    }
  },
  decorators: [
    (Story) => (
      <Container>
        <Story />
      </Container>
    )
  ],
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/2sMxDPHy2gTjuCWAZhF3VQ/Components?node-id=21350-18949&t=LMd4lY2daXmnZdtS-0'
    }
  },
  render({
    layout,
    heading,
    image,
    attribution,
    text,
    buttonText,
    imagePosition
  }) {
    return (
      <Spotlight layout={layout} imagePosition={imagePosition}>
        <Spotlight.Image attribution={<RawHTML>{attribution}</RawHTML>}>
          {renderImage(image)}
        </Spotlight.Image>
        <Spotlight.Content>
          <Spotlight.Heading>{heading}</Spotlight.Heading>
          <RawHTML>{text}</RawHTML>
          <Button as="a" href="#">
            {buttonText}
          </Button>
        </Spotlight.Content>
      </Spotlight>
    )
  }
}

export default meta

type SpotlightStory = StoryObj<typeof meta>

export const Default: SpotlightStory = {}

export const Horizontal: SpotlightStory = {
  args: {
    layout: 'horizontal',
    imagePosition: 'left'
  },
  argTypes: disableArgTypes('layout'),
  parameters: {
    design: {
      url: 'https://www.figma.com/design/2sMxDPHy2gTjuCWAZhF3VQ/Components?node-id=21350-18970&t=LMd4lY2daXmnZdtS-0'
    }
  }
}

export const ImagePosition: SpotlightStory = {
  argTypes: disableArgTypes('imagePosition', 'heading'),
  parameters: {
    design: {
      url: 'https://www.figma.com/design/2sMxDPHy2gTjuCWAZhF3VQ/Components?node-id=21350-18970&t=LMd4lY2daXmnZdtS-0'
    }
  },
  render({ layout, image, attribution, text, buttonText }) {
    return (
      <div className="space-y-20">
        <Spotlight layout={layout} imagePosition="left">
          <Spotlight.Image attribution={<RawHTML>{attribution}</RawHTML>}>
            {renderImage(image)}
          </Spotlight.Image>
          <Spotlight.Content>
            <Spotlight.Heading>Image position left</Spotlight.Heading>
            <RawHTML>{text}</RawHTML>
            <Button as="a" href="#">
              {buttonText}
            </Button>
          </Spotlight.Content>
        </Spotlight>
        <Spotlight layout={layout} imagePosition="right">
          <Spotlight.Image attribution={<RawHTML>{attribution}</RawHTML>}>
            {renderImage(image)}
          </Spotlight.Image>
          <Spotlight.Content>
            <Spotlight.Heading>Image position right</Spotlight.Heading>
            <RawHTML>{text}</RawHTML>
            <Button as="a" href="#">
              {buttonText}
            </Button>
          </Spotlight.Content>
        </Spotlight>
      </div>
    )
  }
}

export const Vertical: SpotlightStory = {
  args: {
    layout: 'vertical'
  },
  argTypes: disableArgTypes('layout'),
  parameters: {
    design: {
      url: 'https://www.figma.com/design/2sMxDPHy2gTjuCWAZhF3VQ/Components?node-id=21350-18984&t=LMd4lY2daXmnZdtS-0'
    }
  }
}

export const VerticalImagePosition: SpotlightStory = {
  ...Vertical,
  args: {
    heading: 'This is rendered before the image',
    text: 'But it always shows up below the image with <code>layout="vertical"</code>'
  },
  argTypes: {
    ...Vertical.argTypes,
    ...disableArgTypes('imagePosition')
  }
}

export const Background: SpotlightStory = {
  args: {
    layout: 'background',
    imagePosition: 'left',
    image: 'bunnies',
    heading: 'Volunteer with SFACC',
    text: 'Make a difference for animals in need. Find a volunteer role that fits your schedule, from animal care to transport and outreach. We welcome corporate groups, too!',
    buttonText: 'Apply to volunteer'
  },
  argTypes: disableArgTypes('layout'),
  parameters: {
    design: {
      url: 'https://www.figma.com/design/2sMxDPHy2gTjuCWAZhF3VQ/Components?node-id=23495-101769&t=LMd4lY2daXmnZdtS-0'
    }
  }
}

export const VerticalNoImage: SpotlightStory = {
  args: {
    layout: 'vertical',
    image: undefined
  },
  argTypes: disableArgTypes('image', 'attribution', 'layout'),
  parameters: {
    design: {
      url: 'https://www.figma.com/design/2sMxDPHy2gTjuCWAZhF3VQ/Components?node-id=21350-19009&t=LMd4lY2daXmnZdtS-0'
    }
  }
}
