'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n/provider'

const communities = [
  {
    name: 'Datawhale',
    url: 'https://datawhale.cn',
    color: '#2e8b57',
    seal: { 'zh-CN': '学习', 'en-US': 'Learn', 'ja-JP': '学習', 'ko-KR': '학습' },
    slogan: {
      'zh-CN': '学用 AI，从此开始',
      'en-US': 'Learn AI by doing, starting today',
      'ja-JP': '使いながら学ぶAI、今日から始める',
      'ko-KR': 'AI를 사용하며 배우는 여정, 오늘부터',
    },
    desc: {
      'zh-CN': '国内大型 AI 开源学习社区之一，坚持组队学习七年。覆盖大模型、RAG、Agent、量化交易等方向，提供免费开源教程和社群带学，并举办 AI 夏令营与高校黑客松。',
      'en-US': 'One of China’s largest open-source AI learning communities, with seven years of team-based study. It offers free tutorials on LLMs, RAG, agents, and quantitative trading, plus summer camps and university hackathons.',
      'ja-JP': '中国を代表するオープンソースAI学習コミュニティの一つ。7年間続くチーム学習を特徴とし、LLM、RAG、エージェント、定量取引の無料教材やサマーキャンプ、大学ハッカソンを提供しています。',
      'ko-KR': '중국의 대표적인 오픈소스 AI 학습 커뮤니티입니다. 7년간 팀 학습을 이어 왔으며 LLM, RAG, 에이전트, 알고리즘 트레이딩 무료 자료와 여름 캠프, 대학 해커톤을 운영합니다.',
    },
    tags: {
      'zh-CN': ['开源学习', '组队学习', 'AI 夏令营', '黑客松', 'OPC 能力标准'],
      'en-US': ['Open source', 'Team learning', 'AI summer camp', 'Hackathons', 'OPC standards'],
      'ja-JP': ['オープンソース', 'チーム学習', 'AIサマーキャンプ', 'ハッカソン', 'OPC基準'],
      'ko-KR': ['오픈소스', '팀 학습', 'AI 여름 캠프', '해커톤', 'OPC 표준'],
    },
    highlights: {
      'zh-CN': ['免费组队学习，领航员带学与打卡督学', 'Hello-ROCm、Happy-LLM 等开源教程', 'AI+X 创造节与 OPC 超级个体活动', '与魔搭社区、浙大智海等合作'],
      'en-US': ['Free team learning with mentors and progress checks', 'Open tutorials such as Hello-ROCm and Happy-LLM', 'AI+X creativity festival and OPC independent-builder events', 'Partnerships with ModelScope and Zhejiang University’s Zhihai platform'],
      'ja-JP': ['メンターと進捗確認付きの無料チーム学習', 'Hello-ROCm、Happy-LLMなどのオープン教材', 'AI+X創造祭とOPC独立系人材向けイベント', 'ModelScopeや浙江大学Zhihaiとの協業'],
      'ko-KR': ['멘토와 학습 확인을 지원하는 무료 팀 학습', 'Hello-ROCm, Happy-LLM 등 오픈 튜토리얼', 'AI+X 창작 페스티벌과 OPC 독립 개발자 행사', 'ModelScope, 저장대학 Zhihai 등과 협력'],
    },
  },
  {
    name: 'Hermes Agent 中文社区',
    url: 'https://hermesagent.org.cn',
    color: '#c53d43',
    seal: { 'zh-CN': 'Agent', 'en-US': 'Agent', 'ja-JP': 'Agent', 'ko-KR': '에이전트' },
    slogan: {
      'zh-CN': '开源、自托管、越用越聪明的 AI Agent',
      'en-US': 'Open-source, self-hosted AI agents that improve with use',
      'ja-JP': '使うほど賢くなる、オープンソースのセルフホストAIエージェント',
      'ko-KR': '쓸수록 똑똑해지는 오픈소스 자체 호스팅 AI 에이전트',
    },
    desc: {
      'zh-CN': 'Nous Research 出品的开源 AI Agent，支持长期记忆、Skills 技能沉淀与 MCP 工具集成，可通过微信、飞书、QQ 等平台持续在线。中文社区提供安装教程、Windows 适配指南与交流群。',
      'en-US': 'An open-source agent from Nous Research with long-term memory, reusable skills, and MCP tools. It stays available through WeChat, Feishu, QQ, and other platforms. The Chinese community provides installation and Windows guides.',
      'ja-JP': 'Nous Research製のオープンソースAIエージェント。長期記憶、スキル、MCPツールに対応し、WeChat、Feishu、QQなどで常時利用できます。中国語コミュニティでは導入ガイドとWindows向け情報を提供しています。',
      'ko-KR': 'Nous Research의 오픈소스 AI 에이전트입니다. 장기 기억, 스킬, MCP 도구를 지원하며 위챗, 페이서, QQ 등에서 사용할 수 있습니다. 중국어 커뮤니티는 설치와 Windows 설정 안내를 제공합니다.',
    },
    tags: {
      'zh-CN': ['开源 Agent', '长期记忆', 'MCP', '消息网关', '自托管'],
      'en-US': ['Open-source agents', 'Long-term memory', 'MCP', 'Messaging gateways', 'Self-hosting'],
      'ja-JP': ['OSSエージェント', '長期記憶', 'MCP', 'メッセージ連携', 'セルフホスト'],
      'ko-KR': ['오픈소스 에이전트', '장기 기억', 'MCP', '메시지 연동', '자체 호스팅'],
    },
    highlights: {
      'zh-CN': ['跨会话记忆与 Skills 技能沉淀', '支持微信、飞书、钉钉、QQ 等 10+ 平台', '兼容 Qwen、GLM、Kimi、DeepSeek 等模型', '60 秒部署，一条命令从 OpenClaw 迁移'],
      'en-US': ['Cross-session memory and reusable skills', 'Support for 10+ platforms including WeChat, Feishu, DingTalk, and QQ', 'Works with models such as Qwen, GLM, Kimi, and DeepSeek', 'Deploy in 60 seconds or migrate from OpenClaw with one command'],
      'ja-JP': ['セッションをまたぐ記憶とスキル蓄積', 'WeChat、Feishu、DingTalk、QQなど10以上のプラットフォームに対応', 'Qwen、GLM、Kimi、DeepSeekなどのモデルを利用可能', '60秒でデプロイ、OpenClawから1コマンドで移行'],
      'ko-KR': ['세션을 넘는 기억과 스킬 축적', '위챗, 페이서, 딩톡, QQ 등 10개 이상 플랫폼 지원', 'Qwen, GLM, Kimi, DeepSeek 등 모델 호환', '60초 배포, OpenClaw에서 한 명령으로 이전'],
    },
  },
  {
    name: 'AISS 绿盟大模型安全智链社区',
    url: 'https://aiss.nsfocus.com',
    color: '#b8860b',
    seal: { 'zh-CN': '安全', 'en-US': 'Security', 'ja-JP': '安全', 'ko-KR': '보안' },
    slogan: {
      'zh-CN': '大模型安全知识库与威胁矩阵',
      'en-US': 'A knowledge base and threat matrix for LLM security',
      'ja-JP': 'LLMセキュリティのナレッジベースと脅威マトリクス',
      'ko-KR': '대규모 언어 모델 보안 지식 기반과 위협 매트릭스',
    },
    desc: {
      'zh-CN': '绿盟科技推出的大模型安全社区，提供安全知识库、AI 攻击案例库、类 Claw 威胁矩阵与越狱攻击技术体系，帮助 AI 安全研究者理解并防御大模型面临的风险。',
      'en-US': 'An LLM security community from NSFOCUS, offering a knowledge base, an AI attack case library, a Claw-like threat matrix, and a taxonomy of jailbreak techniques for security researchers and practitioners.',
      'ja-JP': '绿盟科技によるLLMセキュリティコミュニティ。ナレッジベース、攻撃事例、Claw系脅威マトリクス、ジェイルブレイク技法の体系を提供し、研究者や実務者がリスクを理解し防御できるよう支援します。',
      'ko-KR': 'NSFOCUS의 대규모 언어 모델 보안 커뮤니티입니다. 보안 지식 기반, AI 공격 사례, Claw형 위협 매트릭스, 탈옥 기법 체계를 제공해 연구자와 실무자가 위험을 이해하고 방어하도록 돕습니다.',
    },
    tags: {
      'zh-CN': ['AI 安全', '威胁矩阵', '越狱攻击', '案例库', '知识库'],
      'en-US': ['AI security', 'Threat matrix', 'Jailbreaks', 'Case library', 'Knowledge base'],
      'ja-JP': ['AIセキュリティ', '脅威マトリクス', 'ジェイルブレイク', '事例集', 'ナレッジベース'],
      'ko-KR': ['AI 보안', '위협 매트릭스', '탈옥 공격', '사례库', '지식 기반'],
    },
    highlights: {
      'zh-CN': ['覆盖训练、推理与部署全链路的大模型安全知识库', '系统化 AI 攻击分类的类 Claw 威胁矩阵', '越狱攻击技术体系与攻防实战参考', '基于真实场景的 AI 攻击案例分析'],
      'en-US': ['Security knowledge covering training, inference, and deployment', 'A Claw-like matrix for systematic attack classification', 'Jailbreak techniques and practical attack-and-defence references', 'Analysis of AI attacks in real-world settings'],
      'ja-JP': ['トレーニング、推論、デプロイを網羅するセキュリティ知識', '攻撃を体系的に分類するClaw系脅威マトリクス', 'ジェイルブレイク技法と攻防の実践資料', '実際の環境を対象とした攻撃事例の分析'],
      'ko-KR': ['학습, 추론, 배포 전 과정을 다루는 보안 지식', '공격을 체계적으로 분류하는 Claw형 위협 매트릭스', '탈옥 기법과 공방 실습 자료', '실제 상황의 AI 공격 사례 분석'],
    },
  },
]

