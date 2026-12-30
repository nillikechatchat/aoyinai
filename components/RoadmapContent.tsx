'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n/provider'
import type { Post } from '@/lib/posts'
import { getLocalizedPost } from '@/lib/post-localization'

export interface RoadmapStage {
  stage: string
  title: string
  seal: string
  color: string
  weeks: string
  weeksCount: number[]
  related: string[]
  items: { topic: string; desc: string }[]
  translations?: Record<string, {
    stage?: string
    title?: string
    seal?: string
    items?: { topic: string; desc: string }[]
  }>
}

const stageTranslations: Record<number, Record<string, {
  stage?: string
  title?: string
  seal?: string
  items?: { topic: string; desc: string }[]
}>> = {
  0: {
    'en-US': { stage: 'Stage 1', title: 'Programming and mathematics', seal: 'Basics', items: [
      { topic: 'Python fundamentals', desc: 'Variables, functions, object-oriented programming, decorators, generators, and error handling' },
      { topic: 'NumPy & Pandas', desc: 'Array operations, data cleaning, and common DataFrame methods' },
      { topic: 'Mathematics', desc: 'Linear algebra, probability and statistics, and an intuition for gradients and calculus' },
      { topic: 'Git & the command line', desc: 'Version control, branch management, and essential Linux commands' },
    ] },
    'ja-JP': { stage: 'ステージ1', title: 'プログラミングと数学の基礎', seal: '基礎', items: [
      { topic: 'Pythonの基礎', desc: '変数、関数、オブジェクト指向、デコレータ、ジェネレータ、例外処理' },
      { topic: 'NumPyとPandas', desc: '配列操作、データクリーニング、DataFrameの主要メソッド' },
      { topic: '数学の基礎', desc: '線形代数、確率統計、勾配と微分積分の直感' },
      { topic: 'Gitとコマンドライン', desc: 'バージョン管理、ブランチ管理、Linuxの基本操作' },
    ] },
    'ko-KR': { stage: '1단계', title: '프로그래밍과 수학 기초', seal: '기초', items: [
      { topic: 'Python 기초', desc: '변수, 함수, 객체 지향, 데코레이터, 제너레이터, 예외 처리' },
      { topic: 'NumPy와 Pandas', desc: '배열 연산, 데이터 정제, 주요 DataFrame 메서드' },
      { topic: '수학 기초', desc: '선형대수, 확률 통계, 미분과 기울기의 직관' },
      { topic: 'Git과 명령줄', desc: '버전 관리, 브랜치 관리, Linux 기본 명령' },
    ] },
  },
  1: {
    'en-US': { stage: 'Stage 2', title: 'Machine learning', seal: 'ML', items: [
      { topic: 'Classic algorithms', desc: 'Linear and logistic regression, decision trees, random forests, SVM, and KNN' },
      { topic: 'Model evaluation', desc: 'Cross-validation, AUC-ROC, precision and recall, overfitting, and regularisation' },
      { topic: 'Feature engineering', desc: 'Missing values, encoding, normalisation, feature selection, and PCA' },
      { topic: 'Scikit-learn in practice', desc: 'Pipelines, grid search, and model persistence' },
    ] },
    'ja-JP': { stage: 'ステージ2', title: '機械学習入門', seal: 'ML', items: [
      { topic: '古典的アルゴリズム', desc: '線形回帰、ロジスティック回帰、決定木、ランダムフォレスト、SVM、KNN' },
      { topic: 'モデル評価', desc: '交差検証、AUC-ROC、適合率と再現率、過学習、正則化' },
      { topic: '特徴量エンジニアリング', desc: '欠損値処理、エンコード、正規化、特徴選択、PCA' },
      { topic: 'Scikit-learn実践', desc: 'パイプライン、グリッドサーチ、モデルの永続化' },
    ] },
    'ko-KR': { stage: '2단계', title: '기계 학습 입문', seal: 'ML', items: [
      { topic: '고전 알고리즘', desc: '선형·로지스틱 회귀, 결정 트리, 랜덤 포레스트, SVM, KNN' },
      { topic: '모델 평가', desc: '교차 검증, AUC-ROC, 정밀도·재현율, 과적합, 정규화' },
      { topic: '특성 공학', desc: '결측치 처리, 인코딩, 정규화, 특성 선택, PCA' },
      { topic: 'Scikit-learn 실습', desc: '파이프라인, 그리드 탐색, 모델 저장' },
    ] },
  },
  2: {
    'en-US': { stage: 'Stage 3', title: 'Deep learning and CV/NLP', seal: 'DL', items: [
      { topic: 'Neural networks', desc: 'Feed-forward networks, backpropagation, activations, batch normalisation, and dropout' },
      { topic: 'CNNs and computer vision', desc: 'ResNet, object detection with YOLO, segmentation, and transfer learning' },
      { topic: 'RNNs, LSTMs, and sequences', desc: 'Sequence modelling, attention, and the Transformer architecture' },
      { topic: 'PyTorch in practice', desc: 'Datasets and loaders, custom layers, mixed precision, and multi-GPU training' },
    ] },
    'ja-JP': { stage: 'ステージ3', title: '深層学習とCV/NLP', seal: 'DL', items: [
      { topic: 'ニューラルネットワークの基礎', desc: '順伝播、逆伝播、活性化関数、BatchNorm、Dropout' },
      { topic: 'CNNとコンピュータビジョン', desc: 'ResNet、YOLOによる物体検出、セグメンテーション、転移学習' },
      { topic: 'RNN/LSTMと時系列', desc: '系列モデリング、Attention、Transformerの原理' },
      { topic: 'PyTorch実践', desc: 'Dataset/DataLoader、独自層、混合精度、マルチGPU学習' },
    ] },
    'ko-KR': { stage: '3단계', title: '딥러닝과 CV/NLP', seal: 'DL', items: [
      { topic: '신경망 기초', desc: '순전파, 역전파, 활성화 함수, 배치 정규화, 드롭아웃' },
      { topic: 'CNN과 컴퓨터 비전', desc: 'ResNet, YOLO 객체 탐지, 분할, 전이 학습' },
      { topic: 'RNN/LSTM과 시퀀스', desc: '시퀀스 모델링, 어텐션, Transformer 원리' },
      { topic: 'PyTorch 실습', desc: 'Dataset/DataLoader, 사용자 정의 계층, 혼합 정밀도, 다중 GPU 학습' },
    ] },
  },
  3: {
    'en-US': { stage: 'Stage 4', title: 'Large language models and prompt engineering', seal: 'LLM', items: [
      { topic: 'Transformers in depth', desc: 'Self-attention, multi-head attention, positional encoding, and KV caching' },
      { topic: 'Prompt engineering', desc: 'Zero-shot, few-shot, chain of thought, ReAct, and system-prompt design' },
      { topic: 'Comparing major models', desc: 'Choosing among GPT-4o, Claude, Gemini, Qwen, DeepSeek, and Kimi' },
      { topic: 'Working with APIs', desc: 'OpenAI, Anthropic, and Qwen SDKs, function calling, and streaming output' },
    ] },
    'ja-JP': { stage: 'ステージ4', title: '大規模言語モデルとプロンプト', seal: 'LLM', items: [
      { topic: 'Transformerを詳しく学ぶ', desc: 'Self-Attention、Multi-Head、位置符号化、KV Cache' },
      { topic: 'プロンプトエンジニアリング', desc: 'Zero-shot、Few-shot、CoT、ReAct、システムプロンプト設計' },
      { topic: '主要モデルの比較', desc: 'GPT-4o、Claude、Gemini、Qwen、DeepSeek、Kimiの選定' },
      { topic: 'API実践', desc: 'OpenAI、Anthropic、通義千問SDK、Function Calling、ストリーミング' },
    ] },
    'ko-KR': { stage: '4단계', title: '대규모 언어 모델과 프롬프트', seal: 'LLM', items: [
      { topic: 'Transformer 심화', desc: '셀프 어텐션, 멀티 헤드, 위치 인코딩, KV 캐시' },
      { topic: '프롬프트 엔지니어링', desc: '제로샷, 퓨샷, 사고의 연쇄, ReAct, 시스템 프롬프트 설계' },
      { topic: '주요 모델 비교', desc: 'GPT-4o, Claude, Gemini, Qwen, DeepSeek, Kimi 선택' },
      { topic: 'API 실습', desc: 'OpenAI, Anthropic, Qwen SDK, 함수 호출, 스트리밍' },
    ] },
  },
  4: {
    'en-US': { stage: 'Stage 5', title: 'RAG and vector databases', seal: 'RAG', items: [
      { topic: 'Embeddings', desc: 'Text vectorisation, cosine similarity, and semantic search' },
      { topic: 'Vector databases', desc: 'Choosing and deploying FAISS, Milvus, Pinecone, Weaviate, or Chroma' },
      { topic: 'RAG pipeline', desc: 'Parse, chunk, embed, retrieve, rerank, and generate' },
      { topic: 'Advanced optimisation', desc: 'HyDE, multi-way retrieval, parent-child documents, Self-RAG, and GraphRAG' },
    ] },
    'ja-JP': { stage: 'ステージ5', title: 'RAGとベクトルデータベース', seal: 'RAG', items: [
      { topic: 'Embeddingの原理', desc: 'テキストのベクトル化、コサイン類似度、意味検索' },
      { topic: 'ベクトルデータベース', desc: 'FAISS、Milvus、Pinecone、Weaviate、Chromaの選定と導入' },
      { topic: 'RAGパイプライン', desc: '文書解析、分割、埋め込み、検索、再ランキング、生成' },
      { topic: '高度な最適化', desc: 'HyDE、複数経路の検索、親子文書、Self-RAG、GraphRAG' },
    ] },
    'ko-KR': { stage: '5단계', title: 'RAG와 벡터 데이터베이스', seal: 'RAG', items: [
      { topic: '임베딩 원리', desc: '텍스트 벡터화, 코사인 유사도, 의미 검색' },
      { topic: '벡터 데이터베이스', desc: 'FAISS, Milvus, Pinecone, Weaviate, Chroma 선택과 배포' },
      { topic: 'RAG 파이프라인', desc: '문서 분석, 청크, 임베딩, 검색, 재정렬, 생성' },
      { topic: '고급 최적화', desc: 'HyDE, 다중 검색, 부모-자식 문서, Self-RAG, GraphRAG' },
    ] },
  },
  5: {
    'en-US': { stage: 'Stage 6', title: 'Agents and multi-agent systems', seal: 'Agent', items: [
      { topic: 'Agent frameworks', desc: 'LangChain, LlamaIndex, AutoGen, CrewAI, and Dify' },
      { topic: 'Tool calling', desc: 'Function calling, the MCP protocol, tool registration, and orchestration' },
      { topic: 'Memory and planning', desc: 'Short- and long-term memory, task decomposition, ReAct, and plan-and-execute' },
      { topic: 'Multi-agent collaboration', desc: 'Roles, communication protocols, human-agent teamwork, and the T-agent framework' },
    ] },
    'ja-JP': { stage: 'ステージ6', title: 'エージェントとマルチエージェント', seal: 'Agent', items: [
      { topic: 'エージェントフレームワーク', desc: 'LangChain、LlamaIndex、AutoGen、CrewAI、Dify' },
      { topic: 'ツール呼び出し', desc: 'Function Calling、MCPプロトコル、ツール登録と調整' },
      { topic: '記憶と計画', desc: '短期・長期記憶、タスク分解、ReAct、Plan-and-Execute' },
      { topic: 'マルチエージェント協働', desc: '役割、通信プロトコル、人とAIの協働、T-agentフレームワーク' },
    ] },
    'ko-KR': { stage: '6단계', title: '에이전트와 멀티 에이전트', seal: '에이전트', items: [
      { topic: '에이전트 프레임워크', desc: 'LangChain, LlamaIndex, AutoGen, CrewAI, Dify' },
      { topic: '도구 호출', desc: '함수 호출, MCP 프로토콜, 도구 등록과 조정' },
      { topic: '기억과 계획', desc: '단기·장기 기억, 작업 분해, ReAct, 계획 후 실행' },
      { topic: '멀티 에이전트 협업', desc: '역할, 통신 프로토콜, 인간과 AI 협업, T-agent 프레임워크' },
    ] },
  },
  6: {
    'en-US': { stage: 'Stage 7', title: 'Fine-tuning and deployment', seal: 'Deploy', items: [
      { topic: 'Fine-tuning', desc: 'LoRA, QLoRA, SFT, RLHF, DPO, and dataset construction' },
      { topic: 'Inference optimisation', desc: 'Quantisation with GPTQ, AWQ, and GGUF; vLLM, TGI, and TensorRT-LLM' },
      { topic: 'Deployment', desc: 'Docker, FastAPI, Kubernetes, and choosing GPU servers' },
      { topic: 'Competition practice', desc: 'Getting started with Kaggle, competition strategy, feature engineering, and ensembles' },
    ] },
    'ja-JP': { stage: 'ステージ7', title: 'ファインチューニングとデプロイ', seal: '運用', items: [
      { topic: 'ファインチューニング', desc: 'LoRA、QLoRA、SFT、RLHF、DPO、データセット構築' },
      { topic: '推論の最適化', desc: '量子化（GPTQ/AWQ/GGUF）、vLLM、TGI、TensorRT-LLM' },
      { topic: 'デプロイ', desc: 'Docker、FastAPI、Kubernetes、GPUサーバー選定' },
      { topic: 'コンペティション実践', desc: 'Kaggle入門、戦略、特徴量エンジニアリング、アンサンブル' },
    ] },
    'ko-KR': { stage: '7단계', title: '미세 조정과 배포', seal: '배포', items: [
      { topic: '미세 조정', desc: 'LoRA, QLoRA, SFT, RLHF, DPO, 데이터셋 구성' },
      { topic: '추론 최적화', desc: '양자화(GPTQ/AWQ/GGUF), vLLM, TGI, TensorRT-LLM' },
      { topic: '배포', desc: 'Docker, FastAPI, Kubernetes, GPU 서버 선택' },
      { topic: '대회 실습', desc: 'Kaggle 입문, 대회 전략, 특성 공학, 앙상블' },
    ] },
  },
}

