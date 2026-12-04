import { render, screen } from '@testing-library/react'
import React from 'react'
import { Container } from './Container'

describe('Container', () => {
  it('has the right displayName', () => {
    expect(Container).toHaveDisplayName('Container')
  })

  it('renders an empty container', () => {
    render(<Container data-testid="container" />)

    const container = screen.getByTestId('container')
    expect(container).toBeEmptyDOMElement()
  })
})
