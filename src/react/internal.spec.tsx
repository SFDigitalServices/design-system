import { memo } from 'react'
import { getDisplayName } from './internal'
import { withDisplayName } from './utils'

describe('getDisplayName()', () => {
  it('gets displayName', () => {
    expect(
      getDisplayName(
        Object.assign(
          function Foo() {
            return <a>yo</a>
          },
          {
            displayName: 'Yo'
          }
        )
      )
    ).toBe('Yo')
  })

  it('uses the function name if no displayName is set', () => {
    expect(
      getDisplayName(function Foo() {
        return <a>yo</a>
      })
    ).toBe('Foo')
  })

  it('returns UnknownComponent for anonymous functions', () => {
    expect(
      getDisplayName(function () {
        return <>hello</>
      })
    ).toBe('UnknownComponent')
    expect(getDisplayName(() => <>hi</>)).toBe('UnknownComponent')
  })

  it('returns UnknownComponent for memoized components', () => {
    expect(
      getDisplayName(
        memo(function Derp() {
          return <>hi</>
        })
      )
    ).toBe('UnknownComponent')
  })

  it('can assign displayName to memoized components', () => {
    const Component = withDisplayName(
      memo(function Derp() {
        return <>hi</>
      }),
      'Memoized'
    )
    expect(getDisplayName(Component)).toBe('Memoized')
  })

  describe('HTML element names', () => {
    it.each<[keyof JSX.IntrinsicElements, string]>([
      ['a', 'A'],
      ['button', 'Button']
    ])('%s -> %s', (name, displayName) => {
      expect(getDisplayName(name)).toBe(displayName)
    })
  })
})
