const fs = require('node:fs')
const path = require('node:path')
const matter = require('gray-matter')

const [locale, postId, markdownFile, title = '', description = ''] = process.argv.slice(2)
if (!locale || !postId || !markdownFile) {
  console.error('Usage: node scripts/add-post-translation.cjs <locale> <post-id> <markdown-file> [title] [description]')
  process.exit(1)
}

const target = path.join(process.cwd(), 'content', 'posts', `${postId}.md`)
const source = path.resolve(markdownFile)
if (!fs.existsSync(target) || !fs.existsSync(source)) {
  throw new Error('The source post or translation Markdown file does not exist.')
}

const { data, content } = matter(fs.readFileSync(target, 'utf8'))
const translations = { ...(data.translations ?? {}), [locale]: { title, description, content: fs.readFileSync(source, 'utf8').trim() } }
const output = matter.stringify(content, { ...data, translations })
fs.writeFileSync(target, output, 'utf8')
console.log(`Added ${locale} translation to ${target}`)
