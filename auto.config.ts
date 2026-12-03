import type { ConventionalCommitsOptions } from '@auto-it/conventional-commits'
import type { INpmConfig } from '@auto-it/npm'
import type { IOmitCommitsPluginOptions } from '@auto-it/omit-commits'
import type { AutoRc } from 'auto'
import dedent from 'dedent'

export default {
  plugins: [
    [
      'npm',
      {
        forcePublish: false,
        // this is required for trusted publishing (OIDC)
        setRcToken: false
      } satisfies INpmConfig
    ],
    // use commit messages to determine the next version
    [
      'conventional-commits',
      {
        // defaultReleaseType: undefined
      } satisfies ConventionalCommitsOptions
    ],
    [
      'omit-commits',
      {
        // don't include these commit prefixes in the changelog
        subject: ['chore', 'spike']
      } satisfies IOmitCommitsPluginOptions
    ]
  ],
  canary: {
    message: dedent`
      <details>
      <summary>
      📦 Published canary version <code>%v</code>
      </summary>
      <br/>
      
      \`\`\`
      npm install @sfgov/design-system@%v
      \`\`\`
      </details>
    `
  }
} satisfies AutoRc
