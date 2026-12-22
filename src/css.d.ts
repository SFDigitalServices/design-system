// CSS imports are inlined as strings by tsup (loader: text), Jest
// (lib/jest-css-text-transform.js), and lib/register-css-text.ts (Tailwind config).
declare module '*.css' {
  const css: string
  export default css
}
