import { SiteHeader } from '#src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import citySeal from '../../.storybook/assets/city-seal-white-2x.png'
import { ALL_MODES } from '../helpers'

type SiteHeaderArgs = {
  languages?: boolean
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
    search: true,
    links: true
  },
  argTypes: {
    citySeal: {
      name: 'City seal',
      description: 'Turn this off to see the circle placeholder'
    },
    languages: {
      name: 'Language menu',
      control: 'boolean'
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
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/2sMxDPHy2gTjuCWAZhF3VQ/Components?node-id=21525-163318&m=dev'
    }
  },
  render({ citySeal, languages, search, links }) {
    return (
      <div className="min-h-[500px]">
        <SiteHeader citySeal={citySeal ? CITY_SEAL : null}>
          {languages ? <LanguageMenu /> : null}
          {search ? <Search /> : null}
          {links ? <Links /> : null}
        </SiteHeader>
      </div>
    )
  }
}

export default meta

type SiteHeaderStory = StoryObj<typeof meta>

export const Default: SiteHeaderStory = {}

function LanguageMenu() {
  return (
    <SiteHeader.LanguageMenu lang="en" languageName="English">
      <SiteHeader.MenuItem href="#" lang="en" hrefLang="en">
        English
      </SiteHeader.MenuItem>
      <SiteHeader.MenuItem href="#" lang="es" hrefLang="es">
        Español
      </SiteHeader.MenuItem>
      <SiteHeader.MenuItem href="#" lang="zh-hant" hrefLang="zh-hant">
        繁體中文
      </SiteHeader.MenuItem>
      <SiteHeader.MenuItem href="#" lang="fil" hrefLang="fil">
        Filipino
      </SiteHeader.MenuItem>
      <SiteHeader.MenuItem href="#" lang="vi-vn" hrefLang="vi-vn">
        Tiếng Việt
      </SiteHeader.MenuItem>
    </SiteHeader.LanguageMenu>
  )
}

function Search() {
  return (
    <SiteHeader.SearchMenu
      inputProps={{ name: 'q' }}
      onSubmit={function (e) {
        e.preventDefault()
        alert(
          `You searched for ${JSON.stringify(
            new FormData(e.currentTarget).get('q')
          )}`
        )
      }}
    />
  )
}

function Links() {
  return (
    <SiteHeader.MainLinksMenu>
      <SiteHeader.LinksMenu heading="Services">
        <SiteHeader.MenuItem href="https://www.sf.gov/step-by-step--get-married-san-francisco">
          Get married in San Francisco
        </SiteHeader.MenuItem>
        <SiteHeader.MenuItem href="https://www.sf.gov/get-birth-certificate-someone-over-3">
          Get a birth certificate
        </SiteHeader.MenuItem>
        <SiteHeader.MenuDivider />
        <SiteHeader.MenuItem href="https://www.sf.gov/topics--building">
          Building
        </SiteHeader.MenuItem>
        <SiteHeader.MenuItem href="https://www.sf.gov/topics--business">
          Business
        </SiteHeader.MenuItem>
        <SiteHeader.ButtonLink href="https://www.sf.gov/services">
          See all services
        </SiteHeader.ButtonLink>
      </SiteHeader.LinksMenu>
      <SiteHeader.LinksMenu heading="Departments">
        <SiteHeader.MenuItem href="https://www.sf.gov/departments--assessor-recorder">
          Assessor-Recorder
        </SiteHeader.MenuItem>
        <SiteHeader.MenuItem href="https://www.sf.gov/departments--city-administrator">
          City Administrator
        </SiteHeader.MenuItem>
        <SiteHeader.ButtonLink href="https://www.sf.gov/departments">
          See all departments
        </SiteHeader.ButtonLink>
      </SiteHeader.LinksMenu>
    </SiteHeader.MainLinksMenu>
  )
}
