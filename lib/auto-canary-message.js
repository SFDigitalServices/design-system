/**
 * This is an auto plugin that adds an unpkg link to the published stylesheet
 * for use in the Chrome extension.
 *
 * https://intuit.github.io/auto/docs/configuration/autorc#custom-plugins
 */

module.exports = class CanaryMessagePlugin {
  // use the same string for the plugin name, tap label, and comment marker id
  name = 'canary-message'

  /** @type {import('@auto-it/core').IPlugin['apply']} */
  apply(auto) {
    const { name } = require('../package.json')
    auto.hooks.afterShipIt.tapPromise(
      this.name,
      async ({ newVersion, context, dryRun }) => {
        if (context !== 'canary' || dryRun) return
        await auto.prBody({
          context: this.name,
          message: [
            '<details>',
            '<summary>',
            `📦 Published canary version <code>${newVersion}</code>`,
            '</summary>',
            '<br/>', // adds some much-needed space between the summary and the code block
            '',
            '```sh',
            `npm install ${name}@${newVersion}`,
            '```',
            '',
            `Copy and paste this command to install this release in your package.`,
            'For other package managers, replace `npm` with `yarn`, `pnpm`, etc.',
            '</details>'
          ].join('\n')
        })
      }
    )
  }
}
