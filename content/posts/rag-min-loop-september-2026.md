---
title: 新学期 RAG 最小闭环：先固定语料再接 Agent
date: 2026-09-04T01:20:00.000Z
draft: false
description: 开学项目最稳的路径是先跑通检索问答：固定一份语料、一套评测问句，确认命中率后再加工具和多 Agent。
categories:
  - tutorials
tags:
  - 教程
  - RAG
  - 检索
  - Agent
  - 开学季
image: covers/rag-system.svg
translations:
  en-US:
    title: >-
      New Semester RAG Minimum Closed Loop: Fix the Corpus First, Then Add
      Agents
    description: >-
      The most stable path for a new semester project is to first get retrieval
      Q&A working: fix a set of corpus and evaluation questions, confirm the hit
      rate, then add tools and multi-Agent.
  ja-JP:
    title: 新学期RAG最小閉ループ：まずコーパスを固定してからエージェントを導入
    description: >-
      新学期のプロジェクトで最も確実な進め方は、まず検索型Q&Aを動作させることです。コーパスと評価用質問セットを固定し、ヒット率を確認してから、ツールとマルチエージェントを追加します。
  ko-KR:
    title: '새 학기 RAG 최소 폐루프: 먼저 코퍼스를 고정한 후 에이전트 추가'
    description: >-
      새 학기 프로젝트의 가장 안정적인 경로는 먼저 검색 기반 Q&A를 구동하는 것입니다. 코퍼스와 평가용 질문 세트를 고정한 후 적중률을
      확인하고, 그 다음 도구와 멀티 에이전트를 추가합니다.
  en-GB:
    title: >-
      New Semester RAG Minimum Closed Loop: Fix the Corpus First, Then Add
      Agents
    description: >-
      The most stable path for a new semester project is to first get retrieval
      Q&A working: fix a set of corpus and evaluation questions, confirm the hit
      rate, then add tools and multi-Agent.
---

## Agent 之前，先证明检索有效

很多开学项目一上来就接工具调用和多 Agent，结果分不清失败来自检索、生成还是编排。更稳的顺序是：**先固定语料，跑通「问句 → 命中片段 → 可引用回答」**，再决定要不要加 Agent。

最小闭环只需要四样东西：一份不超过 50 篇的语料、20 条带标准答案的问句、一个向量库快照、一份命中率表格。

## 怎么判断「可以加 Agent 了」

- 问句能在前 5 条检索结果里找到依据，比例稳定在可接受区间。
- 回答必须带来源编号，无法引用时明确说不知道。
- 延迟和成本有基线，加工具后可以对比「值不值得」。

还没达到这三条，加路由和子 Agent 只会放大噪声。开学两周内把检索闭环做扎实，比先做一个会调用十个工具的演示更有后续。

## 一份可展示的作业结构

README 里写清语料范围、切分方式、embedding 模型、Top-K 和失败样例。面试或课程答辩时，评委问「为什么加 Agent」，你可以拿出命中率表，说明检索已经碰到上限。
