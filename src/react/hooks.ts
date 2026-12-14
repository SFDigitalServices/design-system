import { useCallback, useSyncExternalStore } from 'react'
import { breakpoints } from '../tokens'

type Breakpoint = keyof typeof breakpoints

/**
 * Returns `true` if the viewport has a min-width of the given breakpoint size,
 * otherwise `false` (or `undefined` if server-rendered). Typically you'll use
 * this to switch between small and large ("desktop") viewports:
 *
 * ```ts
 * const large = useBreakpoint('lg')
 * ```
 *
 * The optional second parameter names a max breakpoint to constrain the media
 * query. For instance, if you only to return true for "tablet" widths, use:
 *
 * ```ts
 * const tablet = useBreakpoint('md', 'lg')
 * ```
 */
export function useBreakpoint(min: Breakpoint, max?: Breakpoint) {
  const minWidth = getBreakpoint(min)
  if (max) {
    const maxWidth = getBreakpoint(max)
    return useMatchMedia(
      `screen and (min-width: ${minWidth}) and (max-width: ${maxWidth})`
    )
  }
  return useMatchMedia(`screen and (min-width: ${minWidth})`)
}

/**
 * Returns `true` when the window matches the given media query, `false` if it
 * doesn't, and `undefined` if we're rendering server-side. Use this if you
 * want to conditionally render depending on whether a media query matches.
 *
 * @see http://react.dev/reference/react/useSyncExternalStore
 */
export function useMatchMedia(query: string) {
  return useSyncExternalStore(
    // useCallback() avoids creating a new subscriber for the same query
    useCallback(
      function subscribe(onChange) {
        const media = window.matchMedia(query)
        media.addEventListener('change', onChange)
        return () => media.removeEventListener('change', onChange)
      },
      [query]
    ),
    // client value
    () => window.matchMedia(query).matches,
    // server value: undefined
    () => undefined
  )
}

function getBreakpoint(name: Breakpoint) {
  if (!breakpoints[name]) {
    throw new Error(`No such breakpoint: "${name}"`)
  }
  return breakpoints[name].value
}
