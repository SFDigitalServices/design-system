import type { SiteHeaderStrings } from '#src/react'
import { ImageHeader, PageHeader, SiteHeader } from '#src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor, within } from 'storybook/test'
import citySeal from '../../.storybook/assets/city-seal-white-2x.png'
import { ALL_MODES, HEADER_IMAGES, renderImage } from '../helpers'
import { disableArgTypes } from '../utils'

const STRINGS_BY_LANG = {
  en: {},
  es: {
    searchButtonLabel: 'Buscar',
    languageMenuLabel: 'Idioma',
    linksMenuText: 'Menú',
    searchMenuLabel: 'Menú de búsqueda',
    searchInputLabel: 'Buscar',
    searchInputPlaceholder: 'Buscar',
    selectedLanguage: 'Español'
  },
  fil: {
    selectedLanguage: 'Filipino',
    searchInputPlaceholder: 'Maghanap'
  },
  'vi-vn': {
    selectedLanguage: 'Việt Tiếng',
    linksMenuText: 'Thực đơn',
    searchInputLabel: 'Tìm kiếm',
    searchInputPlaceholder: 'Tìm kiếm'
  },
  'zh-hant': {
    selectedLanguage: '繁體中文',
    searchInputLabel: '搜尋',
    searchInputPlaceholder: '搜尋'
  }
} satisfies Record<string, Partial<SiteHeaderStrings>>

type SiteHeaderArgs = {
  languages?: boolean
  lang?: keyof typeof STRINGS_BY_LANG
  search?: boolean
  links?: boolean
  citySeal?: boolean
}

const CITY_SEAL = (
  <img src={citySeal} alt="Seal of the City &amp; County of San Francisco" />
)

const meta: Meta<SiteHeaderArgs> = {
  title: 'React/SiteHeader',
  args: {
    citySeal: true,
    languages: true,
    lang: 'en',
    search: true,
    links: true
  },
  argTypes: {
    citySeal: {
      name: 'City seal',
      description: 'Turn this off to see the circle placeholder'
    },
    languages: {
      name: 'Show language menu',
      control: 'boolean'
    },
    lang: {
      name: 'Language',
      if: {
        arg: 'languages'
      },
      control: 'select',
      options: Object.keys(STRINGS_BY_LANG)
    },
    search: {
      name: 'Search',
      control: 'boolean'
    },
    links: {
      name: 'Links',
      control: 'boolean'
    }
  },
  parameters: {
    chromatic: {
      modes: {
        mobile: ALL_MODES.mobile,
        tablet: ALL_MODES.tablet,
        desktop: ALL_MODES.desktop
      }
    },
    controls: {
      sort: 'alpha'
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/2sMxDPHy2gTjuCWAZhF3VQ/Components?node-id=21525-163318&m=dev'
    }
  },
  decorators: [
    (Story) => (
      <>
        <Story />
        <ImageHeader image={renderImage(HEADER_IMAGES.DPH)}>
          <PageHeader title="My cool page" description="Some cool stuff" />
        </ImageHeader>
      </>
    ),
    // prevent mobile viewports from double-scrolling
    (Story) => (
      <div className="min-h-[500px]">
        <Story />
      </div>
    )
  ],
  render({ citySeal, languages, lang, search, links }) {
    return (
      <SiteHeader
        homepageUrl="#"
        citySeal={citySeal ? CITY_SEAL : null}
        strings={STRINGS_BY_LANG[lang || 'en']}
      >
        {languages ? <Languages /> : null}
        {search ? <SearchMenu /> : null}
        {links ? <Links /> : null}
      </SiteHeader>
    )
  }
}

export default meta

type SiteHeaderStory = StoryObj<typeof meta>

export const Default: SiteHeaderStory = {}

const MOBILE_VIEWPORT = {
  viewport: {
    value: 'xs',
    isRotated: false
  }
}

export const LanguageMenu: SiteHeaderStory = {
  args: {
    languages: true
  },
  argTypes: disableArgTypes('languages'),
  async play({ canvas, canvasElement, userEvent }) {
    const menu = canvas.getByLabelText('Language')
    expect(menu).toBeInTheDocument()
    const summary = within(menu).getByText('English', { selector: 'summary' })
    await userEvent.click(summary)
    const root = within(canvasElement.ownerDocument.body)
    expect(root.getByRole('link', { name: 'Español' })).toBeVisible()
  }
}

