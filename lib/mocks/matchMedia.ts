import { jest } from '@jest/globals'

type MatchMedia = typeof window.matchMedia
type MatchesListener = (arg: { matches: string }) => void

export function mockMatchMedia(matches = false) {
  const listeners = new Set<MatchesListener>()

  const addEventListener = jest.fn(
    (eventName: string, listener: MatchesListener) => {
      if (eventName === 'change') listeners.add(listener)
    }
  )

  const removeEventListener = jest.fn(
    (eventName: string, listener: MatchesListener) => {
      if (eventName === 'change') listeners.delete(listener)
    }
  )

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(() => ({
      matches,
      media: '',
      onchange: null,
      addEventListener,
      removeEventListener,
      dispatchEvent: jest.fn()
    }))
  })

  return {
    change(nextMatches: string) {
      window.matchMedia = jest.fn().mockImplementation(() => ({
        matches: nextMatches,
        media: '',
        onchange: null,
        addEventListener,
        removeEventListener,
        dispatchEvent: jest.fn()
      })) as MatchMedia

      listeners.forEach((listener) => listener({ matches: nextMatches }))
    },
    addEventListener,
    removeEventListener,
    listenerCount() {
      return listeners.size
    }
  }
}
