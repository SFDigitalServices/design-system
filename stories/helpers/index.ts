export * from './Callout'
export * from './MockSiteHeader'
export * from './MockSpotlight'
export * from './decorators'
export * from './shared-args'

export function disableArgs<T extends string>(...args: T[]) {
  return Object.fromEntries(
    args.map((arg) => [arg, { table: { disable: true } }])
  )
}
