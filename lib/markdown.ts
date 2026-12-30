import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeStringify from 'rehype-stringify'
import { extractTableOfContents } from './toc'

export async function markdownToHtml(markdown: string): Promise<string> {
  const headings = extractTableOfContents(markdown)
  const result = await remark()
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypePrettyCode, {
      theme: 'github-dark-dimmed',
      keepBackground: false,
      defaultLang: 'plaintext'
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown)
  let headingIndex = 0
  return result.toString().replace(/<h([23])>/g, (tag, level) => {
    const heading = headings[headingIndex]
    if (!heading || heading.level !== Number(level)) return tag
    headingIndex += 1
    return `<h${level} id="${heading.id}">`
  })
}
