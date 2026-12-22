// must come before the preset, which imports .css files
import './lib/register-css-text'

import type { Config } from 'tailwindcss'
import preset from './src/tailwind-preset'

const config: Config = {
  content: [
    './{src,stories,lib}/**/*.{ts,tsx}',
    './.storybook/**/*.{ts,tsx,mdx}'
  ],
  theme: {
    extend: {}
  },
  presets: [preset]
}

export default config
