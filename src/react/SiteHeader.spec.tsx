/* eslint-disable testing-library/render-result-naming-convention */
/* eslint-disable testing-library/no-node-access */
import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { mockMatchMedia } from '../../lib/mocks/matchMedia'
import { SiteHeader } from './SiteHeader'

/**
 * Constants for use with mockMatchMedia(), e.g.
 * ```ts
 * mockMatchMedia(LARGE) // useBreakpoint('lg') returns true
 * mockMatchMedia(SMALL) // useBreakpoint('lg') returns false
 * ```
 */
const LARGE = true
const SMALL = false

// jsdom doesn't reliably fire `toggle` when `open` changes, so do it ourselves
function toggle(details: HTMLDetailsElement, open: boolean) {
  // eslint-disable-next-line testing-library/no-unnecessary-act
  act(() => {
    details.open = open
    fireEvent(details, new Event('toggle'))
  })
}

afterEach(() => {
  mockMatchMedia(SMALL)
})

describe('SiteHeader', () => {
  it('has the right displayName', () => {
    expect(SiteHeader).toHaveDisplayName('SiteHeader')
    expect(SiteHeader.Menu).toHaveDisplayName('SiteHeader.Menu')
  })

  it('renders the city seal and lockup, linked to href', () => {
    render(<SiteHeader homepageUrl="/home" citySeal={<img alt="seal" />} />)
    expect(screen.getByAltText('seal')).toHaveClass('size-[42px]')
    expect(screen.getByTestId('site-header-city-seal')).toHaveAttribute(
      'href',
      '/home'
    )
  })

  it('renders a placeholder seal when citySeal is omitted', () => {
    render(<SiteHeader />)
    expect(
      screen.getByTestId('site-header-city-seal').firstElementChild
    ).toHaveClass('rounded-full')
  })

  it('passes other props to the header', () => {
    render(<SiteHeader className="custom" />)
    expect(screen.getByTestId('site-header')).toHaveClass('custom')
  })
})

