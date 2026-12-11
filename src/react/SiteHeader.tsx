'use client'
// istanbul ignore file
import type { ComponentProps, ComponentType, ReactNode } from 'react'
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState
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

/**
 * The text that `SiteHeader` and its subcomponents render on their own (as
 * opposed to text that you pass as children or props). Translate these by
 * passing a (partial) `strings` object to `<SiteHeader>`.
 */
export type SiteHeaderStrings = {
  /** Label of the button that toggles the search menu on small viewports */
  searchMenuLabel: string
  /** Label of the search submit button */
  searchButtonLabel: string
  /** Label of the search text input */
  searchInputLabel: string
  /** search input placeholder */
  searchInputPlaceholder: string
  /** Default heading (and label) of `MainLinksMenu` on small viewports ("Menu") */
  linksMenuText: string
  /** aria-label of the language selector */
  languageMenuLabel: string
  /** Selected language name */
  selectedLanguage: string
}

export const DEFAULT_SITE_HEADER_STRINGS: SiteHeaderStrings = {
  searchButtonLabel: 'Search',
  searchInputLabel: 'Search',
  searchInputPlaceholder: '',
  searchMenuLabel: 'Search menu',
  linksMenuText: 'Menu',
  languageMenuLabel: 'Language',
  selectedLanguage: 'English'
}

const StringsContext = createContext(DEFAULT_SITE_HEADER_STRINGS)

