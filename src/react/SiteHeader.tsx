import type { ComponentProps, PropsWithChildren, ReactNode } from 'react'
import { memo } from 'react'
import { Container } from './Container'
import {
  IconChevronDown,
  IconChevronUp,
  IconHamburger,
  IconSearch
} from './icons'
import type { ClassifiableElement } from './utils'
import { classed, classify } from './utils'

const Header = classed('header', {
  base: 'bg-primary700 text-white relative'
})

type SiteHeaderProps = ComponentProps<typeof Header> & {
  citySeal?: ClassifiableElement | null
  href?: string
  languageMenu?: ReactNode
}

const MenuSummary = classed(
  'summary',
  'font-bold text-[12px] leading-20',
  'flex items-center gap-[6px] py-12 px-16',
  'focus:rounded-4 focus:ring-[3px] focus:ring-white'
)

const MenuContent = classed(
  'div',
  'absolute top-full left-0 w-full p-20 flex flex-col gap-12',
  'bg-neutral50 text-black',
  'md:left-auto md:w-auto md:top-auto'
)

const MenuItem = classed('a', 'block text-primary600')

const Wrapper = classed(
  'div',
  'flex items-stretch gap-[10px] md:gap-12 lg:gap-20 lg:py-12'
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
          <Wrapper>
            <a
              className="hidden self-center sm:block size-[42px] md:size-[48px] lg:size-[112px] shrink-0"
              href={href}
            >
              {classify(
                citySeal || <div className="bg-white rounded-full" />,
                'w-full aspect-square'
              )}
            </a>
            <div
              className={[
                // 'border-dotted border-1 border-accent400',
                'basis-full flex flex-wrap items-stretch justify-end',
                'self-center lg:self-start'
              ].join(' ')}
            >
              <a className="block self-center mr-auto" href={href}>
                <CCSFLockup />
              </a>
              {children}
            </div>
          </Wrapper>
        </Container>
      </Header>
    )
  },
  {
    displayName: 'SiteHeader',
    LanguageMenu,
    LinkMenu,
    MenuItem,
    SearchMenu
  }
)

const CCSFLockup = memo(function CCSFLockup() {
  return (
    <div className="leading-[1] whitespace-nowrap">
      <div className="font-sans font-medium text-[12px] md:text-[16px] lg:text-[14px] lg:leading-[24px]">
        City &amp; County of
      </div>
      <div className="font-slab font-bold text-[18px] md:text-[24px] lg:text-[32px] lg:leading-[34px]">
        San Francisco
      </div>
    </div>
  )
})

type LanguageMenuProps = {
  lang: string
  languageName: string
  children: ReactNode
}

const MenuWrapper = classed('div', 'lg:py-0 flex items-center')

function LanguageMenu({ lang, languageName, children }: LanguageMenuProps) {
  return (
    <MenuWrapper>
      <details className="group">
        <MenuSummary lang={lang}>
          {languageName}
          <IconChevronDown className="size-8 group-open:hidden" />
          <IconChevronUp className="size-8 hidden group-open:block" />
        </MenuSummary>
        <MenuContent>{children}</MenuContent>
      </details>
    </MenuWrapper>
  )
}

type SearchProps = ComponentProps<'form'> & {
  inputName?: string
}

function SearchMenu() {
  return (
    <MenuWrapper>
      <details className="group lg:hidden">
        <MenuSummary>
          <IconSearch aria-label="Search" className="size-[24px]" />
        </MenuSummary>
        <MenuContent>
          <SearchForm />
        </MenuContent>
      </details>
      <div className="hidden lg:block">
        <SearchForm />
      </div>
    </MenuWrapper>
  )
}

function SearchForm({ inputName, ...rest }: SearchProps) {
  return (
    <form {...rest}>
      <div className="flex w-full items-stretch">
        <input
          className="appearance-none bg-white rounded-4 rounded-r-0 p-8 basis-full"
          type="search"
          name={inputName || 'query'}
          placeholder="Search"
        />
        <button className="appearance-none bg-primary100 text-primary700 rounded-4 rounded-l-0 p-8 flex items-center justify-center shrink-0">
          <IconSearch className="size-20" />
        </button>
      </div>
    </form>
  )
}

function LinkMenu({ children }: PropsWithChildren) {
  return (
    <MenuWrapper className="lg:basis-full border-solid border-white border-opacity-30 lg:border-t-1 lg:pt-[10px] lg:mt-12 lg:col-span-full">
      <details className="group lg:hidden">
        <MenuSummary>
          <div className="flex flex-col items-center">
            <IconHamburger className="size-[24px]" />
            <div className="font-bold text-[10px] leading-[1.5]">Menu</div>
          </div>
        </MenuSummary>
        <MenuContent>{children}</MenuContent>
      </details>
      <div className="hidden lg:block">{children}</div>
    </MenuWrapper>
  )
}
