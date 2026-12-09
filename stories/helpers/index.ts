import { cloneElement, isValidElement } from 'react'

export * from './Callout'
export * from './decorators'
export * from './placeholders'
export * from './modes'
export * from './shared-args'

export function disableArgs<T extends string>(...args: T[]) {
  return Object.fromEntries(
    args.map((arg) => [arg, { table: { disable: true } }])
  )
}

export function repeat<
  T,
  R = T extends (i: number) => unknown ? ReturnType<T> : T
>(times: number, value: T): R[] {
  const values = Array.from({ length: times })
  return typeof value === 'function'
    ? values.map((_, i) => value(i))
    : values.map((_, i) =>
        isValidElement(value) ? cloneElement(value, { key: i }) : value
      )
}

export function getSliceOf<T>(values: Array<T>, length: number, repeat = true) {
  return length > values.length && repeat
    ? Array.from({ length }).map((_, i) => values[i % values.length])
    : values.slice(0, length)
}
