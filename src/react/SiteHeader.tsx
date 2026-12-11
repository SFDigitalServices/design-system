'use client'
// istanbul ignore file
import {
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel
} from '@headlessui/react'
import {
  useId,
  type ComponentProps,
  type ComponentType,
  type ReactElement,
  type ReactNode
} from 'react'
import { BUTTON_VARIANTS } from './Button'
import { Container } from './Container'
import { TEXT_CLASSES } from './Text'
import { useBreakpoint } from './hooks'
import {
  IconChevronDown,
  IconChevronUp,
  IconHamburger,
  IconLanguages,
  IconMinus,
  IconPlus,
  IconSearch,
  IconX
} from './icons'
import type { ClassifiableElement } from './utils'
import { classed, classes, classify, withDisplayName } from './utils'

const Header = classed('header', {
  base: 'bg-primary700 text-white relative link:cursor-pointer'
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
    !font-bold
    text-[12px]
    leading-20
    md:text-label-xs
    flex
    self-stretch
    items-center
    gap-[6px]
    lg:gap-4
    py-12
    px-4 xs:px-8 sm:px-12
    border-solid
    border-[3px]
    border-[transparent]
    focus:outline-none
    focus:rounded-4
    focus:bg-primary800
    focus:border-white
    relative focus:z-10
    data-[open]:bg-white
    data-[open]:text-primary700
    data-[open]:rounded-4
    data-[open]:border-[transparent]
  `.trim()
)

const MobileLinkHeading = classed('span', TEXT_CLASSES.headingLg, '!mb-0 block')

const MenuButton = classed(PopoverButton, menuButtonClasses)

const MenuWrapper = classed('div', 'flex items-stretch lg:py-0 lg:items-center')

const MenuPanel = classed(PopoverPanel, {
  base: `
  bg-neutral50 text-black
    p-20
    w-full lg:w-auto lg:rounded-4
    flex flex-col gap-8
    lg:mt-4
    shadow-md
  `,
  defaultProps: {
    anchor: 'bottom'
  }
})

const MenuLink = classed('a', 'block text-primary600 underline')

const MenuDivider = classed('div', 'h-[1px] bg-neutral200 my-12')

const MenuHeading = classed(
  'div',
  'text-heading-sm mb-0 [&:not(:first-of-type)]:mt-12'
)

const ButtonLink = classed(
  'a',
  BUTTON_VARIANTS.base,
  BUTTON_VARIANTS.variants.variant.primary,
  'px-16 py-12 mt-12'
)

const SearchField = classed('div', {
  base: 'flex w-full items-stretch'
})

// classes applied to both the search input and button
const commonSearchClasses = classes(
  `
    px-12
    rounded-4 focus:rounded-4
    border-[3px] border-[transparent]
    focus:border-solid focus:border-black
    focus:ring-[3px] focus:ring-white focus:outline-none
    relative focus:z-10
  `.trim()
)

const searchInputClasses = classes(
  commonSearchClasses,
  `
    basis-full
    appearance-none bg-white text-black
    py-8 rounded-r-0
  `.trim()
)

const SearchInput = classed('input', {
  base: searchInputClasses,
  defaultProps: {
    type: 'text'
  }
})

const SearchButton = classed(
  function SearchButton(props: ComponentProps<'button'>) {
    return (
      <button {...props}>
        <IconSearch className="size-20" />
      </button>
    )
  },
  {
    base: classes(
      commonSearchClasses,
      `
        flex items-center justify-center shrink-0
        appearance-none bg-primary100 text-primary700
        px-12 rounded-l-0
      `.trim()
    ),
    defaultProps: {
      'aria-label': 'Search'
    }
  }
)

export const SiteHeader = Object.assign(
  function SiteHeader({
    citySeal,
    href = 'https://www.sf.gov/',
    children,
    ...rest
  }: SiteHeaderProps) {
    const large = useBreakpoint('lg')
    return (
      <Header {...rest}>
        <Container className="mx-12">
          <PopoverGroup>
            <div className="flex items-stretch gap-8 md:gap-12 lg:gap-20 lg:py-12">
              <Link
                className="hidden sm:block self-center shrink-0 py-8 lg:py-0"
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
                  basis-full flex flex-nowrap items-stretch justify-end
                  lg:flex-wrap lg:gap-12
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
     * Render a menu link as a button, typically at the bottom of a `LinksMenu`.
     */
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
     * Render a menu of links within a `MainLinksMenu`. These are
     * rendered as `<details>` on small viewports and popovers on large.
     * LinksMenu elements can contain `MenuLink` and `ButtonLink` children.
     */
    LinksMenu: withDisplayName(LinksMenu, 'SiteHeader.LinksMenu'),
    /**
     * Renders the top-level links menu, which collapses into a hamburger on
     * smaller screens.
     */
    MainLinksMenu: withDisplayName(MainLinksMenu, 'SiteHeader.MainLinksMenu'),
    MainLink: withDisplayName(MainLink, 'SiteHeader.MainLink'),
    /**
     * Renders the `<button>` that opens and closes a menu.
     */
    MenuButton: withDisplayName(MenuButton, 'SiteHeader.MenuButton'),
    MenuDivider: withDisplayName(MenuDivider, 'SiteHeader.MenuDivider'),
    MenuHeading: withDisplayName(MenuHeading, 'SiteHeader.MenuHeading'),
    // MenuGroup: withDisplayName(PopoverGroup, 'SiteHeader.MenuGroup'),
    /**
     * Use these to render links inside a `SiteHeader.LinkMenu` or
     * `SiteHeader.LanguageMenu`:
     *
     * ```tsx
     * <SiteHeader.LinksMenu>
     *  <SiteHeader.MenuLink href="#">Item 1</SiteHeader.MenuLink>
     *  <SiteHeader.MenuLink href="#">Item 2</SiteHeader.MenuLink>
     *  <SiteHeader.MenuLink href="#">Item 3</SiteHeader.MenuLink>
     * </SiteHeader.LinksMenu>
     * ```
     */
    MenuLink: withDisplayName(MenuLink, 'SiteHeader.MenuLink'),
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
      <div className="font-sans text-[10px] sm:text-[12px] md:text-[16px] lg:text-[14px] lg:leading-[24px]">
        City &amp; County of
      </div>
      <div className="font-slab font-bold text-[16px] sm:text-[18px] md:text-[24px] lg:text-[32px] lg:leading-[34px]">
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

type SVGProps = ComponentProps<'svg'>
type ToggleIconProps = SVGProps & {
  open?: boolean
  iconOpen?: ComponentType<SVGProps>
  iconClosed?: ComponentType<SVGProps>
}

function ToggleIcon({ open, iconOpen, iconClosed, ...rest }: ToggleIconProps) {
  const Icon = open ? iconOpen || IconChevronUp : iconClosed || IconChevronDown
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
        <MenuPanel anchor="bottom">{children}</MenuPanel>
      </Popover>
    </MenuWrapper>
  )
}

type SearchProps = ComponentProps<'form'>

function SearchMenu(props: SearchProps) {
  const form = <SearchForm {...props} />
  const large = useBreakpoint('lg')
  return (
    <MenuWrapper>
      {large ? (
        form
      ) : (
        <Popover className="flex items-stretch">
          {({ open }) => (
            <>
              <SiteHeader.MenuButton
                aria-label={open ? 'Close search' : 'Open search'}
                className="flex items-center"
              >
                {({ open }) => (
                  <ToggleIcon
                    aria-hidden
                    className="size-[24px]"
                    open={open}
                    iconClosed={IconSearch}
                    iconOpen={IconX}
                  />
                )}
              </SiteHeader.MenuButton>
              <MenuPanel focus>{form}</MenuPanel>
            </>
          )}
        </Popover>
      )}
    </MenuWrapper>
  )
}

function SearchForm(props: SearchProps) {
  return (
    <form method="get" {...props}>
      <SiteHeader.SearchField>
        <SiteHeader.SearchInput aria-label="Enter search terms" />
        <SiteHeader.SearchButton aria-label="Search" type="submit" />
      </SiteHeader.SearchField>
    </form>
  )
}

type MainLinksMenuProps = {
  heading?: string
  children: ReactNode
}

type LinksMenuProps = MainLinksMenuProps & {
  /**
   * Provide the same name to multiple `<LinksMenu>` elements to make them open
   * exclusively
   */
  name?: string
}

function MainLinksMenu({ heading = 'Menu', children }: MainLinksMenuProps) {
  const large = useBreakpoint('lg')
  return (
    <MenuWrapper className="lg:basis-full border-solid border-white border-opacity-30 lg:border-t-1 lg:mt-12 lg:pt-8 lg:col-span-full">
      {large ? (
        <PopoverGroup>
          <div className="flex gap-12">{children}</div>
        </PopoverGroup>
      ) : (
        <Popover>
          <SiteHeader.MenuButton aria-label={heading}>
            {({ open }) => (
              <div className="flex flex-col items-center min-w-28">
                <ToggleIcon
                  open={open}
                  iconClosed={IconHamburger}
                  iconOpen={IconX}
                  className={classes('size-[24px]', open && 'h-[39px]')}
                />
                <div
                  className="font-bold text-[10px] leading-[1.5]"
                  hidden={open}
                >
                  {heading}
                </div>
              </div>
            )}
          </SiteHeader.MenuButton>
          <MenuPanel className="p-0 gap-0">
            <PopoverGroup>{children}</PopoverGroup>
          </MenuPanel>
        </Popover>
      )}
    </MenuWrapper>
  )
}

function LinksMenu({ heading, children, name }: LinksMenuProps) {
  const large = useBreakpoint('lg')
  return large ? (
    <Popover>
      <MenuToggleButton className="px-12 py-8">{heading}</MenuToggleButton>
      <MenuPanel>{children}</MenuPanel>
    </Popover>
  ) : (
    <MobileLinksMenu {...{ heading, children, name }} />
  )
}

const MobileLinksMenuIcon = classed('svg', 'text-black size-[24px] shrink-0')

function MobileLinksMenu({ heading, children, name }: LinksMenuProps) {
  const id = useId()
  return (
    <details
      className="appearance-none group"
      aria-labelledby={id}
      // @ts-expect-error name is not typed in react 18
      name={name}
    >
      <summary className="cursor-pointer flex w-full justify-between items-center px-20 py-16 border-solid border-b-1 border-neutral200 group-open:border-b-0">
        <MobileLinkHeading as="div" id={id} className="mr-auto">
          {heading}
        </MobileLinkHeading>
        <MobileLinksMenuIcon as={IconPlus} className="group-open:hidden" />
        <MobileLinksMenuIcon
          as={IconMinus}
          className="hidden group-open:block"
        />
      </summary>
      <div className="flex flex-col gap-12 px-20 pb-16 border-solid border-neutral200 group-open:border-b-1">
        {children}
      </div>
    </details>
  )
}

function MainLink(props: ComponentProps<'a'>) {
  const large = useBreakpoint('lg')
  return large ? (
    <a
      {...props}
      className={classes(props.className, menuButtonClasses, 'px-12 py-8')}
    />
  ) : (
    <MobileLinkHeading
      as="a"
      {...props}
      className={classes(
        props.className,
        'px-20 py-16 border-solid border-b-1 border-neutral200'
      )}
    />
  )
}
