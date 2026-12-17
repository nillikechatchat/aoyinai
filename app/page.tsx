import { HomeEditorial } from '@/components/HomeEditorial'
import { getSortedPosts } from '@/lib/posts'
import { categoryMeta } from '@/lib/categories'
import { calculateReadingTime } from '@/lib/reading'

const publishDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

const highlights: Record<string, { shortTitle: string; description: string; tags: string[] }> = {
  'ai-aging-care-inspiration-nov-2026': {
    shortTitle: '51 台 AI 助听器走进老区之后',
    description: '从 62 个适老案例中找开发选题',
    tags: ['适老化', '公益', '无障碍'],
  },
  'ag2-scopedvalue-multi-agent-nov-2026': {
    shortTitle: 'AG2 如何隔离多智能体的状态',
    description: '三种作用域，划清变量复制与共享的界限',
    tags: ['AG2', '多智能体', '状态管理'],
  },
  'gpu-cloud-deals-november-2026': {
    shortTitle: 'Lambda 云算力降价后怎么选',
    description: '对比 B200 新费率与三种免费开发资源',
    tags: ['GPU云', '算力优惠', '免费额度'],
  },
  'hackathon-calendar-november-2026': {
    shortTitle: '年末黑客松的高校组队指南',
    description: '从公益选题到参赛日程，梳理两个月的赛程',
    tags: ['黑客松', '公益科技', '团队协作'],
  },
  'ai-competitions-november-2026': {
    shortTitle: '十一月的五场 AI 赛事怎么选',
    description: '对照报名期限、奖金和技能要求挑选赛题',
    tags: ['竞赛', 'AI大赛', '报名'],
  },
}

export default function HomePage() {
  const articles = getSortedPosts()
  const tagCount = new Set(articles.flatMap(post => post.tags)).size
  const posts = articles.map(({ id, title, date, categories, tags, content, description }) => {
    const heading = title.split(/[：｜]/, 1)[0]
    const shortTags = tags.filter(tag => tag.length <= 8)
    return {
      id,
      title,
      date: publishDate.format(new Date(date)),
      categories,
      minutes: calculateReadingTime(content),
      ...(highlights[id] ?? {
        shortTitle: heading.length >= 10 ? heading : title,
        description: description.split(/[。；]/, 1)[0],
        tags: (shortTags.length < 2 ? tags : shortTags).slice(0, 3),
      }),
    }
  })

  return <HomeEditorial posts={posts} categories={Object.keys(categoryMeta)} tagCount={tagCount} />
}
