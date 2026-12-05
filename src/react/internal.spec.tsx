import { getDisplayName, isValidDisplayName } from './internal'

describe('isValidDisplayName()', () => {
  it.each(['A', 'Button', 'IconX', 'Button.Secondary', 'Button.Primary.Icon'])(
    'accepts %s',
    (displayName) => {
      expect(isValidDisplayName(displayName)).toBe(true)
    }
  )

  it.each([
    ['foo', 'not PascalCase'],
    ['Foo.bar', 'subcomponent not PascalCase'],
    ['Foo_bar', 'no underscores'],
    ['Foo1', 'no numbers'],
    ['ALLCAPS', 'no all-uppercase']
  ])('rejects %s (%s)', (displayName) => {
    expect(isValidDisplayName(displayName)).toBe(false)
  })
})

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
