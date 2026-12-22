import { classed, withDisplayName } from '#src/react'
import type { ButtonProps } from '#src/react/Button'
import { Button } from '#src/react/Button'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentType } from 'react'
import { iconComponentInput, withContainer } from '../helpers'
import { disableArgTypes } from '../utils'

type ButtonVariant = NonNullable<ButtonProps['variant']>
type ButtonSize = NonNullable<ButtonProps['size']>

const ALL_VARIANTS: Array<ButtonVariant> = ['primary', 'secondary', 'tertiary']

type ButtonArgs = {
  variant?: ButtonVariant
  size?: ButtonSize
  label: string
  icon?: ComponentType<JSX.IntrinsicElements['svg']>
  iconPosition?: 'left' | 'right'
}

const meta: Meta<ButtonArgs> = {
  title: 'React/Button',
  args: {
    label: 'Button'
  },
  argTypes: {
    label: {
      name: 'Label'
    },
    variant: {
      name: 'Variant',
      control: 'select',
      options: ALL_VARIANTS
    },
    size: {
      name: 'Size',
      control: 'select',
      options: ['', 'large'] as ButtonSize[]
    }
  },
  render({ label, variant }) {
    const props: Partial<ButtonProps> = { children: label, variant }
    return (
      <div className="space-y-16">
        <div>
          <Button {...props} />
        </div>
        <div>
          A button with some text next to it: <Button {...props} /> and some
          other text
        </div>
        <div>
          And a block button:
          <Button {...props} block />
        </div>
      </div>
    )
  },
  decorators: [withContainer()]
}

export default meta

type ButtonStory = StoryObj<typeof meta>

const TD = withDisplayName(classed('td', 'p-8 text-center'), 'td')
const TH = withDisplayName(classed('th', 'p-8 text-center font-medium'), 'th')

export const AllVariants: ButtonStory = {
  argTypes: {
    ...disableArgTypes('variant'),
    icon: {
      name: 'Icon',
      ...iconComponentInput()
    },
    iconPosition: {
      name: 'Icon position',
      type: 'string',
      control: 'select',
      options: ['left', 'right'],
      if: {
        arg: 'icon',
        truthy: true
      }
    }
  },
  parameters: {
    pseudo: {
      hover: '.hover',
      focusVisible: '.focus-visible',
      active: '.active'
    }
  },
  render({ label, size, icon: Icon, iconPosition }) {
    const props: Partial<ButtonProps> = { children: label, size }
    if (Icon) {
      const icon = <Icon className="size-20" />
      props.children = (
        <>
          {iconPosition === 'right' ? null : icon}
          {label ? <span>{label}</span> : null}
          {iconPosition === 'right' ? icon : null}
        </>
      )
    }
    return (
      <table>
        <thead>
          <tr>
            <TH className="text-left">State</TH>
            <TH colSpan={ALL_VARIANTS.length}>Variant</TH>
          </tr>
          <tr>
            <TH role="presentation" />
            {ALL_VARIANTS.map((variant) => (
              <TH key={variant}>
                <code>{variant}</code>
              </TH>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            '',
            'hover',
            'focus-visible',
            'hover focus-visible',
            'disabled'
          ].map((state) => (
            <tr key={state}>
              <TH scope="row" className="text-left">
                <code>
                  {state
                    ? state
                        .split(' ')
                        .map((s) => `:${s}`)
                        .join('')
                    : 'initial'}
                </code>
              </TH>
              {ALL_VARIANTS.map((variant) => (
                <TD key={variant} className="p-16">
                  <Button
                    variant={variant}
                    className={state}
                    disabled={state === 'disabled'}
                    {...props}
                  />
                </TD>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    )
  }
}

export const Primary: ButtonStory = {
  args: {
    variant: 'primary'
  },
  argTypes: disableArgTypes('variant')
}

export const Secondary: ButtonStory = {
  args: {
    variant: 'secondary'
  },
  argTypes: disableArgTypes('variant')
}

export const Tertiary: ButtonStory = {
  args: {
    variant: 'tertiary'
  },
  argTypes: disableArgTypes('variant')
}

// export const Link: ButtonStory = {
//   args: {
//     variant: 'link'
//   }
// }

// export const LinkTag: ButtonStory = {
//   args: {
//     // @ts-expect-error as isn't in the literal typed props
//     as: 'a',
//     href: '#',
//     variant: 'link'
//   }
// }
