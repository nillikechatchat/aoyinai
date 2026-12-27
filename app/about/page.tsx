import Link from 'next/link'
import Image from 'next/image'
import { Github, GitBranch, Code2, BookOpen, Globe, MessageSquare, Rss } from 'lucide-react'
import { categoryMeta } from '@/lib/categories'
import { siteConfig } from '@/lib/site'

export const metadata = {
  title: '关于',
  description: `关于 ${siteConfig.name} — 聚焦人工智能的中文博客`,
  alternates: { canonical: `${siteConfig.url}/about` }
}

const socialLinks = [
  { href: 'https://github.com/nillikechatchat/aoyinai', icon: Github, label: 'GitHub', desc: '开源项目与代码' },
  { href: 'https://gitee.com/hongjian_Ai', icon: GitBranch, label: 'Gitee', desc: '国内代码托管' },
  { href: 'https://atomgit.com/u012823422', icon: Code2, label: 'AtomGit', desc: 'AtomGit 社区' },
  { href: 'https://blog.csdn.net/u012823422', icon: BookOpen, label: 'CSDN', desc: '技术博客' },
  { href: 'https://my.oschina.net/mfeng', icon: Globe, label: 'OSCHINA', desc: '开源中国社区' },
  { href: 'https://segmentfault.com/u/nillikechatchat/articles', icon: MessageSquare, label: 'SegmentFault', desc: '技术问答与文章' },
]