function localize(values: Record<string, string>, locale: string, fallback: string) {
  return values[locale] ?? values['en-US'] ?? fallback
}

export function CommunityContent() {
  const { locale, t } = useI18n()
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 text-center">
        <span className="seal text-lg px-4 py-2 mb-4 inline-block">{t('community')}</span>
        <h1 className="font-serif text-3xl font-bold text-ink-900 dark:text-ink-100 mb-3">{t('communityTitle')}</h1>
        <p className="text-ink-500 dark:text-ink-600 max-w-xl mx-auto text-sm">{t('communityDescription')}</p>
      </div>
      <hr className="mb-10 border-ink-100" />
      <div className="space-y-6">
        {communities.map(community => (
          <a key={community.name} href={community.url} target="_blank" rel="noopener noreferrer" className="card group block p-6 transition-all hover:border-vermilion/40 h-full">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex items-center gap-3 sm:w-56 shrink-0">
                <span className="seal text-sm px-3 py-1.5" style={{ borderColor: community.color, color: community.color }}>
                  {localize(community.seal, locale, community.seal['zh-CN'])}
                </span>
                <div>
                  <h2 className="font-serif text-lg font-bold text-ink-900 dark:text-ink-100 group-hover:text-vermilion transition-colors">{community.name}</h2>
                  <p className="text-xs text-ink-400 dark:text-ink-600 mt-0.5">{localize(community.slogan, locale, community.slogan['zh-CN'])}</p>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-ink-600 dark:text-ink-400 mb-3 leading-relaxed line-clamp-3">{localize(community.desc, locale, community.desc['zh-CN'])}</p>
                <ul className="space-y-1.5 mb-3">
                  {community.highlights['en-US'].map((_, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs text-ink-500 dark:text-ink-500">
                      <span className="mt-1 h-1 w-1 rounded-full shrink-0" style={{ background: community.color }} />
                  {community.highlights[locale as keyof typeof community.highlights]?.[index]
                    ?? community.highlights['en-US'][index]}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {community.tags['en-US'].map((_, index) => (
                    <span key={index} className="text-[10px] px-2 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-500 dark:text-ink-600">
                      {community.tags[locale as keyof typeof community.tags]?.[index] ?? community.tags['en-US'][index]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
      <hr className="mb-8 mt-12 border-ink-100" />
      <div className="text-center">
        <p className="text-xs text-ink-400 dark:text-ink-600 mb-4">{t('publicCommunityNote')}</p>
        <Link href="/about" className="text-sm text-ink-500 hover:text-vermilion dark:text-ink-600">{t('contactLink')} →</Link>
      </div>
    </div>
  )
}
