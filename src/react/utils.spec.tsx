import { render, screen } from '@testing-library/react'
import type { ComponentProps } from 'react'
import {
  classed,
  classes,
  classify,
  withDefaultProps,
  withDisplayName,
  withFixedProps,
  withSubcomponents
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
})

describe('withDefaultProps()', () => {
  describe('HTML elements', () => {
    const Link = withDefaultProps('a', { href: '#' }, 'Link')

    it('uses the provided displayName', () => {
      expect(Link).toHaveDisplayName('Link')
    })

    it('uses the element name in PascalCase if none is provided', () => {
      expect(withDefaultProps('a', { href: 'yo' })).toHaveDisplayName('A')
    })

    it('sets the default props', () => {
      render(<Link>hello</Link>)
      const link = screen.getByRole('link')
      expect(link).toHaveAttribute('href', '#')
    })

    it('allows overrides', () => {
      render(<Link href="yo">hello</Link>)
      const link = screen.getByRole('link')
      expect(link).toHaveAttribute('href', 'yo')
    })
  })

  describe('Components', () => {
    const BaseButton = withDisplayName(
      classed('button', {
        variants: {
          variant: {
            blue: 'bg-primary500',
            red: 'bg-accent500'
          }
        }
      }),
      'Button'
    )

    const Button = withDefaultProps(BaseButton, { variant: 'blue' })

    it('inherits displayName by default', () => {
      expect(Button).toHaveDisplayName('Button')
    })

    it('uses the provided displayName', () => {
      const BetterButton = withDefaultProps(
        BaseButton,
        { variant: 'red' },
        'BetterButton'
      )
      expect(BetterButton).toHaveDisplayName('BetterButton')
    })

    it('uses the function name if no displayName is provided', () => {
      const Component = withDefaultProps(
        function Foo(props: ComponentProps<'a'>) {
          return <a {...props} />
        },
        {
          href: 'yo'
        }
      )
      expect(Component).toHaveDisplayName('Foo')
    })

    it('makes required props optional', () => {
      function RequiredHref(props: { href: string }) {
        return <a {...props}>link</a>
      }
      const Link = withDefaultProps(RequiredHref, { href: '#' })
      // FIXME: why doesn't ts flag children as invalid here?
      render(<Link>hi</Link>)
    })

    it('applies default props', () => {
      render(<Button>click</Button>)
      expect(screen.getByRole('button')).toHaveClass('bg-primary500')
    })
  })
})

describe('withFixedProps()', () => {
  describe('HTML elements', () => {
    const Link = withFixedProps('a', { href: '#' }, 'Link')

    it('uses the element name as displayName by default', () => {
      expect(withFixedProps('button', { name: 'yo' })).toHaveDisplayName(
        'Button'
      )
    })

    it('sets the provided displayName', () => {
      expect(Link).toHaveDisplayName('Link')
    })

    it('always sets fixed props', () => {
      const { rerender } = render(<Link>hello</Link>)
      expect(screen.getByRole('link')).toHaveAttribute('href', '#')
      // @ts-expect-error not allowed
      rerender(<Link href="x">hello</Link>)
      expect(screen.getByRole('link')).toHaveAttribute('href', '#')
    })
  })

  describe('Components', () => {
    const Button = withDisplayName(
      classed('button', {
        variants: {
          cool: {
            true: 'bg-black text-white',
            false: 'bg-white text-black'
          }
        }
      }),
      'Button'
    )

    const CoolButton = withFixedProps(Button, { cool: true })

    it('inherts displayName by default', () => {
      expect(CoolButton).toHaveDisplayName('Button')
    })

    it('uses the provided displayName', () => {
      const UncoolButton = withFixedProps(Button, { cool: false }, 'Uncool')
      expect(UncoolButton).toHaveDisplayName('Uncool')
    })
  })
})

describe('withSubcomponents()', () => {
  it('sets displayName on all subcomponents', () => {
    const Component = withSubcomponents(
      function () {
        return <>foo</>
      },
      {
        Bar: function $Bar() {
          return <>bar</>
        },
        Baz: () => <>baz</>
      },
      'Foo'
    )
    expect(Component).toHaveDisplayName('Foo')
    expect(Component.Bar).toHaveDisplayName('Foo.Bar')
    expect(Component.Baz).toHaveDisplayName('Foo.Baz')
  })

  it('gets the displayName if none is provided', () => {
    const Component = withSubcomponents(
      function Foo() {
        return <>foo</>
      },
      {
        Bar: function $Bar() {
          return <>bar</>
        },
        Baz: () => <>baz</>
      }
    )
    expect(Component).toHaveDisplayName('Foo')
    expect(Component.Bar).toHaveDisplayName('Foo.Bar')
    expect(Component.Baz).toHaveDisplayName('Foo.Baz')
  })
})