export const LanguageMenuMobile: SiteHeaderStory = {
  ...LanguageMenu,
  globals: MOBILE_VIEWPORT
}

export const MenuDismissal: SiteHeaderStory = {
  render() {
    return (
      <SiteHeader homepageUrl="#">
        {['First', 'Second'].map((name) => (
          <SiteHeader.Menu key={name}>
            <SiteHeader.MenuButton>
              {({ open }) => `${name} ${open ? 'open' : 'closed'}`}
            </SiteHeader.MenuButton>
            <SiteHeader.MenuPanel>
              <SiteHeader.MenuLink href="#">{name} link</SiteHeader.MenuLink>
            </SiteHeader.MenuPanel>
          </SiteHeader.Menu>
        ))}
      </SiteHeader>
    )
  },
  async play({ canvas, canvasElement, step, userEvent }) {
    const first = canvas.getByText(/^First/, { selector: 'summary' })
    const second = canvas.getByText(/^Second/, { selector: 'summary' })
    const firstMenu = first.closest('details')!
    const secondMenu = second.closest('details')!

    const open = async (summary: HTMLElement, name: string) => {
      await userEvent.click(summary)
      await waitFor(() => expect(summary).toHaveTextContent(`${name} open`))
    }

    await step('Escape closes the menu and returns focus', async () => {
      await open(first, 'First')
      await userEvent.keyboard('{Escape}')
      expect(firstMenu).not.toHaveAttribute('open')
      expect(first).toHaveFocus()
    })

    await step('Clicking outside closes the menu', async () => {
      await open(first, 'First')
      await userEvent.click(canvasElement)
      expect(firstMenu).not.toHaveAttribute('open')
    })

    await step('Opening another menu closes the first', async () => {
      await open(first, 'First')
      await open(second, 'Second')
      await waitFor(() => expect(firstMenu).not.toHaveAttribute('open'))
      expect(secondMenu).toHaveAttribute('open')
    })

    await step('Keyboard-activating another menu closes it', async () => {
      // user-event doesn't turn Enter into a click on <summary>, so do what
      // the browser does natively: focus, then click
      first.focus()
      first.click()
      await waitFor(() => expect(first).toHaveTextContent('First open'))
      expect(secondMenu).not.toHaveAttribute('open')
      second.focus()
      second.click()
      await waitFor(() => expect(firstMenu).not.toHaveAttribute('open'))
      expect(secondMenu).toHaveAttribute('open')
    })
  }
}

export const MobileSearch: SiteHeaderStory = {
  args: {
    search: true
  },
  argTypes: disableArgTypes('search'),
  globals: MOBILE_VIEWPORT,
  async play({ canvas, canvasElement, step, userEvent }) {
    const menuButton = canvas.getByLabelText('Search menu', {
      selector: 'summary'
    })
    expect(menuButton).toBeVisible()
    await step('Open search menu', async () => {
      await userEvent.click(menuButton)
      const root = within(canvasElement.ownerDocument.body)
      const searchInput = await root.findByRole('textbox', {
        name: 'Enter search terms'
      })
      expect(searchInput).toBeVisible()
      await waitFor(() => expect(searchInput).toHaveFocus())
      const searchButton = await root.findByRole('button', { name: 'Search' })
      expect(searchButton).toBeVisible()
    })
  }
}

export const MobileLinksMenu: SiteHeaderStory = {
  args: {
    links: true
  },
  argTypes: disableArgTypes('links'),
  globals: MOBILE_VIEWPORT,
  async play({ canvas, canvasElement, step, userEvent }) {
    const menuButton = canvas.getByLabelText('Menu')
    expect(menuButton).toBeVisible()
    await userEvent.click(menuButton)

    const root = within(canvasElement.ownerDocument.body)

    await step('Services menu', async ({ step }) => {
      const servicesMenu = await root.findByRole('group', { name: /Services/ })
      const summary = within(servicesMenu).getByText('Services')
      expect(summary).toBeVisible()

      const getMarriedLink = within(servicesMenu).getByRole('link', {
        name: /Get married/
      })
      await step('Open menu, show link', async () => {
        await userEvent.click(summary)
        expect(servicesMenu).toHaveAttribute('open')
        expect(getMarriedLink).toBeVisible()
      })
      await step('Close menu, hide link', async () => {
        await userEvent.click(summary)
        expect(getMarriedLink).not.toBeVisible()
      })
    })

    await step('Jobs link', async () => {
      const jobsLink = await root.findByRole('link', { name: 'Jobs' })
      expect(jobsLink).toBeVisible()
    })
  }
}

