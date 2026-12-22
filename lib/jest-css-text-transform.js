// Load CSS imports as text, matching tsup (loader: text) and
// lib/register-css-text.ts (Tailwind config).
module.exports = {
  process(source) {
    return { code: `module.exports = ${JSON.stringify(source)};` }
  }
}
