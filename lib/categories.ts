export interface CategoryMeta {
  label: string
  desc: string
  color: string
  seal: string
}

type CategoryTranslation = Pick<CategoryMeta, 'label' | 'desc' | 'seal'>

export const categoryMeta: Record<string, CategoryMeta> = {
  tutorials:    { label: 'AI 入门实战', desc: '搭建 RAG 知识库，用五道题检查检索结果和回答能否对上原文。', color: 'var(--sky-peach)', seal: '实战' },
  market:       { label: '行业动态',   desc: '读懂模型降价公告，按实际输入量和输出量算算每次调用能省多少钱。', color: 'var(--sky-gold)', seal: '动态' },
  majors:       { label: '升学就业',   desc: '从选课到求职，把课程作业整理成能展示个人贡献和项目成果的作品集。', color: 'var(--sky-water)', seal: '升学' },
  events:       { label: '竞赛活动',   desc: '对照赛题的评分规则，检查数据划分，复核本地验证分是否可信。', color: 'var(--sky-peach)', seal: '竞赛' },
  hackathons:   { label: '黑客松',     desc: '从组队分工到上台演示，留出最后两小时排练流程，准备备用方案。', color: 'var(--sky-gold)', seal: '黑客' },
  'cloud-deals': { label: '算力优惠',  desc: '核对 GPU 代金券的适用机型和有效期，算清训练一次还要自付多少。', color: 'var(--sky-water)', seal: '算力' },
  't-agent':    { label: 'T-agent',    desc: '拆解多智能体协作流程，弄清每次交接要传哪些证据、由谁验收。', color: 'var(--sky-peach)', seal: '智能' },
  inspiration:  { label: '灵感',       desc: '把日常困扰变成小实验，看看哪种标记能帮你在阅读中断后找回思路。', color: 'var(--sky-gold)', seal: '灵感' }
}

