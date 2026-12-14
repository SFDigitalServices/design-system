'use client'
import type {
  ComponentProps,
  ComponentPropsWithoutRef,
  ComponentType,
  PropsWithChildren,
  ReactNode
} from 'react'
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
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
import { classed, classes, classify, withSubcomponents } from './utils'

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
  searchInputLabel: 'Enter search terms',
  searchInputPlaceholder: '',
  searchMenuLabel: 'Search menu',
  linksMenuText: 'Menu',
  languageMenuLabel: 'Language',
  selectedLanguage: 'English'
}

const StringsContext = createContext(DEFAULT_SITE_HEADER_STRINGS)

type SiteHeaderProps = ComponentProps<typeof Header> & {
  citySeal?: ClassifiableElement | null
  /** Determines the `href` of the links on the City Seal and lockup */
  homepageUrl?: string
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
    !font-bold text-[12px] leading-20 md:text-label-xs
    self-stretch flex items-center gap-[6px] lg:gap-8
    px-4 py-12 xs:px-8 sm:px-12
    border-solid border-[3px] border-[transparent]
    focus:outline-none focus:rounded-4 focus:bg-primary800 focus:border-white
    relative focus:z-10
    group-open/menu:bg-white group-open/menu:text-primary700
    group-open/menu:rounded-4 group-open/menu:border-[transparent]
  `.trim()
)

const largeHeadingClasses = classes(TEXT_CLASSES.headingLg, '!mb-0 block')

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
    flex flex-col gap-8
    bg-neutral50 text-black
    shadow-md
    p-20
    lg:w-max lg:rounded-4 lg:mt-4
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
    order-1 basis-full
    appearance-none bg-white text-black
    py-8 rounded-r-0
  `.trim()
)

