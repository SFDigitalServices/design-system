import { Grid, ImageCard } from '#src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  HEADER_IMAGES,
  disableArgs,
  getSliceOf,
  mappingInput,
  renderImage,
  withContainer
} from '../helpers'

type ImageCardArgs = {
  image: keyof typeof HEADER_IMAGES
  heading: string
  description: string
}

const meta: Meta<ImageCardArgs> = {
  title: 'React/ImageCard',
  args: {
    image: 'SodaTax',
    heading: 'ImageCard title reaches the 50 character max limit',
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
      <ImageCard href="#" image={renderImage(image)}>
        <ImageCard.HeadingLg>{heading}</ImageCard.HeadingLg>
        <ImageCard.Description>{description}</ImageCard.Description>
      </ImageCard>
    )
  },
  decorators: [withContainer()]
}

export default meta

type ImageCardStory = StoryObj<typeof meta>

export const Default: ImageCardStory = {}

const HIGHLIGHTS: Array<ImageCardArgs> = [
  {
    image: 'ASR',
    heading: 'ImageCard title reaches the 50 character max limit',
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

export const ImageCards: StoryObj<{ count: number }> = {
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
    return (
      <Grid>
        {getSliceOf(HIGHLIGHTS, count).map(
          ({ image, heading, description }, i) => (
            <ImageCard
              href="#"
              image={renderImage(HEADER_IMAGES[image])}
              key={i}
            >
              <ImageCard.HeadingLg>{heading}</ImageCard.HeadingLg>
              <ImageCard.Description>{description}</ImageCard.Description>
            </ImageCard>
          )
        )}
      </Grid>
    )
  }
}

export const TwoUp: ImageCardStory = {
  argTypes: disableArgs('image', 'heading', 'description'),
  render({ image, heading, description }) {
    return (
      <Grid>
        {Array.from({ length: 2 }).map((_, i) => (
          <ImageCard
            href="#"
            className="lg:col-span-6"
            image={renderImage(image)}
            key={i}
          >
            <ImageCard.HeadingLg>{heading}</ImageCard.HeadingLg>
            <ImageCard.Description>{description}</ImageCard.Description>
          </ImageCard>
        ))}
      </Grid>
    )
  }
}

const SF_ENV_POPULAR_ITEMS: Array<{
  title: string
  image: string
}> = [
  {
    title: 'Clothes (usable)',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/2020-10/yellow_jacket.jpg?itok=mlvSX1-h'
  },
  {
    title: 'Syringes, needles',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/2017-06/hazardous_syringe.jpg?itok=Ct5TKctG'
  },
  {
    title: 'Household batteries',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/2017-06/hazardous_battery.jpg?itok=KqQpC0LN'
  },
  {
    title: 'Battery embedded products',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/images/2025-12/tootheburhsh%20%281%29.png?itok=vrCUIuVA'
  },
  {
    title: 'Light bulbs (LED)',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/2022-08/SpecialHandling_LEDbulb_0.jpg?itok=S81Mje8S'
  },
  {
    title: 'Plastic bags, plastic wrap',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/2017-10/recycle_bag_of_bags_2b_0.jpg?itok=W1CX6KXQ'
  },
  {
    title: 'Styofoam blocks (polystyrene foam)',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/2017-06/landfill_styrofoam.jpg?itok=AMWLbAnt'
  },
  {
    title: 'Eyeglasses',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/2022-11/special_handling_eyeglasses_web.jpg?itok=R27RYYvH'
  },
  {
    title: 'Empty one-pound disposable propane or butane gas cylinder',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/2023-08/special-handling-propane-gas-1lb.jpg?itok=6PevOYwd'
  }
]

const SF_ENV_RESOURCES: Array<{
  title: string
  image: string
}> = [
  {
    title: "This is where San Francisco's recyclables go",
    image:
      'https://www.sfenvironment.org/files/styles/square/public/images/2024-11/Baled-Commodities-SFRecycles.jpeg?itok=jVa8exak'
  },
  {
    title: 'Customize your own sign with Signmaker!',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/images/2024-11/Screenshot%202024-11-21%20at%208.45.38%E2%80%AFAM.png?itok=jdJhDAMU'
  },
  {
    title: 'Get high-quality compost for free',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/images/2024-04/compost-page-Picture1.jpg?itok=c_kZff6E'
  },
  {
    title: 'All about Zero Waste',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/images/2023-08/zwblue-03.jpg?itok=knviddfM'
  },
  {
    title: 'Recycling, compost, and landfill signs',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/images/2024-11/Screenshot%202024-11-21%20at%208.43.07%E2%80%AFAM.png?itok=UsMOoOm_'
  },
  {
    title: 'How to safely get rid of unwanted medicine',
    image:
      'https://www.sfenvironment.org/files/styles/square/public/images/2023-11/inmar_kiosk_-_lucky_pharmacy_5.jpg?itok=Uw8sYsJl'
  }
]

export const Small: StoryObj<{
  count: number
}> = {
  args: {
    count: 9
  },
  argTypes: {
    count: {
      name: 'Count',
      control: {
        min: 1
      }
    },
    ...disableArgs('heading', 'description', 'image')
  },
  render({ count }) {
    return (
      <Grid>
        {getSliceOf(SF_ENV_POPULAR_ITEMS, count).map(({ title, image }, i) => (
          <ImageCard href="#" image={renderImage(image)} key={i} size="small">
            <ImageCard.HeadingSm>{title}</ImageCard.HeadingSm>
          </ImageCard>
        ))}
      </Grid>
    )
  }
}

export const SmallFullBleed: StoryObj<{
  count: number
}> = {
  args: {
    count: 6
  },
  argTypes: Small.argTypes,
  render({ count }) {
    return (
      <Grid>
        {getSliceOf(SF_ENV_RESOURCES, count).map(({ title, image }, i) => (
          <ImageCard href="#" image={renderImage(image)} key={i} size="small">
            <ImageCard.HeadingSm>{title}</ImageCard.HeadingSm>
          </ImageCard>
        ))}
      </Grid>
    )
  }
}
