declare module 'mermaid/dist/mermaid.esm.mjs' {
  import mermaid from 'mermaid'
  export default mermaid
}

declare module 'markdown-it-container' {
  import type { MarkdownIt, Renderer, Token } from 'markdown-it'

  interface ContainerOpts {
    marker?: string
    validate?: (params: string, markup: string) => boolean
    render?: (
      tokens: Token[],
      index: number,
      options: MarkdownIt['options'],
      env: unknown,
      self: Renderer,
    ) => string
  }

  export default function container(
    md: MarkdownIt,
    name: string,
    options?: ContainerOpts,
  ): void
}
