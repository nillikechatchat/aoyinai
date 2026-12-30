import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site'
import { getSortedPosts } from '@/lib/posts'
import { RoadmapContent } from '@/components/RoadmapContent'

export const metadata: Metadata = {
  title: 'AI learning roadmap',
  description: 'A seven-stage learning path from programming and mathematics to machine learning, deep learning, RAG, agents, fine-tuning, and deployment.',
  alternates: { canonical: `${siteConfig.url}/roadmap` }
}

const stages = [
  {
    stage: '第一阶段',
    title: '编程与数学基础',
    seal: '基础',
    color: 'var(--sky-water)',
    weeks: '4-8 周',
    weeksCount: [4, 8],
    items: [
      { topic: 'Python 基础', desc: '变量、函数、面向对象、装饰器、生成器、异常处理' },
      { topic: 'NumPy & Pandas', desc: '数组操作、数据清洗、DataFrame 常用方法' },
      { topic: '数学基础', desc: '线性代数（矩阵运算）、概率统计、微积分（梯度下降直觉）' },
      { topic: 'Git & 命令行', desc: '版本控制、分支管理、Linux 基本操作' },
    ],
    related: ['ai-cross-major-guide']
  },
  {
    stage: '第二阶段',
    title: '机器学习入门',
    seal: 'ML',
    color: 'var(--sky-gold)',
    weeks: '6-10 周',
    weeksCount: [6, 10],
    items: [
      { topic: '经典算法', desc: '线性回归、逻辑回归、决策树、随机森林、SVM、KNN' },
      { topic: '模型评估', desc: '交叉验证、AUC-ROC、精确率/召回率、过拟合与正则化' },
      { topic: '特征工程', desc: '缺失值处理、编码、归一化、特征选择、降维（PCA）' },
      { topic: 'Scikit-learn 实战', desc: 'Pipeline、GridSearch、模型持久化' },
    ],
    related: ['contest-validation', 'ai-competitions-2026']
  },
  {
    stage: '第三阶段',
    title: '深度学习与 CV/NLP',
    seal: 'DL',
    color: 'var(--sky-peach)',
    weeks: '8-12 周',
    weeksCount: [8, 12],
    items: [
      { topic: '神经网络基础', desc: '前馈网络、反向传播、激活函数、BatchNorm、Dropout' },
      { topic: 'CNN 与计算机视觉', desc: 'ResNet、目标检测（YOLO）、图像分割、迁移学习' },
      { topic: 'RNN/LSTM 与时序', desc: '序列建模、Attention 机制、Transformer 原理' },
      { topic: 'PyTorch 实战', desc: 'Dataset/DataLoader、自定义层、混合精度、多卡训练' },
    ],
    related: ['ai-major-guide']
  },
  {
    stage: '第四阶段',
    title: '大模型与 Prompt 工程',
    seal: 'LLM',
    color: 'var(--sky-gold)',
    weeks: '4-8 周',
    weeksCount: [4, 8],
    items: [
      { topic: 'Transformer 深入', desc: 'Self-Attention、Multi-Head、位置编码、KV Cache' },
      { topic: 'Prompt 工程', desc: 'Zero-shot、Few-shot、CoT、ReAct、系统提示词设计' },
      { topic: '主流大模型对比', desc: 'GPT-4o、Claude、Gemini、Qwen、DeepSeek、Kimi 等选型' },
      { topic: 'API 调用实战', desc: 'OpenAI/Anthropic/通义千问 SDK、Function Calling、流式输出' },
    ],
    related: ['prompt-engineering-guide']
  },
  {
    stage: '第五阶段',
    title: 'RAG 与向量数据库',
    seal: 'RAG',
    color: 'var(--sky-water)',
    weeks: '4-6 周',
    weeksCount: [4, 6],
    items: [
      { topic: 'Embedding 原理', desc: '文本向量化、余弦相似度、语义搜索' },
      { topic: '向量数据库', desc: 'FAISS、Milvus、Pinecone、Weaviate、Chroma 选型与部署' },
      { topic: 'RAG Pipeline', desc: '文档解析→分块→Embedding→检索→重排→生成' },
      { topic: '进阶优化', desc: 'HyDE、多路召回、父子文档、Self-RAG、GraphRAG' },
    ],
    related: ['rag-hands-on', 'rag-evidence-check']
  },
  {
    stage: '第六阶段',
    title: 'Agent 与多智能体',
    seal: 'Agent',
    color: 'var(--sky-peach)',
    weeks: '4-8 周',
    weeksCount: [4, 8],
    items: [
      { topic: 'Agent 框架', desc: 'LangChain、LlamaIndex、AutoGen、CrewAI、Dify' },
      { topic: '工具调用', desc: 'Function Calling、MCP 协议、工具注册与调度' },
      { topic: '记忆与规划', desc: '短期记忆、长期记忆、任务分解、ReAct/Plan-and-Execute' },
      { topic: '多智能体协作', desc: '角色分工、通信协议、人机协同、T-agent 框架' },
    ],
    related: ['t-agent-architecture', 'agent-handoff-receipt']
  },
  {
    stage: '第七阶段',
    title: '微调与部署实战',
    seal: '部署',
    color: 'var(--sky-gold)',
    weeks: '4-8 周',
    weeksCount: [4, 8],
    items: [
      { topic: '模型微调', desc: 'LoRA、QLoRA、SFT、RLHF、DPO、数据集构建' },
      { topic: '推理优化', desc: '量化（GPTQ/AWQ/GGUF）、vLLM、TGI、TensorRT-LLM' },
      { topic: '部署上线', desc: 'Docker 容器化、FastAPI、K8s 编排、GPU 服务器选型' },
      { topic: '竞赛实战', desc: 'Kaggle 入门、比赛策略、特征工程与模型集成' },
    ],
    related: ['free-gpu-resources', 'hackathon-winning-tips']
  }
]

export default function RoadmapPage() {
  return (
    <RoadmapContent stages={stages} posts={getSortedPosts()} />
  )
}
