import mdx from '@mdx-js/rollup'
import type { StorybookConfig } from '@storybook/react-vite'
import { readFileSync } from 'node:fs'
import rehypeRaw from 'rehype-raw'
import rehypeSlug from 'rehype-slug'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkRepoLinks from './remark-repo-links'

const pkg = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8')
)

const config: StorybookConfig = {
  core: {
    disableTelemetry: true
  },
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.*'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    {
      name: '@storybook/addon-docs',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm]
          }
        }
      }
    },
    '@storybook/addon-designs',
    '@storybook/addon-mcp',
    'storybook-addon-tag-badges'
  ],
  framework: '@storybook/react-vite',
  // addon-docs only compiles *.mdx, so compile *.md imports as plain Markdown.
  viteFinal: (config) => ({
    ...config,
    plugins: [
      ...(config.plugins ?? []),
      {
        enforce: 'pre',
        ...mdx({
          include: /\.md$/,
          format: 'md',
          providerImportSource: '@mdx-js/react',
          remarkPlugins: [
            remarkFrontmatter,
            remarkGfm,
            [remarkRepoLinks, `https://github.com/${pkg.repository}/blob/main/`]
          ],
          rehypePlugins: [rehypeRaw, rehypeSlug]
        })
      }
    ]
  })
}

export default config
