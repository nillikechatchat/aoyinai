const fs = require('node:fs')
const path = require('node:path')
const matter = require('gray-matter')

const endpoint = process.env.TRANSLATION_BASE_URL || 'http://127.0.0.1:3425/v1'
const model = process.env.TRANSLATION_MODEL || 'stepfun-cn/step-3.7-flash'
const apiKey = process.env.TRANSLATION_API_KEY || process.env.OPENAI_API_KEY || 'local'
const locales = (process.argv[2] || 'en-US,ja-JP,ko-KR').split(',')
const concurrency = Number(process.env.TRANSLATION_CONCURRENCY || 2)
const directory = path.join(process.cwd(), 'content', 'posts')
const languageNames = {
  'en-US': 'English (United States)',
  'en-GB': 'English (United Kingdom)',
  'zh-CN': 'Simplified Chinese',
  'ja-JP': 'Japanese',
  'ko-KR': 'Korean',
}

async function requestTranslation(messages) {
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
      max_tokens: 5000,
      reasoning_effort: 'low',
      messages,
    }),
    signal: AbortSignal.timeout(120000),
  })
  if (!response.ok) throw new Error(`API ${response.status}`)
  const result = await response.json()
  return result.choices?.[0]?.message?.content?.trim() || ''
}

async function translateFile(file) {
  const source = matter(fs.readFileSync(file, 'utf8'))
  const english = source.data.translations?.['en-US']
  let changed = false
  if (english?.title && english?.description && process.env.TRANSLATION_FORCE !== '1') {
    const british = source.data.translations?.['en-GB']
    if (!british?.title || !british?.description) {
      source.data.translations = {
        ...(source.data.translations || {}),
        'en-GB': { ...(british || {}), title: english.title, description: english.description },
      }
      changed = true
    }
  }
  const pending = locales.filter(locale => {
    const existing = source.data.translations?.[locale]
    return !existing?.title || !existing?.description || process.env.TRANSLATION_FORCE === '1'
  })
  if (!pending.length) return
  const response = await requestTranslation([
    {
      role: 'system',
      content: `Translate the supplied Chinese blog title and description into each requested locale: ${pending.map(locale => `${locale} (${languageNames[locale]})`).join(', ')}. Keep product names, technical acronyms, numbers, and URLs unchanged. Return only one valid JSON object in this exact shape: {"locale":{"title":"...","description":"..."}}. Do not wrap it in Markdown.`,
    },
    {
      role: 'user',
      content: JSON.stringify({ title: source.data.title || '', description: source.data.description || '', locales: pending }),
    },
  ])
  if (!pending.length) {
    if (changed) fs.writeFileSync(file, matter.stringify(source.content, source.data), 'utf8')
    return
  }
  const cleaned = response.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')
  const values = JSON.parse(cleaned)
  const { data, content } = matter(fs.readFileSync(file, 'utf8'))
  for (const locale of pending) {
    const current = data.translations?.[locale]
    const value = values?.[locale]
    if (typeof value?.title !== 'string' || typeof value?.description !== 'string') {
      throw new Error(`Missing ${locale} metadata in translation response`)
    }
    data.translations = {
      ...(data.translations || {}),
      [locale]: {
        ...(current || {}),
        title: value.title.trim() || current?.title || data.title,
        description: value.description.trim() || current?.description || data.description,
      },
    }
    console.log(`${path.basename(file)} ${locale}`)
  }
  fs.writeFileSync(file, matter.stringify(content, data), 'utf8')
}

async function main() {
  const files = fs.readdirSync(directory).filter(file => file.endsWith('.md')).map(file => path.join(directory, file))
  let cursor = 0
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (cursor < files.length) {
      const file = files[cursor++]
      try {
        await translateFile(file)
      } catch (error) {
        console.error(`failed ${path.basename(file)}: ${error.message}`)
        process.exitCode = 1
      }
    }
  }))
}

main()
