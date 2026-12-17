export interface TableOfContentsItem {
  id: string
  title: string
  level: 2 | 3
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\w\u4e00-\u9fff-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section'
}

export function extractTableOfContents(markdown: string): TableOfContentsItem[] {
  const counts = new Map<string, number>()

  let fence = ''
  return markdown.split(/\r\n?|\n/).flatMap((line) => {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
    if (fence) {
      // 只有同符号、长度不短于开头且没有尾随内容的围栏才能闭合。
      if (marker?.[1].startsWith(fence) && /^[ \t]*$/.test(marker[2])) fence = ''
      return []
    }
    if (marker && (marker[1][0] === '~' || !marker[2].includes('`'))) {
      fence = marker[1]
      return []
    }

    const match = /^ {0,3}(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line)
    if (!match) return []

    const title = match[2].replace(/\[(.*?)\]\([^)]*\)/g, '$1')
    const baseId = slugify(title)
    const occurrence = counts.get(baseId) ?? 0
    counts.set(baseId, occurrence + 1)

    return [{
      id: occurrence ? `${baseId}-${occurrence + 1}` : baseId,
      title,
      level: match[1].length as 2 | 3,
    }]
  })
}
