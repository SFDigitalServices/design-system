import type { ElementType } from 'react'

const PASCAL_CASE = /^[A-Z][a-zA-Z]*$/

/**
 * Returns true if the provided string is PascalCase or dot-separated PascalCase
 * (e.g. `FooBar.Baz`).
 */
export function isValidDisplayName(displayName: string): boolean {
  // empty and all uppercase don't need a regex test
  if (
    !displayName ||
    // single-character names are okay
    (displayName.length > 1 && displayName.toUpperCase() === displayName)
  ) {
    return false
  }
  return displayName.includes('.')
    ? displayName.split('.').every(isValidDisplayName)
    : PASCAL_CASE.test(displayName)
}

/**
 * Get the default display name of a React component or HTML element name. HTML
 * element names are converted to PascalCase with {@link pascalCaseWord} for
 * consistency.
 */
export function getDisplayName(Component: ElementType) {
  return typeof Component === 'string'
    ? pascalCaseWord(Component)
    : Component.displayName || Component.name
}

/**
 * Convert a string (namely, an HTML element name) into PascalCase: `a` becomes
 * `A`, `button` becomes `Button`, etc.
 */
export function pascalCaseWord(word: string) {
  return word.charAt(0).toUpperCase() + word.substring(1).toLowerCase()
}
