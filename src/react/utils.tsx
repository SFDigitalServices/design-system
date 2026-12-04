import { createClassed } from '@tw-classed/react'
import type { ComponentProps, ElementType, ReactElement } from 'react'
import { cloneElement } from 'react'
import type { ClassNameValue } from 'tailwind-merge'
import { extendTailwindMerge } from 'tailwind-merge'
import { fontSize } from '../theme/typography'

const twMerge = extendTailwindMerge({
  classGroups: {
    'font-size': [
      {
        /**
         * This tells tailwind-merge to preserve (_not_ to merge) our `fontSize`
         * theme identifiers, which share the `text-` utility class prefix with
         * Tailwind's `text-{color}` utilities. Without this, tailwind-merge
         * merges classes like `text-black` (color) with `text-small`
         * (font-size), and whichever is specified last wins.
         */
        text: Object.keys(fontSize)
      }
    ]
  }
})

export const { classed } = createClassed({
  merger: twMerge
})

export const classes = twMerge

export type ClassifiableElement = ReactElement<{ className?: string }>

/**
 * Add classes to a JSX element. This is the element equivalent of classes() and
 * classed() that lets components accept arbitrary _rendered_ components without
 * caring about their implementation. For instance, a component that styles an
 * image rendered with <img>, next/image's <Image> component, or even <svg>
 * would look like:
 *
 * ```tsx
 * import { classify, type ClassifiableElement } from '@sfgov/design-system'
 * type Props = {
 *   image: ClassifiableElement
 * }
 * function Component({ image }: Props) {
 *   return (
 *     <div className="relative aspect-square">
 *       {classify(image, 'absolute object-contain object-center')}
 *     </div>
 *   )
 * }
 * ```
 *
 * Then you'd render it with:
 *
 * ```tsx
 * <Component image={<img src="foo.jpg" />} />
 * ```
 *
 * This means that you don't have to overload your component with image props
 * or get involved in the rendering of the image itself.
 */
export function classify(
  element: ClassifiableElement,
  ...classNames: ClassNameValue[]
) {
  if (!classNames.flat().some(Boolean)) {
    return element
  }
  // eslint-disable-next-line @eslint-react/no-clone-element
  return cloneElement(element, {
    className: classes(element.props.className, ...classNames)
  })
}

/**
 * Create a component that renders the provided component with default props,
 * which may be overridden. If a `displayName` is omitted in the third argument,
 * the new component will inherit the name of the provided one.
 */
export function withDefaultProps<
  T extends ElementType,
  Defaults extends Partial<ComponentProps<T>>
>(Component: T, defaults: Defaults, displayName?: string) {
  // ElementType<any> lets us spread props without casting
  const Element: ElementType = Component
  return withDisplayName(function WithDefaultProps(
    // the new component may omit the defaults, so we can be more lax here
    props: Omit<ComponentProps<T>, keyof Defaults> & Partial<Defaults>
  ) {
    return <Element {...defaults} {...props} />
  }, displayName || getDisplayName(Component))
}

/**
 * Create a new component that _always_ receives the provided props. The new
 * component's props type omits keys of the fixed props. If a `displayName` is
 * omitted in the third argument, the new component will inherit the name of the
 * provided one.
 */
export function withFixedProps<
  T extends ElementType,
  Fixed extends Partial<ComponentProps<T>>
>(Component: T, fixed: Fixed, displayName?: string) {
  const Element: ElementType = Component
  return withDisplayName(function WithFixedProps(
    props: Omit<ComponentProps<T>, keyof Fixed>
  ) {
    return <Element {...props} {...fixed} />
  },
  displayName || getDisplayName(Component))
}

/**
 * Set the `displayName` of a React component and return it. This is
 * particularly important for components created with {@link classed} because
 * the default displayName that @tw-classed/react gives them is
 * `TwComponent(tag)`. A component's `displayName` is used in both browser-based
 * React dev tools and in Storybook code displays, so it should be meaningful.
 *
 * ```ts
 * // displayNameTwComponent(span)
 * const Bad = classed('span', 'text-black')
 * // displayName: BlackText
 * const BlackText = withDisplayName(classed('span', 'text-black'), 'BlackText')
 * ```
 */
export function withDisplayName<T extends object>(
  Component: T,
  displayName: string
) {
  if (!isValidDisplayName(displayName)) {
    throw new Error(
      `Invalid displayName "${displayName}": use PascalCase or PascalCase.Subcomponent`
    )
  }
  return Object.assign(Component, { displayName })
}

const PASCAL_CASE = /^[A-Z][a-zA-Z]*$/

/**
 * Returns true if the provided string is PascalCase or dot-separated PascalCase
 * (e.g. `FooBar.Baz`).
 */
export function isValidDisplayName(displayName: string): boolean {
  // empty and all uppercase don't need a regex test
  if (
    !displayName ||
    // single-character names are okay
    (displayName.length > 1 && displayName.toUpperCase() === displayName)
  ) {
    return false
  }
  return displayName.includes('.')
    ? displayName.split('.').every(isValidDisplayName)
    : PASCAL_CASE.test(displayName)
}

function getDisplayName(Component: ElementType) {
  return typeof Component === 'string'
    ? pascalCaseWord(Component)
    : Component.displayName || Component.name
}

function pascalCaseWord(word: string) {
  return word
    .split('-')
    .map((word) => {
      return word.charAt(0).toUpperCase() + word.substring(1).toLowerCase()
    })
    .join('')
}
