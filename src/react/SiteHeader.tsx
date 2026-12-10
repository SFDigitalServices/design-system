// istanbul ignore file
import {
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel
} from '@headlessui/react'
import type { ComponentProps, ReactNode } from 'react'
import { BUTTON_VARIANTS } from './Button'
import { Container } from './Container'
import { HeadingLg } from './Text'
import {
  IconChevronDown,
  IconChevronUp,
  IconHamburger,
  IconLanguages,
  IconPlus,
  IconSearch
} from './icons'
import type { ClassifiableElement } from './utils'
import { classed, classes, classify, withDisplayName } from './utils'

const Header = classed('header', {
  base: 'bg-primary700 text-white relative'
})

type SiteHeaderProps = ComponentProps<typeof Header> & {
  citySeal?: ClassifiableElement | null
  href?: string
  languageMenu?: ReactNode
}

/**
 * Header links need a high-contrast focus outline
 */
const Link = classed('a', 'focus-visible:outline-white')

const menuButtonClasses = classes(
  `
  !font-bold text-[12px] leading-20 md:text-label-xs
  flex self-stretch items-center gap-[6px] lg:gap-4
  py-12 px-12
  border-solid border-[3px] border-[transparent]
  focus:outline-none
  focus:rounded-4 focus:bg-primary800 focus:border-white
  relative focus:z-10
  data-[open]:bg-white data-[open]:text-primary700 data-[open]:rounded-4 data-[open]:border-[transparent]
`.trim()
)

const MenuButton = classed(PopoverButton, menuButtonClasses)

const MenuWrapper = classed('div', 'flex items-stretch lg:py-0 lg:items-center')

const MenuPanel = classed(PopoverPanel, {
  base: `
    flex flex-col
    w-full
    lg:w-auto lg:rounded-4
    bg-neutral50 text-black
  `,
  defaultProps: {
    anchor: 'bottom'
  }
})

const MenuLink = classed('a', 'block text-primary600')

const MenuDivider = classed('div', 'h-[1px] bg-neutral200')

const ButtonLink = classed(
  'a',
  BUTTON_VARIANTS.base,
  BUTTON_VARIANTS.variants.variant.primary,
  'px-16 py-12'
)

const searchClasses = classes(
  `
    px-12
    rounded-4 focus:rounded-4
    border-[3px] border-[transparent]
    focus:border-solid focus:border-black
    focus:ring-[3px] focus:ring-white focus:outline-none
    relative focus:z-10
  `.trim()
)

const SearchField = classed('div', {
  base: 'flex w-full items-stretch'
})

const SearchInput = classed('input', {
  base: classes(
    searchClasses,
    `
      basis-full
      appearance-none bg-white text-black
      py-8 rounded-r-0
    `.trim()
  ),
  defaultProps: {
    type: 'text'
  }
})

const SearchButton = classed(
  function SearchButton(props: ComponentProps<'button'>) {
    return (
      <button aria-label="Search" {...props}>
        <IconSearch className="size-20" />
      </button>
    )
  },
  {
    base: classes(
      searchClasses,
      `
        flex items-center justify-center shrink-0
        appearance-none bg-primary100 text-primary700
        px-12 rounded-l-0
      `.trim()
    )
  }
)

export const SiteHeader = Object.assign(
  function SiteHeader({
    citySeal,
    href = 'https://www.sf.gov/',
    children,
    ...rest
  }: SiteHeaderProps) {
    return (
      <Header {...rest}>
        <Container>
          <PopoverGroup>
            <div className="flex items-stretch gap-8 md:gap-12 lg:gap-20 lg:py-12">
              <Link
                className="hidden self-center shrink-0 sm:block py-8 lg:py-0"
                href={href}
              >
                {classify(
                  citySeal || (
                    <div className="border-2 border-dotted border-white rounded-full" />
                  ),
                  'size-[42px] md:size-[48px] lg:size-[112px]'
                )}
              </Link>
              <div
                className={`
                  basis-full flex flex-wrap items-stretch justify-end
                  lg:gap-12
                  self-center
                `}
              >
                <Link className="block self-center mr-auto" href={href}>
                  <CCSFLockup />
                </Link>
                {children}
              </div>
            </div>
          </PopoverGroup>
        </Container>
      </Header>
    )
  },
  {
    displayName: 'SiteHeader',
    ButtonLink: withDisplayName(ButtonLink, 'SiteHeader.ButtonLink'),
    /**
     * Render the language menu (always visible). The `lang` and `languageName`
     * props are used to render the button that toggles the menu: `languageName`
     * is displayed as the button's text. The children should be
     * `SiteHeader.MenuItem` elements, each with a `lang` and, if used as a
     * link, `hrefLang` props.
     */
    LanguageMenu: withDisplayName(LanguageMenu, 'SiteHeader.LanguageMenu'),
    /**
     * Render a menu of links within a `SiteHeader.MainLinksMenu`. These are
     * rendered as `<details>` on small viewports and popovers
     */
    LinksMenu: withDisplayName(LinksMenu, 'SiteHeader.LinksMenu'),
    /**
     * Renders the top-level links menu, which collapses into a hamburger on smaller screens.
     */
    MainLinksMenu: withDisplayName(MainLinksMenu, 'SiteHeader.MainLinksMenu'),
    /**
     * Renders the `<button>` that opens and closes a menu.
     */
    MenuButton: withDisplayName(MenuButton, 'SiteHeader.MenuButton'),
    MenuDivider: withDisplayName(MenuDivider, 'SiteHeader.MenuDivider'),
    /**
     * Renders the contents of a
     */
    MenuPanel: withDisplayName(MenuPanel, 'SiteHeader.MenuPanel'),
    MenuGroup: withDisplayName(PopoverGroup, 'SiteHeader.MenuGroup'),
    /**
     * Use these to render links inside a `SiteHeader.LinkMenu` or
     * `SiteHeader.LanguageMenu`:
     *
     * ```tsx
     * <SiteHeader.LinkMenu>
     */
    MenuItem: withDisplayName(MenuLink, 'SiteHeader.MenuItem'),
    SearchMenu: withDisplayName(SearchMenu, 'SiteHeader.SearchMenu'),
    SearchButton: withDisplayName(SearchButton, 'SiteHeader.SearchButton'),
    SearchField: withDisplayName(SearchField, 'SiteHeader.SearchField'),
    SearchForm: withDisplayName(SearchForm, 'SiteHeader.SearchForm'),
    SearchInput: withDisplayName(SearchInput, 'SiteHeader.SearchInput')
  }
)

