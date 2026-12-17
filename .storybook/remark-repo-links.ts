import type { Nodes, Root } from 'mdast'

/**
 * Resolves `./` link and reference definition URLs against `baseUrl`, since
 * they would otherwise be relative to the Storybook page.
 */
export default function remarkRepoLinks(baseUrl: string) {
  const visit = (node: Nodes) => {
    if (
      (node.type === 'link' || node.type === 'definition') &&
      node.url.startsWith('./')
    ) {
      node.url = new URL(node.url, baseUrl).href
    }
    if ('children' in node) node.children.forEach(visit)
  }
  return (tree: Root) => visit(tree)
}
