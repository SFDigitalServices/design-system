// Global script (no imports/exports) so it augments @types/jest's namespace; implemented in jest.setup.ts
declare namespace jest {
  interface Matchers<R> {
    toHaveDisplayName(displayName: string): R
    toHaveSelector(
      selector: string | RegExp,
      expected: Record<string, string>
    ): R
  }
}
