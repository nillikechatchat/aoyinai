import type { TableOfContentsItem } from '@/lib/toc'

interface TableOfContentsProps {
  items: TableOfContentsItem[]
}

export function TableOfContents({ items }: TableOfContentsProps) {
  if (!items.length) return null

  const links = (
    <ol>
      {items.map(item => (
        <li key={item.id} data-level={item.level}>
          <a href={'#' + item.id}>{item.title}</a>
        </li>
      ))}
    </ol>
  )

  return (
    <nav aria-label="文章目录" className="reader-toc">
      <details>
        <summary>本页目录</summary>
        {links}
      </details>
      <div className="reader-toc-rail">
        <p>本页目录</p>
        {links}
      </div>
    </nav>
  )
}
