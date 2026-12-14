import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  core: {
    disableTelemetry: true
  },
  framework: '@storybook/react-vite',
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-designs',
    '@storybook/addon-mcp',
    'storybook-addon-tag-badges'
  ],
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.*'],
  staticDirs: ['./assets']
}

export default config
