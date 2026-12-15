# Storybook stories

This directory contains [stories] and [documentation](#docs) rendered by
[Storybook]. The file layout should mimic the [src](../src/) directory: React
component stories and docs live in [react](./react/), etc.

## Docs

Component documentation is written in [MDX], a mashup of [Markdown] and JSX
(React). The [Storybook MDX docs] explain how to associate docs with component
stories and weave story embeds into prose.

## `<Markdown>` helper

The custom `<Markdown>` component in `./helpers/markdown` addresses some
shortcomings of the `markdown-to-jsx` package that Storybook uses:

- Reference-style links (`[link] in text` and `[link]: href` in the footer)
  don't work.
- Relative links don't resolve from the Storybook web root. Link hrefs that
  start with `./` are resolved relative to the repo URL, so `./README.md`
  becomes `https://github.com/SFDigitalServices/design-system/tree/main/blob/README.md`.

[markdown]: https://en.wikipedia.org/wiki/Markdown
[mdx]: https://mdxjs.com/
[storybook]: https://storybook.js.org/
[Storybook MDX docs]: https://storybook.js.org/docs/writing-docs/mdx
[stories]: https://storybook.js.org/docs/writing-stories
