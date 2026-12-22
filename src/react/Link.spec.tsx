import { render, screen } from '@testing-library/react'
import { Link } from './Link'

describe('Link', () => {
  it('has the right displayName', () => {
    expect(Link).toHaveDisplayName('Link')
  })

  it('renders a Link', () => {
    render(<Link href="/test">Hello</Link>)

    const link = screen.getByRole('link')
    expect(link).toHaveTextContent('Hello')
    expect(link).toHaveAttribute('href', '/test')
  })
})
