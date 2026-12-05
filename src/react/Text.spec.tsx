import { render, screen } from '@testing-library/react'
import React from 'react'
import {
  BodyText,
  DisplayLg,
  DisplayXXXl,
  HeadingLg,
  HeadingLgListItem,
  HeadingMd,
  HeadingSm,
  HeadingXXl,
  HeadingXl,
  HeadingXlSans,
  HeadingXs,
  LabelMd,
  LabelSm,
  LabelXs,
  Monospace,
  SmallText,
  Text
} from './Text'

describe('Text', () => {
  it('renders a span with no class by default', () => {
    render(<Text>Hi!</Text>)
    const text = screen.getByText('Hi!')
    expect(text).toBeInTheDocument()
    expect(text).toHaveAttribute('class', '')
  })

  describe('variants', () => {
    it.each([
      { name: 'BodyText', Component: BodyText, className: 'text-body' },
      { name: 'SmallText', Component: SmallText, className: 'text-small' },
      { name: 'HeadingXs', Component: HeadingXs, className: 'text-heading-xs' },
      { name: 'HeadingSm', Component: HeadingSm, className: 'text-heading-sm' },
      { name: 'HeadingMd', Component: HeadingMd, className: 'text-heading-md' },
      { name: 'HeadingLg', Component: HeadingLg, className: 'text-heading-lg' },
      {
        name: 'HeadingLgListItem',
        Component: HeadingLgListItem,
        className: 'text-heading-lg-li'
      },
      { name: 'HeadingXl', Component: HeadingXl, className: 'text-heading-xl' },
      {
        name: 'HeadingXXl',
        Component: HeadingXXl,
        className: 'text-heading-xxl'
      },
      { name: 'DisplayLg', Component: DisplayLg, className: 'text-display-lg' },
      {
        name: 'DisplayXXXl',
        Component: DisplayXXXl,
        className: 'text-display-xxxl'
      },
      { name: 'Monospace', Component: Monospace, className: 'font-monospace' },
      {
        name: 'HeadingXlSans',
        Component: HeadingXlSans,
        className: ['text-heading-xl', 'font-sans']
      },
      { name: 'LabelMd', Component: LabelMd, className: 'text-label-md' },
      { name: 'LabelSm', Component: LabelSm, className: 'text-label-sm' },
      { name: 'LabelXs', Component: LabelXs, className: 'text-label-xs' }
    ])('$name renders class="$className', ({ Component, name, className }) => {
      expect(Component).toHaveDisplayName(name)
      render(<Component>Hi!</Component>)
      expect(screen.getByText('Hi!')).toHaveClass(
        ...(Array.isArray(className) ? className : [className])
      )
    })
  })
})
