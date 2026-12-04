import { render, screen } from '@testing-library/react'
import {
  classed,
  classes,
  classify,
  isValidDisplayName,
  withDisplayName
} from './utils'

const H1 = classed('h1', 'foo bar', 'baz')
const H2 = jest.fn((props) => <h2 {...props} />)
const H2B = classed(H2, 'foo')

describe('classed()', () => {
  it('returns a component that renders an element', () => {
    render(<H1>Hi</H1>)
    const heading = screen.getByRole('heading', { name: 'Hi' })
    expect(heading).toBeInTheDocument()
    expect(heading.tagName).toBe('H1')
    expect(heading).toHaveClass('foo', 'bar', 'baz')
  })

  it('renders a component that renders another component', () => {
    render(
      <H2B data-foo="bar" className="x">
        test
      </H2B>
    )
    const heading = screen.getByRole('heading', { name: 'test' })
    expect(heading).toBeInTheDocument()
    expect(heading).toHaveAttribute('data-foo', 'bar')
    expect(heading.tagName).toBe('H2')
    expect(heading).toHaveClass('foo', 'x')
  })
})

describe('classes()', () => {
  it('works', () => {
    expect(classes('a', 'b')).toEqual('a b')
    expect(classes('a', 'b', ['c', 'd'])).toEqual('a b c d')
  })

  it('merges tailwind utilities', () => {
    expect(classes('bg-white', 'bg-black')).toEqual('bg-black')
    expect(classes('text-white', 'text-black')).toEqual('text-black')
  })

  it('does not override typography text-* utilities', () => {
    expect(classes('text-black', 'text-small')).toEqual('text-black text-small')
    expect(classes('text-body', 'text-primary600')).toEqual(
      'text-body text-primary600'
    )
  })
})

describe('classify()', () => {
  it('merges classes', () => {
    const input = <hr className="m-0" />
    const output = classify(input, 'm-8')
    expect(output.props.className).toEqual('m-8')
  })

  it('returns the element unchanged if no classes are provided', () => {
    const input = <hr className="m-0" />
    expect(classify(input, [''])).toEqual(input)
  })
})

describe('withDisplayName()', () => {
  it('sets displayName', () => {
    const Component = function () {
      return <></>
    }
    const X = withDisplayName(Component, 'Named')
    expect(X).toHaveDisplayName('Named')
  })

  it('throws on invalid displayName', () => {
    expect(() => withDisplayName(function () {}, 'x')).toThrow(
      /Invalid displayName "x"/
    )
  })
})

describe('isValidDisplayName()', () => {
  it.each(['Button', 'IconX', 'Button.Secondary', 'Button.Primary.Icon'])(
    'accepts %s',
    (displayName) => {
      expect(isValidDisplayName(displayName)).toBe(true)
    }
  )

  it.each([
    ['F', 'single letter'],
    ['foo', 'not PascalCase'],
    ['Foo.bar', 'subcomponent not PascalCase'],
    ['Foo_bar', 'no underscores'],
    ['Foo1', 'no numbers'],
    ['ALLCAPS', 'no all-uppercase']
  ])('rejects %s (%s)', (displayName) => {
    expect(isValidDisplayName(displayName)).toBe(false)
  })
})