type SiteHeaderProps = ComponentProps<typeof Header> & {
  citySeal?: ClassifiableElement | null
  href?: string
  /**
   * Override any of the header's built-in (English) strings, e.g. to localize
   * it: `<SiteHeader strings={{ searchButtonLabel: 'Buscar' }}>`. Omitted
   * strings fall back to English.
   */
  strings?: Partial<SiteHeaderStrings>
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
    group-open/menu:bg-white
    group-open/menu:text-primary700
    group-open/menu:rounded-4
    group-open/menu:border-[transparent]
  `.trim()
)

const MobileLinkHeading = classed('span', TEXT_CLASSES.headingLg, '!mb-0 block')

const MenuSummary = classed(
  'summary',
  menuButtonClasses,
  'h-full cursor-pointer list-none [&::-webkit-details-marker]:hidden'
)

const MenuWrapper = classed('div', 'flex items-stretch lg:py-0 lg:items-center')

/**
 * On small viewports the panel spans the full width of the (relative) header;
 * on large ones it's anchored to the menu's own `<details>` element.
 */
const MenuPanel = classed('div', {
  base: `
    absolute inset-x-0 top-full z-50
    bg-neutral50 text-black
    p-20
    lg:w-max lg:rounded-4
    flex flex-col gap-8
    lg:mt-4
    shadow-md
  `,
  variants: {
    align: {
      start: 'lg:left-0 lg:right-auto',
      end: 'lg:left-auto lg:right-0'
    }
  },
  defaultVariants: {
    align: 'start'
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

const SearchButton = classed(
  function SearchButton(props: ComponentProps<'button'>) {
    const strings = useContext(StringsContext)
    return (
      <button aria-label={strings.searchButtonLabel} {...props}>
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
    )
  }
)

export const SiteHeader = Object.assign(
  function SiteHeader({
    citySeal,
    href,
    children,
    strings,
    ...rest
  }: SiteHeaderProps) {
    const mergedStrings = { ...DEFAULT_SITE_HEADER_STRINGS, ...strings }
    return (
      <StringsContext.Provider value={mergedStrings}>
        <Header data-testid="site-header" {...rest}>
          <Container className="mx-12">
            <div className="flex items-stretch gap-8 md:gap-12 lg:gap-20 lg:py-12">
              <Link
                className="hidden sm:block self-center shrink-0 py-8 lg:py-0"
                href={href}
                data-testid="site-header-city-seal"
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
                  <CCSFLockup data-testid="site-header-ccsf-lockup" />
                </Link>
                {children}
              </div>
            </div>
          </Container>
        </Header>
      </StringsContext.Provider>
    )
  },
  {
    displayName: 'SiteHeader',
    /**
     * Render a menu link as a button, typically at the bottom of a `LinksMenu`.
     */
    ButtonLink: withDisplayName(ButtonLink, 'SiteHeader.ButtonLink'),
    /**
     * Render the language menu (always visible). The `lang` and `selectedLanguage`
     * props are used to render the button that toggles the menu: `selectedLanguage`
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
     * A disclosure menu rendered as a `<details>` element. It closes when you
     * click or focus outside of it, or press Escape. Compose it with
     * `SiteHeader.MenuButton` (the `<summary>`) and `SiteHeader.MenuPanel`.
     */
    Menu: withDisplayName(Menu, 'SiteHeader.Menu'),
    /**
     * Renders the `<summary>` that opens and closes a `SiteHeader.Menu`.
     * `children` may be a function that receives `{ open }`.
     */
    MenuButton: withDisplayName(MenuButton, 'SiteHeader.MenuButton'),
    MenuDivider: withDisplayName(MenuDivider, 'SiteHeader.MenuDivider'),
    MenuHeading: withDisplayName(MenuHeading, 'SiteHeader.MenuHeading'),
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
    /**
     * The panel that holds a `SiteHeader.Menu`'s content. On large viewports
     * it's positioned below the menu, aligned to its `start` (default) or
     * `end`.
     */
    MenuPanel: withDisplayName(MenuPanel, 'SiteHeader.MenuPanel'),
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
        City & County of
      </div>
      <div className="font-slab font-bold text-[16px] sm:text-[18px] md:text-[24px] lg:text-[32px] lg:leading-[34px]">
        San Francisco
      </div>
    </div>
  )
}

type MenuState = { open: boolean }

const MenuContext = createContext<MenuState>({ open: false })

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

type MenuProps = Omit<ComponentProps<'details'>, 'open'> & {
  /**
   * Move focus to the first focusable element in the panel when the menu opens
   */
  focus?: boolean
}

/**
 * A `<details>` element that closes when you click or move focus outside of it,
 * or press Escape (which also returns focus to its `<summary>`). Because
 * opening one menu moves focus or clicks outside of the others, only one of
 * them is open at a time, so there's no need to set `name`.
 */
function Menu({ className, focus, onToggle, children, ...rest }: MenuProps) {
  const ref = useRef<HTMLDetailsElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const details = ref.current
    if (!open || !details) {
      return
    }

    const close = () => {
      details.open = false
    }
    const closeIfOutside = (event: Event) => {
      if (!details.contains(event.target as Node)) {
        close()
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (details.contains(document.activeElement)) {
          details.querySelector<HTMLElement>(':scope > summary')?.focus()
        }
        close()
      }
    }

    if (focus) {
      details.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus()
    }

    // Capturing lets us see clicks that other handlers stop from bubbling.
    // Keyboard activation of another menu's <summary> fires `click` too.
    document.addEventListener('click', closeIfOutside, true)
    document.addEventListener('focusin', closeIfOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('click', closeIfOutside, true)
      document.removeEventListener('focusin', closeIfOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open, focus])

  return (
    <MenuContext.Provider value={{ open }}>
      <details
        {...rest}
        ref={ref}
        className={classes('group/menu lg:relative', className)}
        onToggle={(event) => {
          setOpen(event.currentTarget.open)
          onToggle?.(event)
        }}
      >
        {children}
      </details>
    </MenuContext.Provider>
  )
}

type MenuButtonProps = Omit<ComponentProps<typeof MenuSummary>, 'children'> & {
  children?: ReactNode | ((state: MenuState) => ReactNode)
}

function MenuButton({ children, ...rest }: MenuButtonProps) {
  const state = useContext(MenuContext)
  return (
    <MenuSummary {...rest}>
      {typeof children === 'function' ? children(state) : children}
    </MenuSummary>
  )
}

function MenuToggleButton({ children, ...rest }: MenuButtonProps) {
  return (
    <SiteHeader.MenuButton {...rest}>
      {({ open }) => {
        return (
          <>
            {typeof children === 'function' ? children({ open }) : children}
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

type LanguageMenuProps = {
  children: ReactNode
  lang?: string
  /** Defaults to `strings.selectedLanguage` */
  selectedLanguage?: string
  /** Defaults to `strings.languageMenuLabel` */
  'aria-label'?: string
}

function LanguageMenu({
  lang,
  selectedLanguage,
  children,
  'aria-label': ariaLabel
}: LanguageMenuProps) {
  const strings = useContext(StringsContext)
  return (
    <MenuWrapper>
      <Menu aria-label={ariaLabel || strings.languageMenuLabel}>
        <MenuToggleButton lang={lang}>
          <IconLanguages className="hidden md:block size-20" />
          {selectedLanguage || strings.selectedLanguage}
        </MenuToggleButton>
        <MenuPanel align="end">{children}</MenuPanel>
      </Menu>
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
        <Menu focus>
          <SearchMenuButton />
          <MenuPanel>{form}</MenuPanel>
        </Menu>
      )}
    </MenuWrapper>
  )
}

type SearchMenuButtonProps = {
  /** Defaults to `strings.searchMenuLabel` */
  'aria-label'?: string | ((open: boolean) => string)
}

function SearchMenuButton({ 'aria-label': ariaLabel }: SearchMenuButtonProps) {
  const { open } = useContext(MenuContext)
  const strings = useContext(StringsContext)
  const label = useMemo(() => {
    if (typeof ariaLabel === 'function') return ariaLabel(open)
    return ariaLabel || strings.searchMenuLabel
  }, [ariaLabel, open, strings])

  return (
    <SiteHeader.MenuButton aria-label={label} className="flex items-center">
      <ToggleIcon
        aria-hidden
        className="size-[24px]"
        open={open}
        iconClosed={IconSearch}
        iconOpen={IconX}
      />
    </SiteHeader.MenuButton>
  )
}

const StyledSearch = classed('input', {
  base: searchInputClasses,
  defaultProps: {
    type: 'text'
  }
})

function SearchInput(props: ComponentProps<typeof StyledSearch>) {
  const strings = useContext(StringsContext)
  return <StyledSearch aria-label={strings.searchInputLabel} {...props} />
}

function SearchForm(props: SearchProps) {
  return (
    <form method="get" {...props}>
      <SiteHeader.SearchField>
        <SiteHeader.SearchInput />
        <SiteHeader.SearchButton type="submit" />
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

function MainLinksMenu({ heading, children }: MainLinksMenuProps) {
  const strings = useContext(StringsContext)
  heading ??= strings.linksMenuText
  const large = useBreakpoint('lg')
  return (
    <MenuWrapper className="lg:basis-full border-solid border-white border-opacity-30 lg:border-t-1 lg:mt-12 lg:pt-8 lg:col-span-full">
      {large ? (
        <div className="flex gap-12">{children}</div>
      ) : (
        <Menu>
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
          <MenuPanel className="p-0 gap-0">{children}</MenuPanel>
        </Menu>
      )}
    </MenuWrapper>
  )
}

function LinksMenu(props: LinksMenuProps) {
  const large = useBreakpoint('lg')
  const { heading, children, name } = props
  return large ? (
    <Menu>
      <MenuToggleButton className="px-12 py-8">{heading}</MenuToggleButton>
      <MenuPanel>{children}</MenuPanel>
    </Menu>
  ) : (
    <MobileLinksMenu {...{ heading, name }}>{children}</MobileLinksMenu>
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
