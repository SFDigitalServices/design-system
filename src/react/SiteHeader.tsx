// istanbul ignore file
import {
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel
} from '@headlessui/react'
import type { ComponentProps, ReactNode } from 'react'
import { Container } from './Container'
import {
  IconChevronDown,
  IconChevronUp,
  IconHamburger,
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

const MenuButton = classed(
  PopoverButton,
  `
    font-bold text-[12px] leading-20
    md:text-label-xs lg:text-
    flex self-stretch items-center gap-[6px]
    py-12 px-16
    border-solid border-[3px] border-[transparent]
    focus:outline-none
    focus:rounded-4 focus:bg-primary800 focus:border-white
    relative focus:z-10
  `
)

const MenuWrapper = classed(
  'div',
  `
    flex items-stretch
    lg:py-0 lg:items-center
  `
)

const MenuPanel = classed(PopoverPanel, {
  base: `
    flex flex-col gap-12
    p-12
    w-full
    lg:w-auto lg:rounded-4
    bg-neutral50 text-black
  `,
  defaultProps: {
    anchor: 'bottom'
  }
})

const MenuLink = classed('a', 'block text-primary600')

const searchClasses = classes(`
  px-12
  rounded-4
  border-[3px] border-[transparent]
  focus:border-solid focus:border-black
  focus:ring-[3px] focus:ring-white focus:outline-none
  relative focus:z-10
`)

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
    `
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
    `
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
    /**
     * Render the language menu (always visible). The `lang` and `languageName`
     * props are used to render the button that toggles the menu: `languageName`
     * is displayed as the button's text. The children should be
     * `SiteHeader.MenuItem` elements, each with a `lang` and, if used as a
     * link, `hrefLang` props.
     */
    LanguageMenu: withDisplayName(LanguageMenu, 'SiteHeader.LanguageMenu'),
    LinksMenu: withDisplayName(LinksMenu, 'SiteHeader.LinksMenu'),
    /**
     * Renders the top-level links menu, which collapses into a hamburger on smaller screens.
     */
    MainLinksMenu: withDisplayName(MainLinksMenu, 'SiteHeader.MainLinksMenu'),
    /**
     * Renders the `<button>` that opens and closes a menu.
     */
    MenuButton: withDisplayName(MenuButton, 'SiteHeader.MenuButton'),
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
    <div className="leading-[1] whitespace-nowrap lg:pl-16">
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
    <MenuButton {...rest}>
      {({ open }) => (
        <>
          {children}
          {open ? (
            <IconChevronUp key="icon" className="size-8" />
          ) : (
            <IconChevronDown key="icon" className="size-8" />
          )}
        </>
      )}
    </MenuButton>
  )
}

function LanguageMenu({ lang, languageName, children }: LanguageMenuProps) {
  return (
    <MenuWrapper>
      <Popover className="flex items-stretch">
        <MenuToggleButton lang={lang}>{languageName}</MenuToggleButton>
        <MenuPanel anchor="bottom">{children}</MenuPanel>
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
 * Renders a <form> with a {@link SearchField} and
 */
function SearchForm({ inputProps, ...rest }: SearchProps) {
  return (
    <form method="get" {...rest}>
      <SearchField>
        <SearchInput {...inputProps} />
        <SearchButton />
      </SearchField>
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
        <MenuButton>
          <div className="flex flex-col items-center">
            <IconHamburger className="size-[24px]" />
            <div className="font-bold text-[10px] leading-[1.5]">
              {heading || 'Menu'}
            </div>
          </div>
        </MenuButton>
        <MenuPanel>
          <PopoverGroup>{children}</PopoverGroup>
        </MenuPanel>
      </Popover>
      <div className="hidden lg:block">
        <PopoverGroup>{children}</PopoverGroup>
      </div>
    </MenuWrapper>
  )
}

function LinksMenu({ heading, children }: LinksMenuProps) {
  return (
    <Popover>
      <MenuToggleButton>{heading}</MenuToggleButton>
      <MenuPanel anchor="bottom start">{children}</MenuPanel>
    </Popover>
  )
}