export default function AboutPage() {
  return (
    <div className="content-page mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* 头部 */}
      <div className="mb-10 text-center">
        <span className="seal text-lg px-4 py-2 mb-4 inline-block">关于</span>
        <h1 className="font-serif text-3xl font-bold text-ink-900 dark:text-ink-100 mb-3">
          鸿渐Space
        </h1>
        <p className="text-ink-500 dark:text-ink-600 max-w-lg mx-auto">
          一份写给 AI 学习者和开发者的中文博客。这里讨论怎样核对知识库的回答、把课程作业做成作品集，以及模型降价后能省多少钱。
        </p>
      </div>

      <hr className="mb-10 border-ink-100" />

      {/* 内容主题 */}
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2">
          <span className="seal text-xs px-2 py-0.5">览</span>
          内容主题
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries(categoryMeta).map(([slug, { label, desc, seal, color }]) => (
            <Link
              key={slug}
              href={`/categories/${slug}`}
              className="card group p-4 flex items-start gap-3"
            >
              <span
                aria-hidden="true"
                className="seal text-[10px] px-1.5 py-0.5 shrink-0"
                style={{ borderColor: color, color }}
              >
                {seal}
              </span>
              <div>
                <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:underline">{label}</h3>
                <p className="text-xs text-ink-500 dark:text-ink-600 mt-1">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 社交链接 */}
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2">
          <span className="seal text-xs px-2 py-0.5">链</span>
          关注我
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {socialLinks.map(({ href, icon: Icon, label, desc }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="card group p-4 flex items-center gap-3 transition-all hover:border-vermilion/40"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-vermilion/10 text-vermilion group-hover:bg-vermilion/20 transition-colors">
                <Icon className="size-5" />
              </div>
              <div>
                <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">
                  {label}
                </h3>
                <p className="text-xs text-ink-500 dark:text-ink-600">{desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 技术栈 */}
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2">
          <span className="seal text-xs px-2 py-0.5">技</span>
          技术栈
        </h2>
        <div className="card p-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              'Next.js 14',
              'Tailwind CSS',
              'TypeScript',
              'rehype-pretty-code',
              'Shiki 代码高亮',
              'gray-matter',
              'remark-gfm',
              'Vercel 部署',
              '不蒜子统计',
            ].map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-2 text-sm text-ink-600 dark:text-ink-400"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-vermilion/60" />
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 二维码 */}
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2">
          <span className="seal text-xs px-2 py-0.5">码</span>
          扫码关注
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="card p-5 text-center">
            <div className="mx-auto mb-3 w-40 h-40 relative">
              <Image
                src="/qrcode-knowledge.webp"
                alt="知识码"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <p className="text-sm font-medium text-ink-800 dark:text-ink-200">知识码</p>
            <p className="text-xs text-ink-500 dark:text-ink-600 mt-1">Hiclaw 深度实践</p>
          </div>
          <div className="card p-5 text-center">
            <div className="mx-auto mb-3 w-40 h-40 relative">
              <Image
                src="/qrcode-wechat.webp"
                alt="微信扫码"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <p className="text-sm font-medium text-ink-800 dark:text-ink-200">微信扫码</p>
            <p className="text-xs text-ink-500 dark:text-ink-600 mt-1">搜索联合传播</p>
          </div>
        </div>
      </section>

      {/* 开源项目 */}
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2">
          <span className="seal text-xs px-2 py-0.5">源</span>
          开源项目
        </h2>
        <div className="grid gap-3">
          <a
            href="https://github.com/nillikechatchat/DSH_HJui"
            target="_blank"
            rel="noopener noreferrer"
            className="card group p-5 transition-all hover:border-vermilion/40"
          >
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-jade/10 to-gold/10 text-jade group-hover:from-jade/20 group-hover:to-gold/20 transition-colors shrink-0">
                <span className="font-serif text-lg font-bold">D</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">
                    DSH_HJui
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-jade/10 text-jade">
                    开源
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">
                    TypeScript
                  </span>
                </div>
                <p className="text-xs text-ink-500 dark:text-ink-600 mb-2">
                  DSH 平台的 Web UI 插件，为 DSH 交互界面提供可扩展的定制能力。
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">Web UI</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">TypeScript</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">插件</span>
                </div>
                <span className="text-[10px] text-ink-400 dark:text-ink-700 mt-2 inline-block">
                  github.com/nillikechatchat/DSH_HJui
                </span>
              </div>
            </div>
          </a>
          <a
            href="https://github.com/nillikechatchat/aoyinai"
            target="_blank"
            rel="noopener noreferrer"
            className="card group p-5 transition-all hover:border-vermilion/40"
          >
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-vermilion/10 to-gold/10 text-vermilion group-hover:from-vermilion/20 group-hover:to-gold/20 transition-colors shrink-0">
                <span className="font-serif text-lg font-bold">a</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">
                    aoyinai
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-jade/10 text-jade">
                    开源
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">
                    MIT
                  </span>
                </div>
                <p className="text-xs text-ink-500 dark:text-ink-600 mb-2">
                  本站使用的中文博客引擎，基于 Next.js 构建，支持按栏目浏览文章和全文搜索。
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">Next.js</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">博客</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">TypeScript</span>
                </div>
                <span className="text-[10px] text-ink-400 dark:text-ink-700 mt-2 inline-block">
                  github.com/nillikechatchat/aoyinai
                </span>
              </div>
            </div>
          </a>
          <a
            href="https://github.com/nillikechatchat/tm-divination"
            target="_blank"
            rel="noopener noreferrer"
            className="card group p-5 transition-all hover:border-vermilion/40"
          >
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-jade/10 to-vermilion/10 text-vermilion group-hover:from-jade/20 group-hover:to-vermilion/20 transition-colors shrink-0">
                <span className="font-serif text-lg font-bold">t</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">
                    tm-divination
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-jade/10 text-jade">
                    开源
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">
                    MIT
                  </span>
                </div>
                <p className="text-xs text-ink-500 dark:text-ink-600 mb-2">
                  国学推演 Agent Skill，把传统易学推演流程沉淀为可复用的智能体技能。
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">Agent Skill</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">国学</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">推演</span>
                </div>
                <span className="text-[10px] text-ink-400 dark:text-ink-700 mt-2 inline-block">
                  github.com/nillikechatchat/tm-divination
                </span>
              </div>
            </div>
          </a>
          <a
            href="https://github.com/nillikechatchat/DevFlow_Agent"
            target="_blank"
            rel="noopener noreferrer"
            className="card group p-5 transition-all hover:border-vermilion/40"
          >
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-gold/10 to-vermilion/10 text-gold group-hover:from-gold/20 group-hover:to-vermilion/20 transition-colors shrink-0">
                <span className="font-serif text-lg font-bold">D</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">
                    DevFlow_Agent
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-jade/10 text-jade">
                    开源
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">
                    TypeScript
                  </span>
                </div>
                <p className="text-xs text-ink-500 dark:text-ink-600 mb-2">
                  Spec-First 研发管控系统，以规格文档驱动开发流程的 Agent 化实现。
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">Spec-First</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">研发管控</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">TypeScript</span>
                </div>
                <span className="text-[10px] text-ink-400 dark:text-ink-700 mt-2 inline-block">
                  github.com/nillikechatchat/DevFlow_Agent
                </span>
              </div>
            </div>
          </a>
          <a
            href="https://github.com/nillikechatchat/autoagent-moonbit"
            target="_blank"
            rel="noopener noreferrer"
            className="card group p-5 transition-all hover:border-vermilion/40"
          >
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-vermilion/10 to-jade/10 text-jade group-hover:from-vermilion/20 group-hover:to-jade/20 transition-colors shrink-0">
                <span className="font-serif text-lg font-bold">a</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">
                    autoagent-moonbit
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-jade/10 text-jade">
                    开源
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">
                    MoonBit
                  </span>
                </div>
                <p className="text-xs text-ink-500 dark:text-ink-600 mb-2">
                  用 MoonBit 实现的轻量级 Agent 运行时，聚焦低资源场景下的自动智能体执行。
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">MoonBit</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">Agent Runtime</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">轻量</span>
                </div>
                <span className="text-[10px] text-ink-400 dark:text-ink-700 mt-2 inline-block">
                  github.com/nillikechatchat/autoagent-moonbit
                </span>
              </div>
            </div>
          </a>
          <a
            href="https://github.com/nillikechatchat/feishu-agent-memory"
            target="_blank"
            rel="noopener noreferrer"
            className="card group p-5 transition-all hover:border-vermilion/40"
          >
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-gold/10 to-jade/10 text-gold group-hover:from-gold/20 group-hover:to-jade/20 transition-colors shrink-0">
                <span className="font-serif text-lg font-bold">f</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">
                    feishu-agent-memory
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-jade/10 text-jade">
                    开源
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">
                    Skill
                  </span>
                </div>
                <p className="text-xs text-ink-500 dark:text-ink-600 mb-2">
                  飞书知识库与 Agent 记忆同步的技能实现，让智能体长期记忆与飞书文档保持同步。
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">飞书</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">记忆同步</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">Agent</span>
                </div>
                <span className="text-[10px] text-ink-400 dark:text-ink-700 mt-2 inline-block">
                  github.com/nillikechatchat/feishu-agent-memory
                </span>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* 友链 */}
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2">
          <span className="seal text-xs px-2 py-0.5">友</span>
          志同道合
        </h2>
        <div className="grid gap-3">
          {/* SCALE OS */}
          <a
            href="https://scale-os.hongmaple.top/"
            target="_blank"
            rel="noopener noreferrer"
            className="card group p-5 transition-all hover:border-vermilion/40 h-full"
          >
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-vermilion/10 to-gold/10 text-vermilion group-hover:from-vermilion/20 group-hover:to-gold/20 transition-colors shrink-0">
                <span className="font-serif text-lg font-bold">S</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">
                    SCALE OS
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-vermilion/10 text-vermilion">
                    工具
                  </span>
                </div>
                <p className="text-xs text-ink-500 dark:text-ink-600 mb-2 line-clamp-2">
                  AI 工作流工程化配置平台。把 Agent 的配置、调试、部署做成一套操作系统级别的体验——从"写 prompt"进化到"配置工作流"。方法论扎实，产品感很好。
                </p>
                <span className="text-[10px] text-ink-400 dark:text-ink-700">
                  scale-os.hongmaple.top
                </span>
              </div>
            </div>
          </a>
          {/* Eric的数字花园 */}
          <a
            href="https://shun1989.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="card group p-5 transition-all hover:border-vermilion/40 h-full"
          >
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-jade/10 to-gold/10 text-jade group-hover:from-jade/20 group-hover:to-gold/20 transition-colors shrink-0">
                <span className="font-serif text-lg font-bold">E</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">
                    Eric的数字花园
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-jade/10 text-jade">
                    博客
                  </span>
                </div>
                <p className="text-xs text-ink-500 dark:text-ink-600 mb-2 line-clamp-2">
                  研发 AI 探路者郭玉铜（Eric）的数字花园：把 AI 用进汽车零部件研发一线，收录 WorkBuddy 工程实战、脱敏落地案例、橙皮书、演讲与开源项目。每条流程都带输入、输出与检查点，证据链扎实。
                </p>
                <span className="text-[10px] text-ink-400 dark:text-ink-700">
                  shun1989.github.io
                </span>
              </div>
            </div>
          </a>
        </div>
        <p className="mt-4 text-[10px] text-ink-400 dark:text-ink-700">
          友链开放中。如果你在做 AI 相关的有趣项目，欢迎联系我交换链接。
        </p>
      </section>

      {/* 联系方式 */}
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2">
          <span className="seal text-xs px-2 py-0.5">联</span>
          联系我
        </h2>
        <div className="card p-5">
          <p className="text-sm text-ink-600 dark:text-ink-400 mb-4">
            如果你有任何问题、建议或合作意向，欢迎通过以下方式联系我：
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/nillikechatchat/aoyinai/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-vermilion hover:underline"
            >
              <Github className="size-4" />
              GitHub Issues
            </a>
            <a
              href="/rss.xml"
              className="inline-flex items-center gap-1.5 text-sm text-vermilion hover:underline"
            >
              <Rss className="size-4" />
              RSS 订阅
            </a>
          </div>
        </div>
      </section>

      <hr className="mb-10 border-ink-100" />

      {/* 底部 */}
      <div className="text-center">
        <p className="text-xs text-ink-400 dark:text-ink-700">
          {'\u00A9'} {new Date().getFullYear()} 鸿渐Space
        </p>
      </div>
    </div>
  )
}