export function RoadmapContent({ stages, posts }: { stages: RoadmapStage[]; posts: Post[] }) {
  const { locale, t } = useI18n()
  const titles = new Map(posts.map(post => [post.id, post.title]))
  const localizedTitles = new Map(posts.map(post => [post.id, getLocalizedPost(post, locale).title]))
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 text-center">
        <span className="seal text-lg px-4 py-2 mb-4 inline-block">{t('roadmap')}</span>
        <h1 className="font-serif text-3xl font-bold text-ink-900 dark:text-ink-100 mb-3">{t('roadmapTitle')}</h1>
        <p className="text-ink-500 dark:text-ink-600 max-w-xl mx-auto text-sm">{t('roadmapIntro')}</p>
      </div>
      <hr className="mb-10 border-ink-100" />
      <div className="relative border-l-2 border-ink-200/30 pl-6 dark:border-ink-800/30 sm:pl-8">
        {stages.map((stage, index) => {
          const translations = stageTranslations[index] ?? {}
          if (!stage) return null
          const translated = translations[locale] ?? translations['en-US'] ?? {
            stage: stage.stage,
            title: stage.title,
            seal: stage.seal,
            items: stage.items,
          }
          const items = translated.items ?? stage.items
          return (
            <div key={index} className="relative mb-10 last:mb-0">
              <span className="absolute -left-[13px] top-6 h-6 w-6 rounded-full border-2 bg-rice text-center text-[10px] font-bold leading-5 dark:bg-ink-950" style={{ borderColor: stage.color, color: stage.color }}>{Number(index) + 1}</span>
              <div className="card p-5">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="seal text-[10px] px-1.5 py-0.5" style={{ borderColor: stage.color, color: stage.color }}>{translated.seal}</span>
                  <h2 className="font-serif text-lg font-bold text-ink-900 dark:text-ink-100">{translated.stage}：{translated.title}</h2>
                  <span className="ml-auto rounded-full border border-ink-200/30 px-2.5 py-0.5 text-[11px] text-ink-500 dark:border-ink-800/30 dark:text-ink-600">
                    {locale === 'zh-CN' ? stage.weeks : t('durationWeeks', { count: `${stage.weeksCount[0]}–${stage.weeksCount[1]}` })}
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {items.map(item => (
                    <div key={item.topic} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: stage.color }} />
                      <div>
                        <span className="text-sm font-medium text-ink-800 dark:text-ink-200">{item.topic}</span>
                        <p className="text-xs text-ink-500 dark:text-ink-600 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {stage.related.some(id => titles.has(id)) && (
                  <div className="mt-4 flex flex-col items-start">
                    <span className="text-xs text-ink-500 dark:text-ink-600">{t('relatedArticles')}</span>
                    {stage.related.filter(id => titles.has(id)).map(id => (
                      <Link key={id} href={`/blog/${id}`} className="max-w-full break-words py-2.5 text-sm leading-6 text-[var(--sky-gold)] underline-offset-4 hover:underline focus-visible:underline">
                        {localizedTitles.get(id)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
      <hr className="mb-8 mt-12 border-ink-100" />
      <div className="text-center">
        <p className="text-xs text-ink-400 dark:text-ink-600 mb-4">{t('roadmapNote')}</p>
        <div className="flex justify-center gap-4">
          <Link href="/blog" className="text-sm text-vermilion hover:underline">{t('allArticlesLink')} →</Link>
          <Link href="/about" className="text-sm text-ink-500 hover:text-vermilion dark:text-ink-600">{t('aboutLink')}</Link>
        </div>
      </div>
    </div>
  )
}
