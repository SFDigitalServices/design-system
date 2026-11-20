import {
  IconArchive,
  IconBuilding,
  IconCash,
  IconEmail,
  IconTrafficCone,
  StackedContainer,
  StackedItem
} from '@/src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withContainer } from '../helpers'

const meta: Meta<typeof StackedContainer> = {
  title: 'React/Stacked/Container',
  component: StackedContainer,
  decorators: [withContainer()]
}

export default meta

type StackedContainerStory = StoryObj<typeof meta>

export const One: StackedContainerStory = {
  name: '1 item',
  render() {
    return (
      <StackedContainer>
        <StackedItem icon={IconBuilding} title="Building">
          <p>
            The quick brown fox jumps over the lazy dog. The quick brown fox
            jumps over the lazy dog. The quick brown fox jumps over the lazy
            dog.
          </p>
        </StackedItem>
      </StackedContainer>
    )
  }
}

export const Two: StackedContainerStory = {
  name: '2 items',
  render() {
    return (
      <StackedContainer>
        <StackedItem icon={IconCash} title="Money">
          <p>
            The quick brown fox jumps over the lazy dog. The quick brown fox
            jumps over the lazy dog.
          </p>
        </StackedItem>
        <StackedItem icon={IconEmail} title="Mail">
          <p>
            The quick brown fox jumps over the lazy dog. The quick brown fox
            jumps over the lazy dog.
          </p>
        </StackedItem>
      </StackedContainer>
    )
  }
}

export const Three: StackedContainerStory = {
  name: '3 items',
  render() {
    return (
      <StackedContainer>
        <StackedItem icon={IconCash} title="Money">
          <p>The quick brown fox jumps over the lazy dog.</p>
        </StackedItem>
        <StackedItem icon={IconEmail} title="Mail">
          <p>The quick brown fox jumps over the lazy dog.</p>
        </StackedItem>
        <StackedItem icon={IconTrafficCone} title="Look out!">
          <p>The quick brown fox jumps over the lazy dog.</p>
        </StackedItem>
      </StackedContainer>
    )
  }
}

export const Four: StackedContainerStory = {
  name: '4 items',
  render() {
    return (
      <StackedContainer>
        <StackedItem icon={IconCash} title="Money">
          <p>The quick brown fox jumps over the lazy dog.</p>
        </StackedItem>
        <StackedItem icon={IconEmail} title="Mail">
          <p>The quick brown fox jumps over the lazy dog.</p>
        </StackedItem>
        <StackedItem icon={IconTrafficCone} title="Look out!">
          <p>The quick brown fox jumps over the lazy dog.</p>
        </StackedItem>
        <StackedItem icon={IconArchive} title="This is the end">
          <p>The quick brown fox jumps over the lazy dog.</p>
        </StackedItem>
      </StackedContainer>
    )
  }
}