describe('SiteHeader strings', () => {
  it('defaults to English', () => {
    render(
      <SiteHeader>
        <SiteHeader.SearchForm />
      </SiteHeader>
    )
    expect(screen.getByText('City and County of')).toBeInTheDocument()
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

  it('lets explicit props win over the strings', () => {
    render(
      <SiteHeader strings={{ searchButtonLabel: 'Buscar' }}>
        <SiteHeader.SearchButton aria-label="Custom" />
        <SiteHeader.SearchInput aria-label="Custom input" />
      </SiteHeader>
    )
    const button = screen.getByRole('button', { name: 'Custom' })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass('order-2')
    const input = screen.getByRole('textbox', { name: 'Custom input' })
    expect(input).toBeInTheDocument()
    expect(input).toHaveClass('order-1')
  })
})

describe('SiteHeader.LanguageMenu', () => {
  it('uses the strings by default', () => {
    render(
      <SiteHeader
        strings={{ languageMenuLabel: 'Idioma', selectedLanguage: 'Español' }}
      >
        <SiteHeader.LanguageMenu lang="es">
          <SiteHeader.MenuLink href="#">English</SiteHeader.MenuLink>
        </SiteHeader.LanguageMenu>
      </SiteHeader>
    )
    expect(screen.getByLabelText('Idioma')).toBeInTheDocument()
    expect(
      screen.getByText('Español', { selector: 'summary' })
    ).toHaveAttribute('lang', 'es')
  })

  it('has English defaults', () => {
    render(
      <SiteHeader>
        <SiteHeader.LanguageMenu>
          <SiteHeader.MenuLink href="#">Español</SiteHeader.MenuLink>
        </SiteHeader.LanguageMenu>
      </SiteHeader>
    )
    expect(screen.getByLabelText('Language')).toBeInTheDocument()
    expect(screen.getByText('English')).toBeInTheDocument()
  })

  it('prefers props to the strings', () => {
    render(
      <SiteHeader>
        <SiteHeader.LanguageMenu
          aria-label="Pick a language"
          selectedLanguage="Filipino"
        >
          <SiteHeader.MenuLink href="#">English</SiteHeader.MenuLink>
        </SiteHeader.LanguageMenu>
      </SiteHeader>
    )
    expect(screen.getByLabelText('Pick a language')).toBeInTheDocument()
    expect(screen.getByText('Filipino')).toBeInTheDocument()
  })
})

describe('SiteHeader.Menu', () => {
  function renderMenus(focus = false) {
    render(
      <div>
        <button>outside</button>
        <SiteHeader.Menu data-testid="menu" focus={focus}>
          <SiteHeader.MenuButton>
            {({ open }) => `Menu ${open ? 'open' : 'closed'}`}
          </SiteHeader.MenuButton>
          <SiteHeader.MenuPanel>
            <SiteHeader.MenuLink href="#">link</SiteHeader.MenuLink>
          </SiteHeader.MenuPanel>
        </SiteHeader.Menu>
      </div>
    )
    return screen.getByTestId('menu') as HTMLDetailsElement
  }

  it('tracks its open state and calls onToggle', () => {
    const onToggle = jest.fn()
    render(
      <SiteHeader.Menu data-testid="menu" onToggle={onToggle}>
        <SiteHeader.MenuButton>
          {({ open }) => (open ? 'open' : 'closed')}
        </SiteHeader.MenuButton>
      </SiteHeader.Menu>
    )
    expect(screen.getByText('closed')).toBeInTheDocument()
    toggle(screen.getByTestId('menu') as HTMLDetailsElement, true)
    expect(screen.getByText('open')).toBeInTheDocument()
    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('works without an onToggle handler', () => {
    const menu = renderMenus()
    toggle(menu, true)
    expect(screen.getByText('Menu open')).toBeInTheDocument()
  })

  it('forwards its ref to the <details> element', () => {
    const ref = createRef<HTMLDetailsElement>()
    render(
      <SiteHeader.Menu ref={ref} data-testid="menu">
        <SiteHeader.MenuButton>button</SiteHeader.MenuButton>
      </SiteHeader.Menu>
    )
    expect(ref.current).toBe(screen.getByTestId('menu'))
  })

  it('can be opened and closed through its ref', () => {
    const ref = createRef<HTMLDetailsElement>()
    render(
      <SiteHeader.Menu ref={ref}>
        <SiteHeader.MenuButton>
          {({ open }) => (open ? 'open' : 'closed')}
        </SiteHeader.MenuButton>
      </SiteHeader.Menu>
    )
    toggle(ref.current!, true)
    expect(screen.getByText('open')).toBeInTheDocument()
    toggle(ref.current!, false)
    expect(screen.getByText('closed')).toBeInTheDocument()
  })

  it('uses `open` as its initial state', () => {
    render(
      <SiteHeader.Menu open data-testid="menu">
        <SiteHeader.MenuButton>
          {({ open }) => (open ? 'open' : 'closed')}
        </SiteHeader.MenuButton>
      </SiteHeader.Menu>
    )
    expect(screen.getByTestId('menu')).toHaveAttribute('open')
    expect(screen.getByText('open')).toBeInTheDocument()
  })

  it('still closes on an outside click after rendering open', () => {
    render(
      <>
        <button>outside</button>
        <SiteHeader.Menu open data-testid="menu">
          <SiteHeader.MenuButton>button</SiteHeader.MenuButton>
        </SiteHeader.Menu>
      </>
    )
    fireEvent.click(screen.getByText('outside'))
    expect(screen.getByTestId('menu')).not.toHaveAttribute('open')
  })

  it('renders non-function MenuButton children', () => {
    render(<SiteHeader.MenuButton>plain</SiteHeader.MenuButton>)
    expect(screen.getByText('plain')).toBeInTheDocument()
  })

  it('closes on an outside click, but not an inside one', () => {
    const menu = renderMenus()
    toggle(menu, true)
    fireEvent.click(screen.getByText('link'))
    expect(menu.open).toBe(true)
    fireEvent.click(screen.getByText('outside'))
    expect(menu.open).toBe(false)
  })

  it('closes when focus moves outside', () => {
    const menu = renderMenus()
    toggle(menu, true)
    fireEvent.focusIn(screen.getByText('outside'))
    expect(menu.open).toBe(false)
  })

  it('closes on Escape and returns focus to the summary', () => {
    const menu = renderMenus()
    toggle(menu, true)
    screen.getByText('link').focus()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(menu.open).toBe(false)
    expect(screen.getByText(/^Menu/, { selector: 'summary' })).toHaveFocus()
  })

  it('closes on Escape without stealing focus from elsewhere', () => {
    const menu = renderMenus()
    toggle(menu, true)
    screen.getByText('outside').focus()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(menu.open).toBe(false)
    expect(screen.getByText('outside')).toHaveFocus()
  })

  it('ignores other keys', () => {
    const menu = renderMenus()
    toggle(menu, true)
    fireEvent.keyDown(document, { key: 'a' })
    expect(menu.open).toBe(true)
  })

  it('moves focus into the panel when `focus` is set', () => {
    toggle(renderMenus(true), true)
    expect(screen.getByText('link')).toHaveFocus()
  })

  it('tolerates `focus` when the panel has nothing focusable', () => {
    render(
      <SiteHeader.Menu data-testid="menu" focus>
        <SiteHeader.MenuButton>button</SiteHeader.MenuButton>
      </SiteHeader.Menu>
    )
    const menu = screen.getByTestId('menu') as HTMLDetailsElement
    expect(() => toggle(menu, true)).not.toThrow()
  })

  it('closes on Escape even without a summary to refocus', () => {
    render(
      <SiteHeader.Menu data-testid="menu">
        <button>inside</button>
      </SiteHeader.Menu>
    )
    const menu = screen.getByTestId('menu') as HTMLDetailsElement
    toggle(menu, true)
    screen.getByText('inside').focus()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(menu.open).toBe(false)
  })

  it('removes its document listeners when closed', () => {
    const remove = jest.spyOn(document, 'removeEventListener')
    const menu = renderMenus()
    toggle(menu, true)
    toggle(menu, false)
    expect(remove).toHaveBeenCalledWith('click', expect.any(Function), true)
    expect(remove).toHaveBeenCalledWith('focusin', expect.any(Function))
    expect(remove).toHaveBeenCalledWith('keydown', expect.any(Function))
    remove.mockRestore()
  })
})

describe('SiteHeader.MenuPanel', () => {
  it('aligns to the start by default and to the end on request', () => {
    render(
      <>
        <SiteHeader.MenuPanel data-testid="start" />
        <SiteHeader.MenuPanel data-testid="end" align="end" />
      </>
    )
    expect(screen.getByTestId('start')).toHaveClass('lg:left-0')
    expect(screen.getByTestId('end')).toHaveClass('lg:right-0')
  })
})

describe('SiteHeader.SearchMenu', () => {
  it('renders the form directly on large viewports', () => {
    mockMatchMedia(LARGE)
    render(<SiteHeader.SearchMenu />)
    expect(screen.getByRole('textbox', { name: 'Search' })).toBeInTheDocument()
    expect(screen.queryByRole('group')).not.toBeInTheDocument()
  })

  it('renders custom children instead of the default form', () => {
    mockMatchMedia(LARGE)
    render(
      <SiteHeader.SearchMenu>
        <form aria-label="custom" />
      </SiteHeader.SearchMenu>
    )
    expect(screen.getByRole('form', { name: 'custom' })).toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('renders a toggle menu on small viewports', () => {
    render(
      <SiteHeader strings={{ searchMenuLabel: 'Buscar menú' }}>
        <SiteHeader.SearchMenu />
      </SiteHeader>
    )
    const summary = screen.getByLabelText('Buscar menú')
    expect(summary.tagName).toBe('SUMMARY')
    toggle(summary.closest('details')!, true)
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveFocus()
  })

  it('has an English default label', () => {
    render(<SiteHeader.SearchMenu />)
    expect(screen.getByLabelText('Search menu')).toBeInTheDocument()
  })
})

describe('SiteHeader.SearchForm', () => {
  it('renders a GET form and passes props through', () => {
    const onSubmit = jest.fn((e) => e.preventDefault())
    render(
      <SiteHeader.SearchForm
        aria-label="site search"
        action="/search"
        onSubmit={onSubmit}
      />
    )
    const form = screen.getByRole('form', { name: 'site search' })
    expect(form).toHaveAttribute('method', 'get')
    expect(form).toHaveAttribute('action', '/search')
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))
    expect(onSubmit).toHaveBeenCalled()
  })

  it('renders an input of type text', () => {
    render(<SiteHeader.SearchInput />)
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text')
  })
})

describe('SiteHeader.MainLinksMenu', () => {
  const links = <SiteHeader.MainLink href="/jobs">Jobs</SiteHeader.MainLink>

  it('renders children inline on large viewports', () => {
    mockMatchMedia(LARGE)
    render(<SiteHeader.MainLinksMenu>{links}</SiteHeader.MainLinksMenu>)
    expect(screen.getByRole('link', { name: 'Jobs' })).toBeInTheDocument()
    expect(screen.queryByText('Menu')).not.toBeInTheDocument()
  })

  it('renders a hamburger menu on small viewports', () => {
    render(
      <SiteHeader>
        <SiteHeader.MainLinksMenu>{links}</SiteHeader.MainLinksMenu>
      </SiteHeader>
    )
    const summary = screen.getByLabelText('Menu')
    expect(summary.tagName).toBe('SUMMARY')
    expect(screen.getByText('Menu', { selector: 'div' })).not.toHaveAttribute(
      'hidden'
    )
    expect(summary.querySelector('svg')).not.toHaveClass('h-[39px]')

    toggle(summary.closest('details')!, true)
    expect(screen.getByText('Menu', { selector: 'div' })).toHaveAttribute(
      'hidden'
    )
    expect(summary.querySelector('svg')).toHaveClass('h-[39px]')
  })

  it('prefers the heading prop to the string', () => {
    render(
      <SiteHeader strings={{ linksMenuText: 'Menú' }}>
        <SiteHeader.MainLinksMenu heading="Navigation">
          {links}
        </SiteHeader.MainLinksMenu>
      </SiteHeader>
    )
    expect(screen.getByLabelText('Navigation')).toBeInTheDocument()
  })

  it('uses the linksMenuText string', () => {
    render(
      <SiteHeader strings={{ linksMenuText: 'Menú' }}>
        <SiteHeader.MainLinksMenu>{links}</SiteHeader.MainLinksMenu>
      </SiteHeader>
    )
    expect(screen.getByLabelText('Menú')).toBeInTheDocument()
  })
})

describe('SiteHeader.MainLink', () => {
  it('uses menu-button styles on large viewports', () => {
    mockMatchMedia(LARGE)
    render(<SiteHeader.MainLink href="#">Jobs</SiteHeader.MainLink>)
    expect(screen.getByRole('link')).toHaveClass('px-12', 'py-8')
  })

  it('uses heading styles on small viewports', () => {
    render(<SiteHeader.MainLink href="#">Jobs</SiteHeader.MainLink>)
    expect(screen.getByRole('link')).toHaveClass('px-20', 'py-16')
  })
})

describe('SiteHeader.LinksMenu', () => {
  it('renders a popover menu on large viewports', () => {
    mockMatchMedia(LARGE)
    render(
      <SiteHeader.LinksMenu heading="Services">
        <SiteHeader.MenuLink href="#">Permits</SiteHeader.MenuLink>
      </SiteHeader.LinksMenu>
    )
    expect(screen.getByText('Services', { selector: 'summary' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Permits' })).toBeInTheDocument()
  })

  it('swaps the toggle icon when opened', () => {
    mockMatchMedia(LARGE)
    render(
      <SiteHeader.LinksMenu heading="Services">
        <SiteHeader.MenuLink href="#">Permits</SiteHeader.MenuLink>
      </SiteHeader.LinksMenu>
    )
    const summary = screen.getByText('Services', { selector: 'summary' })
    const closedIcon = summary.querySelector('svg')!.innerHTML
    toggle(summary.closest('details')!, true)
    expect(summary.querySelector('svg')!.innerHTML).not.toBe(closedIcon)
  })

  it('renders an accordion on small viewports', () => {
    render(
      <SiteHeader.LinksMenu heading="Services" name="main">
        <SiteHeader.MenuLink href="#">Permits</SiteHeader.MenuLink>
      </SiteHeader.LinksMenu>
    )
    const group = screen.getByRole('group', { name: 'Services' })
    expect(group).toHaveAttribute('name', 'main')
    expect(group.querySelector('summary')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Permits' })).toBeInTheDocument()
  })
})

describe('SiteHeader helpers', () => {
  it('renders the divider, heading, button link and search field', () => {
    render(
      <>
        <SiteHeader.MenuDivider data-testid="divider" />
        <SiteHeader.MenuHeading>Visit us</SiteHeader.MenuHeading>
        <SiteHeader.ButtonLink href="#">See all</SiteHeader.ButtonLink>
        <SiteHeader.SearchField data-testid="field" />
      </>
    )
    expect(screen.getByTestId('divider')).toBeInTheDocument()
    expect(screen.getByText('Visit us')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See all' })).toBeInTheDocument()
    expect(screen.getByTestId('field')).toBeInTheDocument()
  })
})
