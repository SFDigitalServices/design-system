import { createClassed } from '@tw-classed/react'
import type {
  ComponentPropsWithoutRef,
  ComponentType,
  ElementRef,
  ElementType,
  ReactElement
} from 'react'
import { cloneElement, forwardRef } from 'react'
import type { ClassNameValue } from 'tailwind-merge'
import { extendTailwindMerge } from 'tailwind-merge'
import { fontSize } from '../theme/typography'
import { getDisplayName } from './internal'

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
  Defaults extends Partial<ComponentPropsWithoutRef<T>>
>(Component: T, defaults: Defaults, displayName?: string) {
  // ElementType<any> lets us spread props without casting
  const Element: ElementType = Component
  return withDisplayName(
    // React 18 function components don't receive `ref` as a prop
    forwardRef<
      ElementRef<T>,
      /**
       * The new component may omit the defaults, so we can be more lax here.
       * This omits the default props then adds them back in as optional, so if
       * you pass a required prop as a default, it becomes optional.
       */
      Omit<ComponentPropsWithoutRef<T>, keyof Defaults> &
        Partial<ComponentPropsWithoutRef<T>>
    >(function WithDefaultProps(props, ref) {
      return <Element {...defaults} {...props} ref={ref} />
    }),
    displayName || getDisplayName(Component)
  )
}

/**
 * Create a new component that _always_ receives the provided props. The new
 * component's props type omits keys of the fixed props. If a `displayName` is
 * omitted in the third argument, the new component will inherit the name of the
 * provided one.
 */
export function withFixedProps<
  T extends ElementType,
  Fixed extends Partial<ComponentPropsWithoutRef<T>>
>(Component: T, fixed: Fixed, displayName?: string) {
  const Element: ElementType = Component
  return withDisplayName(
    forwardRef<ElementRef<T>, Omit<ComponentPropsWithoutRef<T>, keyof Fixed>>(
      function WithFixedProps(props, ref) {
        return <Element {...props} {...fixed} ref={ref} />
      }
    ),
    displayName || getDisplayName(Component)
  )
}

type WithDisplayName<T extends object> = T & { displayName: string }

/**
 * Set the `displayName` of a React component and return it. This is
 * particularly important for components created with {@link classed} because
 * the default displayName that @tw-classed/react gives them is
 * `TwComponent(tag)`. A component's `displayName` is used in both browser-based
 * React dev tools and in Storybook code displays, so it should be meaningful.
 *
 * ```ts
 * // displayName: TwComponent(span)
 * const Bad = classed('span', 'text-black')
 * // displayName: BlackText
 * const Good = withDisplayName(classed('span', 'text-black'), 'BlackText')
 * ```
 */
export function withDisplayName<T extends object>(
  Component: T,
  displayName: string
): WithDisplayName<T> {
  return Object.assign(Component, { displayName })
}

/**
 * Assign component properties using a mapping of subcomponents, and give each a
 * `displayName` in the form `Parent.Child` where `Parent` is the name of the
 * provided component (either provided or determined by {@link getDisplayName})
 * and `Child` is _always_ the name of the subcomponent property. This makes it
 * easy to create compound components with {@link classed}, e.g.
 *
 * ```tsx
 * export const Figure = withSubcomponents(
 *   classed('figure', '...'),
 *   {
 *     Caption: classed('figcaption', '...')
 *   },
 *   'Figure'
 * )
 * // used like so:
 * const figure = (
 *   <Figure>
 *     <img src="cool.png" />
 *     <Figure.Caption>so cool</Figure.Caption>
 *   </Figure>
 * )
 * ```
 */
export function withSubcomponents<
  T extends object,
  Sub extends Record<string, ComponentType>
>(Component: T, subcomponents: Sub, displayName?: string) {
  if (!displayName) displayName = getDisplayName(Component as ComponentType)
  return Object.assign(Component, {
    displayName,
    ...Object.fromEntries(
      Object.entries(subcomponents).map(([key, Sub]) => [
        key,
        withDisplayName(Sub, `${displayName}.${key}`)
      ])
    )
  }) as WithDisplayName<T> & { displayName: string } & {
    [key in keyof Sub]: WithDisplayName<Sub[key]>
  }
}
