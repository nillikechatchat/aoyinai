# 鸿渐Space

一个聚焦人工智能的多语言博客，覆盖 **8 大主题分类**，持续更新。

## 语言与朗读

- 支持 **English (US)、English (UK)、简体中文、日本語、한국어** 五种地区语言，默认始终为 **English (US)**，不跟随浏览器语言自动切换。
- 页眉的地球按钮可切换语言；选择保存在 `localStorage` 的 `hongjian:locale:v1` 中，刷新后继续使用。
- 英国英语复用美国英语正文，但朗读优先选择 `en-GB` 语音；中文、日文、韩文分别使用 `zh-CN`、`ja-JP`、`ko-KR` 语音。
- 文章提供朗读、暂停、继续、停止、进度与语音选择。正文按语言加载译文；暂无正文译文时明确提示并朗读原文。
- 朗读使用浏览器 Web Speech API，不依赖付费服务。设备需要安装对应语言的语音；没有匹配语音时会提示，并尽可能回退到原文语音。
- 界面、导航、分类、首页、搜索、归档、标签、路线图、社区、关于和赛事页均随语言切换。收藏条目优先显示已有译文，未翻译条目保留原文。RSS 默认输出英文标题与摘要。

### 文章译文格式

中文原稿放在 `content/posts/`。译文标题和摘要写在 frontmatter 的 `translations` 中，完整正文放在 `public/translations/<locale>/<post-id>.json`：

```yaml
translations:
  en-US:
    title: "English title"
    description: "English summary"
    available: true
  ja-JP:
    title: "日本語のタイトル"
    description: "日本語の要約"
    available: true
```

```json
{
  "title": "English title",
  "description": "English summary",
  "content": "## Markdown body\n\nTranslated article content."
}
```

可用翻译工具（可选，运行网站不需要翻译服务）：

```bash
# 补齐缺失的标题与摘要；en-GB 自动复用 en-US
node scripts/translate-metadata.cjs en-US,ja-JP,ko-KR

# 翻译指定文章的完整正文
node scripts/translate-posts.cjs en-US,ja-JP,ko-KR llm-basics

# 覆盖已有译文；限制并发可避免触发服务限流
TRANSLATION_FORCE=1 TRANSLATION_CONCURRENCY=2 node scripts/translate-posts.cjs en-US,ja-JP,ko-KR llm-basics
```

脚本支持 `TRANSLATION_BASE_URL`、`TRANSLATION_MODEL`、`TRANSLATION_API_KEY` 和 `TRANSLATION_ACTOR_AUTHORIZATION` 环境变量。未翻译的文章会保留原文，并显示回退提示。

## 内容栏目

| 栏目 | 简介 |
|------|------|
| [AI 入门实战](/categories/tutorials) | LLM 入门、RAG、Agent 实战的入门到进阶 |
| [行业动态](/categories/market) | 大模型厂商竞争格局、投融资与价格趋势 |
| [升学就业](/categories/majors) | AI 强校专业选择、课程师资与求职路径 |
| [竞赛活动](/categories/events) | Kaggle、顶会赛题、算法大赛报名与攻略 |
| [黑客松](/categories/hackathons) | AI 黑客松最新资讯与获奖经验分享 |
| [算力优惠](/categories/cloud-deals) | GPU 云服务器、大模型 API 免费额度汇总 |
| [T-agent](/categories/t-agent) | 多智能体协作框架教程与落地案例 |
| [灵感](/categories/inspiration) | AI 落地场景启发，用技术解决真实问题 |

## 技术栈

- **Next.js 14** - React 框架，App Router（`output: 'export'` 静态导出）
- **Tailwind CSS** - 原子化 CSS，自定义 AI 渐变变量
- **Framer Motion** - 入场动画、悬浮动效
- **rehype-pretty-code + Shiki** - GitHub Dark Dimmed 主题代码高亮
- **remark-gfm** - GitHub Flavored Markdown（表格、删除线、任务列表）
- **Lucide React** - 图标库
- **gray-matter** - Markdown 前置元数据解析

## 核心功能

