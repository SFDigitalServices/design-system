import { render, screen } from '@testing-library/react'
import { SiteHeader } from './SiteHeader'

describe('SiteHeader strings', () => {
  it('defaults to English', () => {
    render(
      <SiteHeader>
        <SiteHeader.SearchForm />
      </SiteHeader>
    )
    expect(screen.getByText('City & County of')).toBeInTheDocument()
    expect(screen.getByText('San Francisco')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument()
  })

  it('overrides some strings and falls back for the rest', () => {
    render(
      <SiteHeader strings={{ searchButtonLabel: 'Buscar' }}>
        <SiteHeader.SearchForm />
      </SiteHeader>
    )
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Search' })).toBeInTheDocument()
  })

  it('lets an explicit aria-label win over the string', () => {
    render(
      <SiteHeader strings={{ searchButtonLabel: 'Buscar' }}>
        <SiteHeader.SearchButton aria-label="Custom" />
      </SiteHeader>
    )
    expect(screen.getByRole('button', { name: 'Custom' })).toBeInTheDocument()
  })
})
