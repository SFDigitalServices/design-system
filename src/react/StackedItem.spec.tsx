import { render, screen } from '@testing-library/react'
import { StackedItem } from './StackedItem'
import { IconWarning } from './icons'

describe('<StackedItem />', () => {
  it('has the right displayName', () => {
    expect(StackedItem).toHaveDisplayName('StackedItem')
  })

  it('renders an icon when provided', () => {
    render(<StackedItem icon={IconWarning}>Testing</StackedItem>)
    expect(screen.getByTestId('stacked-content-item-icon')).toBeInTheDocument()
  })

  it('renders a title when provided', () => {
    render(<StackedItem title="wohoo">Testing</StackedItem>)
    expect(screen.getByTestId('stacked-content-item')).toHaveTextContent(
      'wohoo'
    )
  })

  it('renders a title as an h3 when provided', () => {
    render(
      <StackedItem title="wohoo" headingAs="h3">
        Testing
      </StackedItem>
    )
    expect(
      screen.getByRole('heading', {
        level: 3
      })
    ).toHaveTextContent('wohoo')
  })
})
