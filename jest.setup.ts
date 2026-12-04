// Optional: configure or set up a testing framework before each test.
// If you delete this file, remove `setupFilesAfterEnv` from `jest.config.js`

// Used for __tests__/testing-library.js
// Learn more: https://github.com/testing-library/jest-dom
import { expect } from '@jest/globals'
import '@testing-library/jest-dom/extend-expect'
import { mockMatchMedia } from './lib/mocks/matchMedia'

mockMatchMedia(false)

expect.extend({
  /**
   * Assert that a React component (typically a function) has either a
   * `displayName` or `name` property equal to the expected string.
   * @see https://eslint-react.xyz/docs/rules/no-missing-component-display-name
   */
  toHaveDisplayName(
    component: { name?: string; displayName?: string },
    displayName: string
  ) {
    const name = component.displayName || component.name
    const pass = name === displayName
    return {
      pass,
      message: () => {
        return this.utils.printDiffOrStringify(
          displayName,
          name,
          'expected',
          'actual',
          false
        )
      }
    }
  }
})
