---
title: RAG 系统优化实战：从召回偏低到答案可用的七个关键调整
date: 2026-08-12T02:00:00.000Z
draft: false
description: 基于社区最新复盘，梳理 RAG 项目中召回率低、答案跑偏、上下文溢出等高频问题的成因与调优路径。
categories:
  - tutorials
tags:
  - RAG
  - 向量数据库
  - 检索优化
  - Prompt
  - 教程
image: covers/rag-system.svg
translations:
  en-US:
    title: >-
      RAG System Optimization in Practice: 7 Key Adjustments from Low Recall to
      Usable Answers
    description: >-
      Based on the latest community post-mortems, this article breaks down the
      root causes of high-frequency issues in RAG projects—including low recall
      rate, off-track answers, and context overflow—and outlines corresponding
      optimization paths.
  ja-JP:
    title: RAGシステム最適化実践：低リコールから実用的な回答が得られるまでの7つの重要な調整
    description: >-
      最新のコミュニティの事後分析に基づき、RAGプロジェクトにおける低リコール率、回答の誤り、コンテキストオーバーフローなどの頻発問題の原因と最適化の道筋を整理します。
  ko-KR:
    title: 'RAG 시스템 최적화 실전: 낮은 리콜에서 사용 가능한 답변을 얻기 위한 7가지 핵심 조정'
    description: >-
      커뮤니티 최신 사후 분석을 기반으로 RAG 프로젝트에서 빈번히 발생하는 낮은 리콜률, 답변 비적합, 컨텍스트 오버플로 등의 원인과
      튜닝 방향을 정리했습니다.
  en-GB:
    title: >-
      RAG System Optimization in Practice: 7 Key Adjustments from Low Recall to
      Usable Answers
    description: >-
      Based on the latest community post-mortems, this article breaks down the
      root causes of high-frequency issues in RAG projects—including low recall
      rate, off-track answers, and context overflow—and outlines corresponding
      optimization paths.
---

## 问题往往不在模型

搭建 RAG 系统的初期，很多人会经历"传了文档却答不准"的阶段。把文档切完、向量化、存进数据库，提问时.top_k 取 5 条，结果答案要么漏了关键信息，要么把不相关的内容拼在一起。

实际项目中，检索链路比生成链路更容易成为瓶颈。模型再强，也救不回拿错了上下文的回答。

## 七个关键调整

### 1. 切片大小与重叠

文档切块时，单块控制在 200 到 500 字左右，块与块之间保留 10% 到 20% 的重叠。完全切断会导致上下文丢失，完全不重叠会让边界处的语义断裂。保留重叠后，跨块的连续概念更容易被完整召回。

### 2. 保留元数据

切片时同步保留来源文档标题、章节编号、页码等元数据。检索后把这些信息一起拼进 prompt，模型能更好地判断内容之间的从属关系，减少把 A 文档的观点误当成 B 文档结论的情况。

### 3. 查询重写

用户原始提问往往比较简短或口语化。在检索前先用模型做一次 Query Rewrite，把短句扩写成包含关键实体、同义表述和限定词的完整查询。重写后的查询在向量空间中的匹配质量通常更稳定。

### 4. 混合检索

纯向量检索擅长语义匹配，但对专有名词、编号、公式的精确匹配能力弱。把向量检索与关键词检索（BM25）做线性融合，可以让专有名词和核心概念的召回率明显提升。常见权重是向量 0.7 加 BM25 0.3，具体数值可以根据验证集调整。

### 5. 重排序

初召回取 top 20 到 top 50，再用交叉编码器做精排，把最相关的 3 到 5 条留下来送进生成阶段。重排序的成本主要在前向推理，但对答案质量的提升往往最明显。

### 6. Prompt 约束

生成 prompt 中明确三条规则：仅依据提供的资料作答；遇到资料冲突时列出差异而不是强行统一；回答后附上来源编号。约束越具体，模型越不容易发挥过头。

### 7. 失败路径可见

当检索结果的相关性分数低于阈值时，直接返回"资料中未找到明确依据"，而不是让模型凭常识补全。这个开关能大幅降低幻觉率，也让用户对系统的可信度有更准确的预期。

## 验证方式

用 20 到 50 条真实问题做离线验证，记录召回率、答案准确率和幻觉率。每次只改一个变量，不要同时调整切片大小和检索权重，否则无法判断哪个改动真正生效。

社区最新复盘显示，RAG 项目的前 80% 效果提升通常来自切片策略、混合检索和重排序这三个环节，而不是换更大的模型。
