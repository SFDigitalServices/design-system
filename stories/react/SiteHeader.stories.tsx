import { Button, SiteHeader } from '#src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentProps, ReactNode } from 'react'
import citySeal from '../../.storybook/assets/city-seal-white-2x.png'
import { mappingInput } from '../helpers'

type SiteHeaderArgs = {
  languages?: boolean
  search?: boolean
  links?: ReactNode
  citySeal?: boolean
}

const CITY_SEAL = (
  <img src={citySeal} alt="Seal of the City &amp; County of San Francisco" />
)

const meta: Meta<SiteHeaderArgs> = {
  title: 'React/SiteHeader',
  args: {
    citySeal: true,
    languages: false,
    search: false,
    links: null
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
      ...mappingInput({
        none: null,
        some: <>Links here</>
      })
    }
  },
  render({ citySeal, languages, search, links }) {
    return (
      <SiteHeader citySeal={citySeal ? CITY_SEAL : null}>
        {languages && <LanguageMenu />}
        {search && (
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
        )}
        {links ? <Links /> : null}
      </SiteHeader>
    )
  }
}

export default meta

type SiteHeaderStory = StoryObj<typeof meta>

export const Default: SiteHeaderStory = {}

const preventClickProps: ComponentProps<typeof SiteHeader.MenuItem> = {
  onClick(e) {
    e.preventDefault()
    alert(`You clicked ${e.currentTarget.textContent?.trim()}`)
  }
}

function LanguageMenu() {
  return (
    <SiteHeader.LanguageMenu lang="en" languageName="English">
      <SiteHeader.MenuItem
        href="#"
        lang="en"
        hrefLang="en"
        {...preventClickProps}
      >
        English
      </SiteHeader.MenuItem>
      <SiteHeader.MenuItem
        href="#"
        lang="es"
        hrefLang="es"
        {...preventClickProps}
      >
        Español
      </SiteHeader.MenuItem>
      <SiteHeader.MenuItem
        href="#"
        lang="zh-hant"
        hrefLang="zh-hant"
        {...preventClickProps}
      >
        繁體中文
      </SiteHeader.MenuItem>
      <SiteHeader.MenuItem
        href="#"
        lang="fil"
        hrefLang="fil"
        {...preventClickProps}
      >
        Filipino
      </SiteHeader.MenuItem>
      <SiteHeader.MenuItem
        href="#"
        lang="vi-vn"
        hrefLang="vi-vn"
        {...preventClickProps}
      >
        Tiếng Việt
      </SiteHeader.MenuItem>
    </SiteHeader.LanguageMenu>
  )
}

function Links() {
  return (
    <SiteHeader.MainLinksMenu>
      <SiteHeader.LinksMenu heading="Departments">
        <SiteHeader.MenuItem href="https://www.sf.gov/departments--assessor-recorder">
          Assessor-Recorder
        </SiteHeader.MenuItem>
        <SiteHeader.MenuItem href="https://www.sf.gov/departments--city-administrator">
          City Administrator
        </SiteHeader.MenuItem>
        <Button as="a" href="https://www.sf.gov/departments">
          See all departments
        </Button>
      </SiteHeader.LinksMenu>
    </SiteHeader.MainLinksMenu>
  )
}