- **8 大主题分类** — 教程 / 市场 / 高校 / 赛事 / 黑客松 / 云厂商 / T-agent / 灵感
- **暗/亮色主题切换** — Header 右上角一键切换 + localStorage 持久化 + 系统偏好检测
- **代码高亮** — rehype-pretty-code + Shiki 双主题，标题栏 + 行号 + 高亮行
- **本地全文搜索** — `/search` 页面，标题/描述/标签/分类/正文多字段加权匹配 + 高亮
- **RSS 订阅** — `/rss.xml`，标准 RSS 2.0 + Atom 自描述
- **SEO 优化** — 自动 sitemap.xml（静态页 + 8 分类 + 全量标签 + 全量文章）、robots.txt、OpenGraph、Twitter Card、每篇文章独立 metadata
- **阅读时长统计** — 中文 350 字 / 分钟 + 英文 200 词 / 分钟，中英混合精确计算
- **科技感动效** — AI 渐变文字循环、Hero 网格背景、卡片悬浮上浮、Framer Motion 错开入场

## 本地开发

需要 Node.js ≥ 18。

```bash
# 安装依赖
npm install

# 启动开发服务器（默认端口 3000，带热更新）
npm run dev

# 构建生产版本
npm run build

# 预览生产构建（需要可用的静态文件服务器）
npx serve out -l 3000
```

打开 http://localhost:3000 即可预览。生产部署直接发布 `out/` 目录。

## 写新文章

在 `content/posts/` 下新建 `.md` 文件：

```markdown
---
title: "文章标题"
date: 2026-07-01T10:00:00+08:00
description: "一句话描述，搜索引擎和卡片显示用"
categories: ["tutorials"]
tags: ["LLM", "RAG"]
image: "/covers/my-cover.svg"
draft: false
---

## 正文

从这里开始写…
```

`categories` 取值范围：`tutorials` / `market` / `majors` / `events` / `hackathons` / `cloud-deals` / `t-agent`。

封面图放在 `public/covers/`，建议 SVG 格式（体积小、矢量）。

## 部署到 Vercel

1. 推送到 GitHub
2. 在 Vercel Dashboard 导入仓库 `nillikechatchat/aoyinai`
3. Framework Preset 自动识别为 Next.js
4. 部署完成后得到 `aoyinai.vercel.app` 域名

项目使用 `output: 'export'`，构建产物在 `out/`。本地预览时请用静态服务器托管 `out/`（例如 `npx serve out`）；`next start` 不适用于静态导出配置。

## 项目结构

```
.
├── app/
│   ├── layout.tsx           # 根布局
│   ├── page.tsx             # 首页
│   ├── globals.css          # 全局样式
│   ├── blog/
│   │   ├── page.tsx         # 博客列表
│   │   └── [id]/page.tsx    # 文章详情
│   ├── categories/
│   │   └── [slug]/page.tsx  # 分类页
│   ├── tags/
│   │   ├── page.tsx         # 标签列表
│   │   └── [tag]/page.tsx   # 标签详情
│   ├── archives/page.tsx    # 归档页
│   ├── about/page.tsx       # 关于页
│   └── not-found.tsx        # 404 页
├── components/
│   ├── Header.tsx           # 导航栏
│   ├── Footer.tsx           # 页脚
│   ├── Hero.tsx             # 首页 Hero
│   ├── PostCard.tsx         # 文章卡片
│   └── CategoryCard.tsx     # 分类卡片
├── lib/
│   ├── posts.ts             # 文章处理
│   └── categories.ts        # 分类配置
├── content/posts/           # 文章（Markdown）
├── lib/i18n/                # 五语言配置、词典与本地化状态
├── public/translations/     # 文章完整译文（按语言分目录）
├── scripts/translate-*.cjs  # 可选的标题、摘要与正文翻译工具
├── public/covers/           # 文章封面 SVG
└── package.json
```

## 定制

### 改站点标题、菜单

编辑 `components/Header.tsx` 中的 `navItems` 数组。

### 改主题色

编辑 `tailwind.config.js` 中的 `colors.primary` 和 `colors.accent`。

### 加动效

使用 Framer Motion，在组件中导入 `motion` 并添加动画属性。

### 加新分类

1. 在 `lib/categories.ts` 的 `categoryMeta` 中加配置
2. 写文章时在 `categories` 数组里加 slug
3. `app/categories/[slug]/page.tsx` 自动生成对应页面

## 致谢

- [Monkeycode](https://monkeycode-ai.com) — 本博客由 Monkeycode AI 智能开发平台驱动开发，提供代码生成、架构设计、部署编排等能力支持。

## 许可

博客内容遵循 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) 协议。

代码遵循 MIT 协议。
