import { Markdown as StorybookMarkdown } from '@storybook/addon-docs/blocks'
import type { ComponentProps } from '@tw-classed/react'
import { repository } from '../../package.json'

export function Markdown({
  children,
  ...rest
}: ComponentProps<typeof StorybookMarkdown>) {
  return (
    <StorybookMarkdown {...rest}>
      {inlineReferenceLinks(children)}
    </StorybookMarkdown>
  )
}

const REPO_BASE_URL = `https://github.com/${repository}/blob/main/`

const FENCE = /^ {0,3}(`{3,}|~{3,})/
const DEFINITION =
  /^ {0,3}\[([^\]]+)\]:\s*<?([^\s>]+)>?(?:\s+("[^"]*"|'[^']*'|\([^)]*\)))?\s*$/
// Inline code spans are matched first so that their contents are left alone.
const LINK = /(`+)[^`]*?\1|\[([^\][]+)\](?:\[([^\]]*)\]|(?![(:[]))/g

const normalizeLabel = (label: string) =>
  label.trim().replace(/\s+/g, ' ').toLowerCase()

/**
 * Storybook's <Markdown> block (markdown-to-jsx) doesn't support shortcut
 * (`[foo]`) or collapsed (`[foo][]`) reference links, and matches labels
 * case-sensitively. This rewrites all resolvable reference links as inline
 * links and removes their definitions. Definitions with repo-relative URLs
 * (`./path`) are resolved against `baseUrl`, since they would otherwise be
 * relative to the Storybook page.
 */
export function inlineReferenceLinks(
  markdown: string,
  baseUrl = REPO_BASE_URL
): string {
  const definitions = new Map<string, string>()
  const lines: Array<{ text: string; code: boolean }> = []

  let fence: string | undefined
  for (const text of markdown.split('\n')) {
    const marker = text.match(FENCE)?.[1]
    if (fence) {
      lines.push({ text, code: true })
      if (marker?.[0] === fence[0] && marker.length >= fence.length) {
        fence = undefined
      }
    } else if (marker) {
      fence = marker
      lines.push({ text, code: true })
    } else {
      const def = text.match(DEFINITION)
      if (def) {
        const [, label, href, title] = def
        const url = href.startsWith('./')
          ? new URL(href, baseUrl).toString()
          : href
        const key = normalizeLabel(label)
        if (!definitions.has(key)) {
          definitions.set(key, title ? `${url} ${title}` : url)
        }
      } else {
        lines.push({ text, code: false })
      }
    }
  }

  // Consecutive prose lines are processed together so that link labels can
  // wrap across lines.
  const chunks: Array<{ text: string; code: boolean }> = []
  for (const line of lines) {
    const last = chunks.at(-1)
    if (last && last.code === line.code) last.text += `\n${line.text}`
    else chunks.push({ ...line })
  }

  return chunks
    .map(({ text, code }) =>
      code
        ? text
        : text.replace(LINK, (match, ticks, label, ref) => {
            if (ticks) return match
            const target = definitions.get(normalizeLabel(ref || label))
            return target ? `[${label}](${target})` : match
          })
    )
    .join('\n')
}