function CCSFLockup() {
  return (
    <div className="leading-[1] whitespace-nowrap lg:pl-12">
      <div className="font-sans font-medium text-[12px] md:text-[16px] lg:text-[14px] lg:leading-[24px]">
        City &amp; County of
      </div>
      <div className="font-slab font-bold text-[18px] md:text-[24px] lg:text-[32px] lg:leading-[34px]">
        San Francisco
      </div>
    </div>
  )
}

type LanguageMenuProps = {
  lang: string
  languageName: string
  children: ReactNode
}

function MenuToggleButton({
  children,
  ...rest
}: ComponentProps<typeof MenuButton> & {
  open?: boolean
}) {
  return (
    <SiteHeader.MenuButton {...rest}>
      {({ open }) => {
        return (
          <>
            {children}
            <ToggleIcon open={open} className="size-8 md:size-20" />
          </>
        )
      }}
    </SiteHeader.MenuButton>
  )
}

function ToggleIcon({
  open,
  ...rest
}: ComponentProps<'svg'> & { open?: boolean }) {
  const Icon = open ? IconChevronUp : IconChevronDown
  return <Icon {...rest} />
}

function LanguageMenu({ lang, languageName, children }: LanguageMenuProps) {
  return (
    <MenuWrapper>
      <Popover className="flex items-stretch">
        <MenuToggleButton lang={lang}>
          <IconLanguages className="hidden md:block size-20" />
          {languageName}
        </MenuToggleButton>
        <SiteHeader.MenuPanel anchor="bottom">{children}</SiteHeader.MenuPanel>
      </Popover>
    </MenuWrapper>
  )
}

type SearchProps = ComponentProps<'form'> & {
  inputProps?: ComponentProps<typeof SearchInput>
}

function SearchMenu(props: SearchProps) {
  return (
    <MenuWrapper>
      <Popover className="lg:hidden flex items-stretch">
        <MenuButton className="flex items-center">
          <IconSearch aria-label="Search" className="size-[24px]" />
        </MenuButton>
        <MenuPanel focus>
          <SearchForm {...props} />
        </MenuPanel>
      </Popover>
      <div className="hidden lg:block">
        <SearchForm {...props} />
      </div>
    </MenuWrapper>
  )
}

/**
 * Renders an HTML `<form>` with a `<
 */
function SearchForm({ inputProps, ...rest }: SearchProps) {
  return (
    <form method="get" {...rest}>
      <SiteHeader.SearchField>
        <SiteHeader.SearchInput {...inputProps} />
        <SiteHeader.SearchButton />
      </SiteHeader.SearchField>
    </form>
  )
}

type LinksMenuProps = {
  heading?: ReactNode
  children: ReactNode
}

function MainLinksMenu({ heading, children }: LinksMenuProps) {
  return (
    <MenuWrapper className="lg:basis-full border-solid border-white border-opacity-30 lg:border-t-1 lg:mt-12 lg:col-span-full">
      <Popover className="lg:hidden">
        <SiteHeader.MenuButton>
          <div className="flex flex-col items-center">
            <IconHamburger className="size-[24px]" />
            <div className="font-bold text-[10px] leading-[1.5]">
              {heading || 'Menu'}
            </div>
          </div>
        </SiteHeader.MenuButton>
        <SiteHeader.MenuPanel>
          <PopoverGroup>{children}</PopoverGroup>
        </SiteHeader.MenuPanel>
      </Popover>
      <PopoverGroup>
        <div className="hidden lg:flex gap-12">{children}</div>
      </PopoverGroup>
    </MenuWrapper>
  )
}

function LinksMenu({
  heading,
  children,
  name
}: LinksMenuProps & {
  /**
   * Provide the same name to multiple `<LinksMenu>` elements to make them open
   * exclusively
   */
  name?: string
}) {
  return (
    <>
      <div className="lg:hidden">
        <details
          className="appearance-none"
          // @ts-expect-error name is not typed in react 18
          name={name}
        >
          <summary className="flex w-full justify-between items-center px-20 py-16">
            <HeadingLg className="mb-0 mr-auto">{heading}</HeadingLg>
            <IconPlus className="text-black size-[24px] shrink-0" />
          </summary>
          <div className="flex flex-col gap-12 px-20 pb-16">{children}</div>
        </details>
      </div>
      <div className="hidden lg:block">
        <Popover>
          <MenuToggleButton className="px-12 py-8">{heading}</MenuToggleButton>
          <SiteHeader.MenuPanel>{children}</SiteHeader.MenuPanel>
        </Popover>
      </div>
    </>
  )
}
