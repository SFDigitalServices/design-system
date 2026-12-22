# Storybook stories

This directory contains [stories] and [documentation](#docs) rendered by
[Storybook]. The file layout should mimic the [src](../src/) directory: React
component stories and docs live in [react](./react/), etc.

## Docs

Component documentation is written in [MDX], a mashup of [Markdown] and JSX
(React). The [Storybook MDX docs] explain how to associate docs with component
stories and weave story embeds into prose.

## Markdown pages

The repo's Markdown files (`README.md`, `CONTRIBUTING.md`, etc.) are imported
into MDX pages as components, e.g. `import README from '../README.md'`. The
`viteFinal` hook in [.storybook/main.ts](../.storybook/main.ts) compiles
`*.md` imports as plain Markdown with GitHub-flavored Markdown, front matter
and inline HTML support. Link URLs that start with `./` are resolved against
the repo URL, so `./README.md` becomes
`https://github.com/SFDigitalServices/design-system/blob/main/README.md`.

[markdown]: https://en.wikipedia.org/wiki/Markdown
[mdx]: https://mdxjs.com/
[storybook]: https://storybook.js.org/
[Storybook MDX docs]: https://storybook.js.org/docs/writing-docs/mdx
[stories]: https://storybook.js.org/docs/writing-stories