function Languages() {
  return (
    <SiteHeader.LanguageMenu aria-label="Language">
      <SiteHeader.MenuLink href="#" lang="en" hrefLang="en">
        English
      </SiteHeader.MenuLink>
      <SiteHeader.MenuLink href="#" lang="es" hrefLang="es">
        Español
      </SiteHeader.MenuLink>
      <SiteHeader.MenuLink href="#" lang="zh-hant" hrefLang="zh-hant">
        繁體中文
      </SiteHeader.MenuLink>
      <SiteHeader.MenuLink href="#" lang="fil" hrefLang="fil">
        Filipino
      </SiteHeader.MenuLink>
      <SiteHeader.MenuLink href="#" lang="vi-vn" hrefLang="vi-vn">
        Tiếng Việt
      </SiteHeader.MenuLink>
    </SiteHeader.LanguageMenu>
  )
}

function SearchMenu() {
  return (
    <SiteHeader.SearchMenu>
      <SiteHeader.SearchForm
        onSubmit={(event) => {
          event.preventDefault()
          alert(
            `You searched for ${JSON.stringify(
              new FormData(event.currentTarget).get('q')
            )}`
          )
        }}
      />
    </SiteHeader.SearchMenu>
  )
}

function Links() {
  return (
    <SiteHeader.MainLinksMenu>
      <SiteHeader.LinksMenu heading="Services">
        {[
          'Get married in San Francisco',
          'Get a birth certificate',
          'Find affordable housing',
          'Get a permit',
          'Report a problem'
        ].map((link) => (
          <SiteHeader.MenuLink href="#" key={link}>
            {link}
          </SiteHeader.MenuLink>
        ))}
        <SiteHeader.MenuDivider />
        {[
          'Building',
          'Businesses',
          'Health',
          'Homelessness',
          'Housing',
          'Personal records',
          'Parking',
          'Volunteering'
        ].map((link) => (
          <SiteHeader.MenuLink href="#" key={link}>
            {link}
          </SiteHeader.MenuLink>
        ))}
        <SiteHeader.ButtonLink href="#">See all services</SiteHeader.ButtonLink>
      </SiteHeader.LinksMenu>
      <SiteHeader.MainLink href="#">Jobs</SiteHeader.MainLink>
      <SiteHeader.LinksMenu heading="Departments">
        {[
          'Assesor-Recorder',
          'City Administrator',
          'Department of Building Inspections',
          'Department of Elections',
          'Department of Public Health',
          'Rent Board',
          'SFGovTV'
        ].map((link) => (
          <SiteHeader.MenuLink href="#" key={link}>
            {link}
          </SiteHeader.MenuLink>
        ))}
        <SiteHeader.ButtonLink href="#">
          See all departments
        </SiteHeader.ButtonLink>
      </SiteHeader.LinksMenu>
      <SiteHeader.LinksMenu heading="Contact">
        <SiteHeader.MenuLink href="#">Report a problem</SiteHeader.MenuLink>
        <div>
          <SiteHeader.MenuLink href="#" className="inline">
            Contact City departments
          </SiteHeader.MenuLink>{' '}
          for help with services
        </div>
        <SiteHeader.MenuLink href="#">
          Contact 311 Customer Service Center
        </SiteHeader.MenuLink>
        <SiteHeader.MenuHeading>Visit us</SiteHeader.MenuHeading>
        {['City Hall', 'Permit Center', 'Find contacts'].map((link) => (
          <SiteHeader.MenuLink href="#" key={link}>
            {link}
          </SiteHeader.MenuLink>
        ))}
        <SiteHeader.ButtonLink href="#">
          See all departments
        </SiteHeader.ButtonLink>
      </SiteHeader.LinksMenu>
    </SiteHeader.MainLinksMenu>
  )
}
