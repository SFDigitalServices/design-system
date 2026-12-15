/**
 * Convert a string or number into a CSS length with the `px` unit (or literal
 * `0` if the value is 0 or '0'). This preserves units for strings that already
 * end in a non-numeric character, e.g. `1rem`, `8px` or `100vh`.
 */
export function px(n: string | number) {
  return typeof n === 'string' && !/[0-9]$/.test(n)
    ? n
    : n === 0
    ? '0'
    : `${n}px`
}

/**
 * Convert an array of pixel values into a theme-friendly mapping that uses the
 * number as the key, e.g.
 * ```ts
 * // { 1: '1px', 2: '2px', 3: '3px' }
 * const space = pxMap([1, 2, 3])
 * ```
 */
export function pxMap(values: Array<string | number>): Record<string, string> {
  return Object.fromEntries(values.map((value) => [value, px(value)]))
}

/**
 * Convert a mapping of design token-like objects (type: `{value: string}`) into
 * a theme-friendly mapping with values coerced into CSS lenghths using
 * {@link px}.
 */
export function tokenMap(tokens: Record<string, { value: string }>) {
  return Object.fromEntries(
    Object.entries(tokens).map(([key, { value }]) => {
      return [key, px(value)]
    })
  )
}
