import type { ComponentType } from 'react'

/**
 * Get the default display name of a React component or HTML element name. HTML
 * element names are converted to PascalCase with {@link pascalCaseWord} for
 * consistency.
 */
export function getDisplayName(Component: ComponentType | string) {
  return typeof Component === 'string'
    ? pascalCaseWord(Component)
    : Component.displayName || Component.name || 'UnknownComponent'
}

/**
 * Convert a string (namely, an HTML element name) into PascalCase: `a` becomes
 * `A`, `button` becomes `Button`, etc.
 */
export function pascalCaseWord(word: string) {
  return word.charAt(0).toUpperCase() + word.substring(1).toLowerCase()
}
