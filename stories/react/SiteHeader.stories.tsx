import { SiteHeader } from '#src/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import citySeal from '../../.storybook/assets/city-seal-white-2x.png'

type SiteHeaderArgs = {
  derp?: boolean
}

const CITY_SEAL = (
  <img src={citySeal} alt="Seal of the City &amp; County of San Francisco" />
)

const meta: Meta<SiteHeaderArgs> = {
  title: 'React/SiteHeader',
  render() {
    return (
      <SiteHeader citySeal={CITY_SEAL}>
        <LanguageMenu />
        <SiteHeader.SearchMenu />
        <SiteHeader.LinkMenu>(Links here)</SiteHeader.LinkMenu>
      </SiteHeader>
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