const categoryTranslations: Record<string, Record<string, CategoryTranslation>> = {
  tutorials: {
    'en-US': { label: 'AI Foundations', desc: 'Build a RAG knowledge base and use five questions to check whether retrieval and answers match the source.', seal: 'Basics' },
    'en-GB': { label: 'AI Foundations', desc: 'Build a RAG knowledge base and use five questions to check whether retrieval and answers match the source.', seal: 'Basics' },
    'zh-CN': { label: 'AI 入门实战', desc: '搭建 RAG 知识库，用五道题检查检索结果和回答能否对上原文。', seal: '实战' },
    'ja-JP': { label: 'AI入門実践', desc: 'RAGナレッジベースを構築し、5つの質問で検索結果と回答が原文と一致するか確認します。', seal: '実践' },
    'ko-KR': { label: 'AI 입문 실습', desc: 'RAG 지식 기반을 만들고 다섯 가지 질문으로 검색 결과와 답변이 원문에 맞는지 확인합니다.', seal: '실습' },
  },
  market: {
    'en-US': { label: 'Industry Watch', desc: 'Read model price changes and calculate the savings for every call from your actual input and output volume.', seal: 'Market' },
    'en-GB': { label: 'Industry Watch', desc: 'Read model price changes and calculate the savings for every call from your actual input and output volume.', seal: 'Market' },
    'zh-CN': { label: '行业动态', desc: '读懂模型降价公告，按实际输入量和输出量算算每次调用能省多少钱。', seal: '动态' },
    'ja-JP': { label: '業界動向', desc: 'モデル価格の変更を読み解き、実際の入出力量から呼び出しごとの節約額を計算します。', seal: '動向' },
    'ko-KR': { label: '산업 동향', desc: '모델 가격 변동을 읽고 실제 입력·출력량으로 호출당 절감액을 계산합니다.', seal: '동향' },
  },
  majors: {
    'en-US': { label: 'Study & Career', desc: 'From choosing courses to job hunting, turn coursework into a portfolio that shows your contribution and results.', seal: 'Career' },
    'en-GB': { label: 'Study & Career', desc: 'From choosing courses to job hunting, turn coursework into a portfolio that shows your contribution and results.', seal: 'Career' },
    'zh-CN': { label: '升学就业', desc: '从选课到求职，把课程作业整理成能展示个人贡献和项目成果的作品集。', seal: '升学' },
    'ja-JP': { label: '進学・就職', desc: '科目選択から就職活動まで。課題を、自分の貢献と成果を示すポートフォリオにまとめます。', seal: '進学' },
    'ko-KR': { label: '학업·진로', desc: '수강 선택부터 취업까지, 과제를 개인 기여와 성과가 보이는 포트폴리오로 정리합니다.', seal: '진로' },
  },
  events: {
    'en-US': { label: 'Competitions', desc: 'Read the scoring rules, check your data split, and verify that your local validation score is trustworthy.', seal: 'Contest' },
    'en-GB': { label: 'Competitions', desc: 'Read the scoring rules, check your data split, and verify that your local validation score is trustworthy.', seal: 'Contest' },
    'zh-CN': { label: '竞赛活动', desc: '对照赛题的评分规则，检查数据划分，复核本地验证分是否可信。', seal: '竞赛' },
    'ja-JP': { label: 'コンペティション', desc: '評価基準を確認し、データ分割とローカル検証スコアの信頼性を点検します。', seal: '大会' },
    'ko-KR': { label: '대회·이벤트', desc: '채점 기준을 확인하고 데이터 분할과 로컬 검증 점수의 신뢰성을 점검합니다.', seal: '대회' },
  },
  hackathons: {
    'en-US': { label: 'Hackathons', desc: 'From team roles to the final demo, reserve the last two hours for rehearsal and prepare a backup plan.', seal: 'Hack' },
    'en-GB': { label: 'Hackathons', desc: 'From team roles to the final demo, reserve the last two hours for rehearsal and prepare a backup plan.', seal: 'Hack' },
    'zh-CN': { label: '黑客松', desc: '从组队分工到上台演示，留出最后两小时排练流程，准备备用方案。', seal: '黑客' },
    'ja-JP': { label: 'ハッカソン', desc: '役割分担から本番プレゼンまで。最後の2時間をリハーサルに残し、代替案を準備します。', seal: '開発' },
    'ko-KR': { label: '해커톤', desc: '역할 분담부터 최종 발표까지, 마지막 두 시간을 리허설에 배정하고 대안을 준비합니다.', seal: '해커' },
  },
  'cloud-deals': {
    'en-US': { label: 'Cloud Deals', desc: 'Check which GPUs a credit supports and when it expires, then calculate what a training run will still cost.', seal: 'Compute' },
    'en-GB': { label: 'Cloud Deals', desc: 'Check which GPUs a credit supports and when it expires, then calculate what a training run will still cost.', seal: 'Compute' },
    'zh-CN': { label: '算力优惠', desc: '核对 GPU 代金券的适用机型和有效期，算清训练一次还要自付多少。', seal: '算力' },
    'ja-JP': { label: 'クラウド特典', desc: 'GPUクレジットの対象機種と有効期限を確認し、トレーニングの自己負担額を計算します。', seal: '計算' },
    'ko-KR': { label: '클라우드 혜택', desc: 'GPU 크레딧의 적용 모델과 유효기간을 확인하고 학습에 필요한 추가 비용을 계산합니다.', seal: '연산' },
  },
  't-agent': {
    'en-US': { label: 'T-agent', desc: 'Break down multi-agent workflows and define the evidence and acceptance criteria for every handoff.', seal: 'Agents' },
    'en-GB': { label: 'T-agent', desc: 'Break down multi-agent workflows and define the evidence and acceptance criteria for every handoff.', seal: 'Agents' },
    'zh-CN': { label: 'T-agent', desc: '拆解多智能体协作流程，弄清每次交接要传哪些证据、由谁验收。', seal: '智能' },
    'ja-JP': { label: 'T-agent', desc: 'マルチエージェントの流れを分解し、各ハンドオフで渡す証拠と検収者を明確にします。', seal: '知能' },
    'ko-KR': { label: 'T-agent', desc: '멀티 에이전트 협업 흐름을 분해하고 각 인계에 필요한 증거와 검수자를 명확히 합니다.', seal: '에이전트' },
  },
  inspiration: {
    'en-US': { label: 'Inspiration', desc: 'Turn an everyday frustration into a small experiment and find a cue that helps you resume reading.', seal: 'Ideas' },
    'en-GB': { label: 'Inspiration', desc: 'Turn an everyday frustration into a small experiment and find a cue that helps you resume reading.', seal: 'Ideas' },
    'zh-CN': { label: '灵感', desc: '把日常困扰变成小实验，看看哪种标记能帮你在阅读中断后找回思路。', seal: '灵感' },
    'ja-JP': { label: 'ひらめき', desc: '日常のもどかしさを小さな実験に変え、読書を再開するきっかけを探します。', seal: '着想' },
    'ko-KR': { label: '영감', desc: '일상의 답답함을 작은 실험으로 바꾸고, 다시 읽기 시작할 단서를 찾습니다.', seal: '영감' },
  },
}

export function getCategoryMeta(slug: string, locale: string): CategoryMeta {
  const meta = categoryMeta[slug]
  if (!meta) return { label: slug, desc: '', color: 'var(--sky-water)', seal: slug }
  return { ...meta, ...categoryTranslations[slug]?.[locale] }
}
