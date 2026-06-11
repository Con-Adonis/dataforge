import { marked } from 'marked'

marked.setOptions({ gfm: true, breaks: false })

/** Renders our own (trusted) course markdown. */
export function Md({ src, className }: { src: string; className?: string }) {
  return (
    <div
      className={`md ${className ?? ''}`}
      dangerouslySetInnerHTML={{ __html: marked.parse(src) as string }}
    />
  )
}
