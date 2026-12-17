export const categoryMeta: Record<
  string,
  { label: string; desc: string; color: string; seal: string }
> = {
  tutorials:    { label: 'AI 入门实战', desc: '搭建 RAG 知识库，用五道题检查检索结果和回答能否对上原文。', color: 'var(--sky-peach)', seal: '实战' },
  market:       { label: '行业动态',   desc: '读懂模型降价公告，按实际输入量和输出量算算每次调用能省多少钱。', color: 'var(--sky-gold)', seal: '动态' },
  majors:       { label: '升学就业',   desc: '从选课到求职，把课程作业整理成能展示个人贡献和项目成果的作品集。', color: 'var(--sky-water)', seal: '升学' },
  events:       { label: '竞赛活动',   desc: '对照赛题的评分规则，检查数据划分，复核本地验证分是否可信。', color: 'var(--sky-peach)', seal: '竞赛' },
  hackathons:   { label: '黑客松',     desc: '从组队分工到上台演示，留出最后两小时排练流程，准备备用方案。', color: 'var(--sky-gold)', seal: '黑客' },
  'cloud-deals': { label: '算力优惠',  desc: '核对 GPU 代金券的适用机型和有效期，算清训练一次还要自付多少。', color: 'var(--sky-water)', seal: '算力' },
  't-agent':    { label: 'T-agent',    desc: '拆解多智能体协作流程，弄清每次交接要传哪些证据、由谁验收。', color: 'var(--sky-peach)', seal: '智能' },
  inspiration:  { label: '灵感',       desc: '把日常困扰变成小实验，看看哪种标记能帮你在阅读中断后找回思路。', color: 'var(--sky-gold)', seal: '灵感' }
}
