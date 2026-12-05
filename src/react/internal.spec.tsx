import { getDisplayName } from './internal'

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

  describe('HTML element names', () => {
    it.each<[keyof JSX.IntrinsicElements, string]>([
      ['a', 'A'],
      ['button', 'Button']
    ])('%s -> %s', (name, displayName) => {
      expect(getDisplayName(name)).toBe(displayName)
    })
  })
})
