import { Container, HeadingXl, PageHeader } from '#src/react'
import { Stack } from '#src/react/Stack'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactNode } from 'react'
import { ALL_MODES, MockSiteHeader } from '../helpers'

type StackArgs = {
  children?: ReactNode
}

const meta: Meta<StackArgs> = {
  title: 'React/Stack',
  argTypes: {
    children: {
      name: 'HTML content',
      table: {
        disable: true
      }
    }
  },
  parameters: {
    chromatic: {
      modes: {
        mobile: ALL_MODES.mobile,
        tablet: ALL_MODES.tablet,
        desktop: ALL_MODES.desktop
      }
    }
  },
  render() {
    return (
      <Stack>
        <Container className="mt-20 md:mt-28">
          <PageHeader title="Page title" label="Label" />
        </Container>
        <Container className="bg-primary100 rounded min-h-40 p-20 md:p-28">
          Imagine a spotlight here
        </Container>
        <Container>
          <HeadingXl as="h2">First section</HeadingXl>
          <p>And this is some content</p>
        </Container>
        <Container>
          <HeadingXl as="h2">Second section</HeadingXl>
          <p>And this is some content</p>
        </Container>
      </Stack>
    )
  }
}

export default meta

type StackStory = StoryObj<typeof meta>

export const Default: StackStory = {
  args: {}
}

export const WithSiteHeader: StackStory = {
  decorators: [
    (Story) => (
      <>
        <MockSiteHeader />
        <Story />
      </>
    )
  ]
}

export const WithMarginsAndPadding: StackStory = {
  render() {
    return (
      <Stack className="*:my-0">
        <Container as="p" className="my-16">
          Each of these children sets its own margins. The <code>*:my-0</code>{' '}
          utility resets them.
        </Container>
        <Container className="my-20 bg-primary100 rounded p-20 md:p-28">
          This component sets its own margins
        </Container>
        <Container className="my-40">
          <HeadingXl as="h2">First section</HeadingXl>
          <p>And this is some content</p>
        </Container>
        <Container className="my-60">
          <HeadingXl as="h2">Second section</HeadingXl>
          <p>And this is some content</p>
        </Container>
      </Stack>
    )
  }
}
