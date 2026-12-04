// Optional: configure or set up a testing framework before each test.
// If you delete this file, remove `setupFilesAfterEnv` from `jest.config.js`

// Used for __tests__/testing-library.js
// Learn more: https://github.com/testing-library/jest-dom
import { expect } from '@jest/globals'
import '@testing-library/jest-dom/extend-expect'
import { mockMatchMedia } from './lib/mocks/matchMedia'

mockMatchMedia(false)

expect.extend({
  toHaveDisplayName(component: { displayName?: string }, displayName: string) {
    const pass = component.displayName === displayName
    return {
      pass,
      message: () => {
        return this.utils.printDiffOrStringify(
          displayName,
          component.displayName,
          'expected',
          'actual',
          false
        )
      }
    }
  }
})
