const fs = require('node:fs')
const path = require('node:path')
const matter = require('gray-matter')

const endpoint = process.env.TRANSLATION_BASE_URL || 'http://127.0.0.1:3425/v1'
const model = process.env.TRANSLATION_MODEL || 'stepfun-cn/step-3.7-flash'
const apiKey = process.env.TRANSLATION_API_KEY || process.env.OPENAI_API_KEY || 'local'
const locales = (process.argv[2] || 'en-US').split(',')
const postIds = process.argv.slice(3)
const concurrency = Number(process.env.TRANSLATION_CONCURRENCY || 2)
const outputDirectory = path.join(process.cwd(), 'content', 'posts')

const languageNames = {
  'en-US': 'English (United States)',
  'en-GB': 'English (United Kingdom)',
  'zh-CN': 'Simplified Chinese',
  'ja-JP': 'Japanese',
  'ko-KR': 'Korean',
}

function splitMarkdown(source, limit = 12000) {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const chunks = []
  let current = []
  let length = 0
  let fence = null
  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/)
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0]
      else if (fenceMatch[1][0] === fence) fence = null
    }
    current.push(line)
    length += line.length + 1
    if (length >= limit && !fence && line.trim() === '') {
      chunks.push(current.join('\n'))
      current = []
      length = 0
    }
  }
  if (current.length) chunks.push(current.join('\n'))
  return chunks
}

async function translateChunk(text, locale) {
  const response = await fetch(`${endpoint.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      'x-openai-actor-authorization': process.env.TRANSLATION_ACTOR_AUTHORIZATION || 'magpie',
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 20000,
      reasoning_effort: 'low',
      messages: [
        {
          role: 'system',
          content: `You are a professional technical translator. Translate the supplied Simplified Chinese Markdown into ${languageNames[locale]}. Preserve every heading level, list, table, link, inline code span, fenced code block, code identifier, URL, numeric value, and proper noun. Translate prose, headings, link labels, and image alt text naturally. Keep fenced code blocks completely unchanged. Output only translated Markdown, with no commentary or code fence around the whole document.`,
        },
        { role: 'user', content: text },
      ],
    }),
    signal: AbortSignal.timeout(180000),
  })
  if (!response.ok) throw new Error(`Translation API ${response.status}: ${(await response.text()).slice(0, 300)}`)
  const result = await response.json()
  const translated = result.choices?.[0]?.message?.content?.trim()
  if (!translated) throw new Error('Translation API returned no content')
  return translated
}

async function translatePost(file, locale) {
  const { data, content } = matter(fs.readFileSync(file, 'utf8'))
  const translationDirectory = path.join(process.cwd(), 'public', 'translations', locale)
  const resourceFile = path.join(translationDirectory, `${path.basename(file, '.md')}.json`)
  if (locale === 'en-GB') {
    const englishFile = path.join(process.cwd(), 'public', 'translations', 'en-US', `${path.basename(file, '.md')}.json`)
    if (fs.existsSync(englishFile) && !fs.existsSync(resourceFile) && process.env.TRANSLATION_FORCE !== '1') {
      fs.mkdirSync(translationDirectory, { recursive: true })
      fs.copyFileSync(englishFile, resourceFile)
      console.log(`linked ${path.basename(file)} en-GB`)
      return
    }
  }
  if (locale === 'en-GB' && !fs.existsSync(resourceFile) && process.env.TRANSLATION_FORCE !== '1') return
  if (fs.existsSync(resourceFile) && process.env.TRANSLATION_FORCE !== '1') {
    console.log(`skip ${path.basename(file)} ${locale}`)
    return
  }
  const existing = data.translations?.[locale]
  if (existing?.content) {
    fs.mkdirSync(translationDirectory, { recursive: true })
    fs.writeFileSync(resourceFile, JSON.stringify({ title: existing.title, description: existing.description, content: existing.content }, null, 2) + '\n', 'utf8')
    data.translations[locale] = { title: existing.title, description: existing.description, available: true }
    fs.writeFileSync(file, matter.stringify(content, data), 'utf8')
    console.log(`migrated ${path.basename(file)} ${locale}`)
    return
  }
  const chunks = splitMarkdown(content)
  const translatedChunks = []
  for (let index = 0; index < chunks.length; index++) {
    const translated = await translateChunk(chunks[index], locale)
    translatedChunks.push(translated)
    console.log(`${path.basename(file)} ${locale} chunk ${index + 1}/${chunks.length}`)
  }
  const translatedContent = translatedChunks.join('\n\n').trim()
  const sourceBlocks = content.match(/```[\s\S]*?```/g) || []
  let blockIndex = 0
  const preservedContent = translatedContent.replace(/```[\s\S]*?```/g, () => sourceBlocks[blockIndex++] ?? '')
  const title = await translateChunk(data.title || '', locale)
  const description = await translateChunk(data.description || '', locale)
  const latest = matter(fs.readFileSync(file, 'utf8'))
  latest.data.translations = {
    ...(latest.data.translations || {}),
    ...(locale.startsWith('en-') && locale !== 'en-US' ? { 'en-US': { title, description, available: true } } : {}),
    [locale]: { title, description, available: true },
  }
  fs.mkdirSync(translationDirectory, { recursive: true })
  fs.writeFileSync(resourceFile, JSON.stringify({ title, description, content: preservedContent }, null, 2) + '\n', 'utf8')
  fs.writeFileSync(file, matter.stringify(content, latest.data), 'utf8')
}

async function main() {
  if (process.env.TRANSLATION_LINK_ENGLISH === '1') {
    for (const file of fs.readdirSync(outputDirectory).filter(file => file.endsWith('.md'))) {
      const fullPath = path.join(outputDirectory, file)
      const { data, content } = matter(fs.readFileSync(fullPath, 'utf8'))
      const english = data.translations?.['en-US']
      if (!english?.title || !english?.description) continue
      data.translations = { ...(data.translations || {}), 'en-GB': { title: english.title, description: english.description } }
      fs.writeFileSync(fullPath, matter.stringify(content, data), 'utf8')
    }
    console.log('Linked UK English metadata to US English')
  }
  if (process.env.TRANSLATION_DRY_RUN === '1') {
    for (const file of postIds) {
      const absolute = path.join(outputDirectory, `${file}.md`)
      if (!fs.existsSync(absolute)) throw new Error(`Missing post: ${file}`)
      console.log(`${file}: ${locales.join(', ')}`)
    }
    return
  }
  const files = postIds.length
    ? postIds.map(id => path.join(outputDirectory, `${id}.md`))
    : fs.readdirSync(outputDirectory).filter(file => file.endsWith('.md')).map(file => path.join(outputDirectory, file))
  const queue = files
  let cursor = 0
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (cursor < queue.length) {
      const file = queue[cursor++]
      try {
        for (const locale of locales) {
          try {
            await translatePost(file, locale)
          } catch (localeError) {
            console.error(`failed ${path.basename(file)} ${locale}: ${localeError.message}`)
            process.exitCode = 1
          }
        }
      } catch (error) {
        console.error(`failed ${path.basename(file)}: ${error.message}`)
        process.exitCode = 1
      }
    }
  }))
}

main()
