import { SiteHeader } from '#src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import citySeal from '../../.storybook/assets/city-seal-white-2x.png'
import { ALL_MODES } from '../helpers'

type SiteHeaderArgs = {
  languages?: boolean
  selectedLanguage?: string
  otherLanguage?: string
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
    selectedLanguage: 'English',
    otherLanguage: 'Русский',
    search: true,
    links: true
  },
  argTypes: {
    citySeal: {
      name: 'City seal',
      description: 'Turn this off to see the circle placeholder'
    },
    languages: {
      name: 'Language',
      control: 'boolean'
    },
    selectedLanguage: {
      name: 'Language (selected)',
      control: 'select',
      options: [
        'English',
        'Español',
        '繁體中文',
        'Filipino',
        'Tiếng Việt',
        'other'
      ],
      if: {
        arg: 'languages'
      }
    },
    otherLanguage: {
      name: 'Language (specify)',
      type: 'string',
      if: {
        arg: 'selectedLanguage',
        eq: 'other'
      }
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
  render({
    citySeal,
    languages,
    selectedLanguage,
    otherLanguage,
    search,
    links
  }) {
    return (
      <div className="min-h-[500px]">
        <SiteHeader href="#" citySeal={citySeal ? CITY_SEAL : null}>
          {languages ? (
            <LanguageMenu
              selected={
                selectedLanguage === 'other' ? otherLanguage : selectedLanguage
              }
            />
          ) : null}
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

function LanguageMenu({ selected }: { selected?: string }) {
  return (
    <SiteHeader.LanguageMenu lang="en" languageName={selected || 'English'}>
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

function Search() {
  return (
    <SiteHeader.SearchMenu
      input={<input type="text" name="q" />}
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
