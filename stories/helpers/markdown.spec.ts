import { inlineReferenceLinks } from './markdown'

describe('inlineReferenceLinks()', () => {
  it('inlines shortcut, collapsed, and full reference links case-insensitively', () => {
    const md = [
      'Use [npm], [Tailwind CSS v3][], or [this][NPM].',
      '',
      '[npm]: https://npmjs.com/',
      '[tailwind  css v3]: https://tailwindcss.com/ "Tailwind"'
    ].join('\n')
    expect(inlineReferenceLinks(md)).toBe(
      'Use [npm](https://npmjs.com/), [Tailwind CSS v3](https://tailwindcss.com/ "Tailwind"), or [this](https://npmjs.com/).\n'
    )
  })

  it('inlines link labels that wrap across lines', () => {
    const md = 'See [content\nsources].\n\n[content sources]: https://x.com/'
    expect(inlineReferenceLinks(md)).toBe(
      'See [content\nsources](https://x.com/).\n'
    )
  })

  it('resolves ./ paths against the repo URL', () => {
    const md =
      'See [workflow] and [docs].\n\n[workflow]: ./.github/workflows/release.yml\n[docs]: docs/x.md'
    expect(inlineReferenceLinks(md)).toBe(
      'See [workflow](https://github.com/SFDigitalServices/design-system/blob/main/.github/workflows/release.yml) and [docs](docs/x.md).\n'
    )
    expect(inlineReferenceLinks(md, 'https://example.com/repo/')).toBe(
      'See [workflow](https://example.com/repo/.github/workflows/release.yml) and [docs](docs/x.md).\n'
    )
  })

  it('leaves inline links, undefined refs, and code untouched', () => {
    const md = [
      '[inline](https://x.com) [unknown] `[npm]`',
      '```js',
      'presets: [npm],',
      '[npm]: not-a-definition',
      '```',
      '[npm]: https://npmjs.com/'
    ].join('\n')
    expect(inlineReferenceLinks(md)).toBe(
      [
        '[inline](https://x.com) [unknown] `[npm]`',
        '```js',
        'presets: [npm],',
        '[npm]: not-a-definition',
        '```'
      ].join('\n')
    )
  })
})