const StyledSearch = classed('input', {
  base: searchInputClasses,
  defaultProps: {
    type: 'text'
  }
})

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
        order-2
        flex items-center justify-center shrink-0
        appearance-none bg-primary100 text-primary700
        px-12 rounded-l-0
      `.trim()
    )
  }
)

const MenuContext = createContext<MenuState>({ open: false })

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const MobileLinksMenuIcon = classed('svg', 'text-black size-[24px] shrink-0')

const StyledMainLink = classed('a', {
  variants: {
    large: {
      true: classes(menuButtonClasses, 'px-12 py-8'),
      false: classes(
        largeHeadingClasses,
        'px-20 py-16 border-solid border-b-1 border-neutral200'
      )
    }
  }
})

function MainLink(props: ComponentProps<'a'>) {
  const large = useBreakpoint('lg')
  return <StyledMainLink large={!!large} as="a" {...props} />
}

type MenuProps = ComponentPropsWithoutRef<'details'> & {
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
 *
 * The `ref` is the underlying `<details>` element, so you can control the menu
 * with the `HTMLDetailsElement` API (e.g. `ref.current.open = true`). The
 * `open` prop is passed through to the `<details>` element and also seeds the
 * initial state, so a menu that renders open reports `open` to its
 * `MenuButton` right away.
 */
const Menu = forwardRef<HTMLDetailsElement, MenuProps>(function Menu(
  { className, focus, open: initialOpen, onToggle, children, ...rest },
  forwardedRef
) {
  const ref = useRef<HTMLDetailsElement>(null)
  useImperativeHandle(forwardedRef, () => ref.current!)
  const [open, setOpen] = useState(!!initialOpen)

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
        open={initialOpen}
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
})

export const SiteHeader = withSubcomponents(
  function SiteHeader({
    citySeal,
    homepageUrl: href,
    children,
    strings,
    ...rest
  }: SiteHeaderProps) {
    const mergedStrings = { ...DEFAULT_SITE_HEADER_STRINGS, ...strings }
    return (
      <StringsContext.Provider value={mergedStrings}>
        <Header data-testid="site-header" {...rest}>
          <Container>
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
    /**
     * Render a menu link as a button, typically at the bottom of a `LinksMenu`.
     */
    ButtonLink,
    /**
     * Render the language menu (always visible). The `lang` and `selectedLanguage`
     * props are used to render the button that toggles the menu: `selectedLanguage`
     * is displayed as the button's text. The children should be
     * `SiteHeader.MenuItem` elements, each with a `lang` and, if used as a
     * link, `hrefLang` props.
     */
    LanguageMenu,
    /**
     * Renders the top-level links menu, which collapses into a hamburger on
     * smaller screens.
     */
    MainLinksMenu,
    /**
     * Render a menu of links within a `MainLinksMenu`. These are
     * rendered as `<details>` on small viewports and popovers on large.
     * LinksMenu elements can contain `MenuLink` and `ButtonLink` children.
     */
    LinksMenu,
    /**
     * Render a single link (rather than a submenu) in a `MainLinksMenu`
     */
    MainLink,
    /**
     * A disclosure menu rendered as a `<details>` element. It closes when you
     * click or focus outside of it, or press Escape. Compose it with
     * `SiteHeader.MenuButton` (the `<summary>`) and `SiteHeader.MenuPanel`.
     */
    Menu,
    /**
     * The button (`<summary>`) that toggles the `Menu` component.
     */
    MenuButton,
    /**
     * The panel that holds a `SiteHeader.Menu`'s content. On large viewports
     * it's positioned below the menu, aligned to its `start` (default) or
     * `end`.
     */
    MenuPanel,
    /** Renders a horizontal divider between links in a `LinksMenu` */
    MenuDivider,
    /** Renders a static text heading above a group of links in a `LinksMenu` */
    MenuHeading,
    /**
     * Use this to render links inside a `SiteHeader.LinkMenu` or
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
    MenuLink,
    /**
     * Renders the responsive shell that switches from mobile menu to visible
     * form on large screens. If you pass no children to this component will
     * render a `<SearchForm />` by default.
     */
    SearchMenu,
    /**
     * Renders an HTML `<form>` with the `SearchInput` and `SearchButton`
     * components and their default props.
     */
    SearchForm,
    /** The styled `<input type="text">` in a `SearchForm` */
    SearchInput,
    /** Renders the search button in a `SearchForm` */
    SearchButton,
    /**
     * If you're rolling your own search form, wrap the `SearchInput` and
     * `SearchButton` in this component for consistent styling:
     *
     * ```tsx
     * <form target="/search" method="get">
     *   <SiteHeader.SearchField>
     *     <SiteHeader.SearchInput name="q" placeholder="Find stuff" />
     *     <SiteHeader.SearchButton />
     *   </SiteHeader.SearchField>
     * </form>
     * ```
     */
    SearchField
  }
)

/**
 * Renders the "City and County of San Francisco" lockup with responsive text
 * sizes.
 */
function CCSFLockup() {
  return (
    <div className="flex flex-col sm:gap-4 md:gap-8 lg:gap-[10px] leading-[100%] *:whitespace-nowrap lg:pl-12">
      <div className="font-sans font-light text-[12px] md:text-[16px] lg:text-[14px]">
        City and County of
      </div>
      <div className="font-slab font-semibold text-[16px] sm:text-[18px] md:text-[24px] lg:text-[32px]">
        San Francisco
      </div>
    </div>
  )
}

type MenuState = { open: boolean }

type MenuButtonProps = Omit<ComponentProps<typeof MenuSummary>, 'children'> & {
  children?: ReactNode | ((state: MenuState) => ReactNode)
}

/**
 * Renders the `<summary>` that opens and closes a `SiteHeader.Menu`. `children`
 * may be a function that receives the menu context (`{ open: boolean }`) to
 * render a dynamic label.
 */
function MenuButton({ children, ...rest }: MenuButtonProps) {
  const state = useContext(MenuContext)
  return (
    <MenuSummary {...rest}>
      {typeof children === 'function' ? children(state) : children}
    </MenuSummary>
  )
}

function MenuToggleButton({
  children,
  ...rest
}: Omit<ComponentProps<typeof MenuSummary>, 'children'> & {
  children?: ReactNode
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

/**
 * An icon with component that switches between Icon* classes depending on its
 * `open` prop. The default icons are up and down chevrons; override them with
 * the `iconOpen` and `iconClosed` component props.
 */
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

function SearchMenu({ children }: PropsWithChildren) {
  const form = children || <SearchForm />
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

function SearchMenuButton() {
  const { open } = useContext(MenuContext)
  const strings = useContext(StringsContext)

  return (
    <SiteHeader.MenuButton
      aria-label={strings.searchMenuLabel}
      className="flex items-center"
    >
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

function SearchInput(props: ComponentProps<typeof StyledSearch>) {
  const strings = useContext(StringsContext)
  return <StyledSearch aria-label={strings.searchInputLabel} {...props} />
}

function SearchForm(props: ComponentProps<'form'>) {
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
                  className="font-semibold text-[10px] leading-[1.5]"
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
        <div id={id} className={`${largeHeadingClasses} mr-auto`}>
          {heading}
        </div>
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
