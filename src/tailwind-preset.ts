import containerQueries from '@tailwindcss/container-queries'
import ariaAttributes from '@thoughtbot/tailwindcss-aria-attributes'
import { parse } from 'postcss'
import { objectify } from 'postcss-js'
import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'
import theme from './theme'

import Button from './css/components/Button.css'
import Container from './css/components/Container.css'
import Grid from './css/components/Grid.css'
import Spotlight from './css/components/Spotlight.css'

const COMPONENT_CSS = [Button, Container, Grid, Spotlight]

// Keep in sync with the [data-theme] values in src/css/colors.css.
const THEMES = ['blue', 'teal', 'orange', 'green', 'pink', 'brown', 'red']

const preset: Partial<Config> = {
  theme,
  plugins: [
    containerQueries,
    ariaAttributes,
    plugin(
      ({ addComponents, addUtilities, addVariant, matchVariant, theme }) => {
        addVariant('link', '& a')

        for (const componentCss of COMPONENT_CSS) {
          addComponents(objectify(parse(componentCss)))
        }

        addUtilities({
          '.outline-focus': {
            outlineStyle: 'solid',
            outlineColor: theme<string>('colors.primary500'),
            outlineWidth: '3px',
            outlineOffset: '4px'
          }
        })
        addUtilities({
          '.appearance-none': {
            appearance: 'none',
            '-webkit-appearance': 'none',
            '-moz-appearance': 'none'
          },
          // TODO: deprecate by making this part of <Checkbox>
          '.check-shadow-inner': {
            'box-shadow': `inset -.005rem -.005rem 0 .45rem ${theme<string>(
              'colors.white'
            )}`
          }
        })

        matchVariant(
          'theme',
          (value) => [`&[data-theme="${value}"]`, `[data-theme="${value}"] &`],
          {
            values: Object.fromEntries(THEMES.map((name) => [name, name]))
          }
        )
      }
    )
  ]
}

export default preset
