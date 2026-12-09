import {
  Container,
  Grid,
  ImageCard,
  ImageHeader,
  Link,
  PageHeader,
  QuickLink,
  QuickLinkSet
} from '#src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactNode } from 'react'
import {
  DEPARTMENT_LOGOS,
  HEADER_IMAGES,
  PlaceholderSiteHeader,
  PlaceholderSpotlight,
  mappingInput,
  renderImage
} from '../helpers'

type AgencyPageArgs = {
  title: string
  description?: string
  headerImage?: keyof typeof HEADER_IMAGES
  logoImage?: keyof typeof DEPARTMENT_LOGOS
  pageLabel?: string
  partOf?: ReactNode
  spotlight1?: boolean
  highlightCount: number
  quickLinkCount: number
}

const meta: Meta<AgencyPageArgs> = {
  title: 'Templates/Agency page',
  args: {
    title: 'Agency title',
    description:
      'Our mission is to fairly and accurately identify and assess all taxable property in San Francisco and record, secure and provide access to property, marriage and other records.',
    spotlight1: true,
    highlightCount: 3,
    quickLinkCount: 4
  },
  argTypes: {
    title: {
      name: 'Page title'
    },
    description: {
      name: 'Description'
    },
    headerImage: {
      name: 'Header image',
      ...mappingInput({ none: null, ...HEADER_IMAGES })
    },
    logoImage: {
      name: 'Agency logo',
      ...mappingInput({ none: null, ...DEPARTMENT_LOGOS })
    },
    partOf: {
      name: 'Part of',
      ...mappingInput({
        '': null,
        'Parent agency': (
          <div className="text-neutral700">
            Part of <Link href="#">Parent page name</Link>
          </div>
        )
      })
    },
    spotlight1: {
      name: 'Show spotlight 1'
    },
    highlightCount: {
      name: 'ImageCards',
      type: 'number',
      control: {
        min: 0,
        max: 6
      }
    },
    quickLinkCount: {
      name: 'Quick links',
      type: 'number',
      control: {
        min: 0,
        max: 4
      }
    }
  },
  render(args) {
    return (
      <>
        <PlaceholderSiteHeader />
        <div className={args.headerImage ? 'mt-0' : 'mt-[24px] md:mt-[32px]'}>
          <ImageHeader image={renderImage(args.headerImage)}>
            <PageHeader
              logo={renderImage(args.logoImage)}
              title={args.title}
              description={args.description}
              label={args.pageLabel}
            >
              {args.partOf}
            </PageHeader>
          </ImageHeader>
          {args.spotlight1 ? (
            <div className="pt-28">
              <PlaceholderSpotlight />
            </div>
          ) : null}
          <Container className="py-20 md:py-28">
            <Grid>
              {Array.from({ length: args.highlightCount }).map((_, i) => (
                <ImageCard
                  href="#"
                  image={renderImage(
                    'https://via.placeholder.com/1600x900/eff0f0/000000'
                  )}
                  key={i}
                >
                  <ImageCard.HeadingLg>
                    ImageCard title reaches the 50 character max limit
                  </ImageCard.HeadingLg>
                  <ImageCard.Description>
                    The highlight component description must not exceed 120
                    characters and should be kept between 80 and 100 characters
                    now.
                  </ImageCard.Description>
                </ImageCard>
              ))}
            </Grid>
          </Container>
          <Container className="py-20 md:py-28 lg:py-60">
            <QuickLinkSet>
              {Array.from({ length: args.quickLinkCount }).map((_, i) => (
                <QuickLink
                  key={i}
                  href="#"
                  heading="Treasure Island development program"
                  description="Every 5 years, we create 3 strategic plans to help direct our policies. Join us in developing this year’s plans."
                />
              ))}
            </QuickLinkSet>
          </Container>
        </div>
      </>
    )
  }
}

export default meta

type AgencyPageStory = StoryObj<typeof meta>

export const AgencyPage: AgencyPageStory = {}
