import { act, renderHook } from '@testing-library/react'
import { TextDecoder, TextEncoder } from 'util'
import { mockMatchMedia } from '../../lib/mocks/matchMedia'
import { useBreakpoint, useMatchMedia } from './hooks'

afterEach(() => {
  mockMatchMedia(false)
})

describe('useMatchMedia()', () => {
  it.each([true, false])('returns matches: %s', (matches) => {
    mockMatchMedia(matches)
    const { result } = renderHook(() => useMatchMedia('screen'))
    expect(result.current).toBe(matches)
  })

  it('queries with the given media query', () => {
    mockMatchMedia(false)
    renderHook(() => useMatchMedia('(min-width: 10px)'))
    expect(window.matchMedia).toHaveBeenCalledWith('(min-width: 10px)')
  })

  it('updates when the media query changes', () => {
    const media = mockMatchMedia(false)
    const { result } = renderHook(() => useMatchMedia('screen'))
    expect(result.current).toBe(false)

    // the mock's change() takes a string; any non-empty one is truthy
    act(() => media.change('true'))
    expect(result.current).toBeTruthy()

    act(() => media.change(''))
    expect(result.current).toBeFalsy()
  })

  it('subscribes on mount and unsubscribes on unmount', () => {
    const media = mockMatchMedia(false)
    const { unmount } = renderHook(() => useMatchMedia('screen'))
    expect(media.listenerCount()).toBe(1)
    unmount()
    expect(media.listenerCount()).toBe(0)
  })

  it('does not resubscribe when re-rendered with the same query', () => {
    const media = mockMatchMedia(false)
    const { rerender } = renderHook(() => useMatchMedia('screen'))
    rerender()
    rerender()
    expect(media.addEventListener).toHaveBeenCalledTimes(1)
  })

  it('resubscribes when the query changes', () => {
    const media = mockMatchMedia(false)
    const { rerender } = renderHook(({ query }) => useMatchMedia(query), {
      initialProps: { query: 'screen' }
    })
    rerender({ query: 'print' })
    expect(media.addEventListener).toHaveBeenCalledTimes(2)
    expect(media.removeEventListener).toHaveBeenCalledTimes(1)
    expect(media.listenerCount()).toBe(1)
  })

  it('returns undefined when rendered on the server', async () => {
    // jsdom lacks TextEncoder, which react-dom/server needs when it loads
    Object.assign(globalThis, { TextEncoder, TextDecoder })
    const { renderToString } = await import('react-dom/server')
    let value: boolean | undefined = true
    function Component() {
      value = useMatchMedia('screen')
      return null
    }
    renderToString(<Component />)
    expect(value).toBeUndefined()
  })
})

describe('useBreakpoint()', () => {
  it('queries the min-width of the breakpoint', () => {
    mockMatchMedia(false)
    renderHook(() => useBreakpoint('lg'))
    expect(window.matchMedia).toHaveBeenCalledWith(
      'screen and (min-width: 1024px)'
    )
  })

  it('queries a range when given a max breakpoint', () => {
    mockMatchMedia(false)
    renderHook(() => useBreakpoint('md', 'lg'))
    expect(window.matchMedia).toHaveBeenCalledWith(
      'screen and (min-width: 768px) and (max-width: 1024px)'
    )
  })

  it.each([true, false])('returns matches: %s', (matches) => {
    mockMatchMedia(matches)
    const { result } = renderHook(() => useBreakpoint('sm'))
    expect(result.current).toBe(matches)
  })

  it('throws for an unknown breakpoint', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => {})
    // @ts-expect-error not a real breakpoint
    expect(() => renderHook(() => useBreakpoint('huge'))).toThrow(
      'No such breakpoint: "huge"'
    )
    error.mockRestore()
  })

  it('throws for an unknown max breakpoint', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => {})
    // @ts-expect-error not a real breakpoint
    expect(() => renderHook(() => useBreakpoint('md', 'huge'))).toThrow(
      'No such breakpoint: "huge"'
    )
    error.mockRestore()
  })
})
