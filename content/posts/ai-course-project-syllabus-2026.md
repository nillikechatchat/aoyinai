---
title: 把课程大作业写成产品：从选题到答辩的四步证据链
date: 2026-09-04T02:40:00.000Z
draft: false
description: 开学季课程项目不要从框架选型开始。先写用户、指标和失败标准，再决定用 RAG 还是 Agent。
categories:
  - majors
tags:
  - 升学就业
  - 课程设计
  - 项目制学习
  - 答辩
  - 开学季
image: covers/ai-major.svg
translations:
  en-US:
    title: >-
      Turn Your Course Capstone Project into a Product: A Four-Step Evidence
      Chain from Topic Selection to Defense
    description: >-
      Back-to-school course projects should not start with framework selection.
      First define your target users, key metrics, and failure criteria, then
      decide whether to use RAG or Agent.
  ko-KR:
    title: '과제 대작을 제품으로 작성하기: 주제 선정부터 답변까지의 4단계 증거 사슬'
    description: >-
      개학 시즌 수업 과제 프로젝트는 프레임워크 선정부터 시작하지 마세요. 먼저 사용자, 지표, 실패 기준을 정리한 다음 RAG를 쓸지
      Agent를 쓸지 결정하세요.
  ja-JP:
    title: コースの大課題を製品として書き上げる：テーマ選定から口頭試問までの4ステップの証拠の連鎖
    description: >-
      新学期のコースプロジェクトはフレームワーク選定から始めないでください。まずユーザー、指標、失敗基準を定義し、その後にRAGを利用するかAgentを利用するかを決定しましょう。
  en-GB:
    title: >-
      Turn Your Course Capstone Project into a Product: A Four-Step Evidence
      Chain from Topic Selection to Defense
    description: >-
      Back-to-school course projects should not start with framework selection.
      First define your target users, key metrics, and failure criteria, then
      decide whether to use RAG or Agent.
---

## 选题先写「谁会用、怎样算成功」

很多课程大作业第一周就在比较框架。更省时间的顺序是：找一个真实使用者（同学、实验室、社团），写下三句——他们现在怎么做、痛点是什么、两周后怎样算改善。指标必须可数：少花的时间、少犯的错、多覆盖的样本。

没有这三句，后面的模型选择都在空转。

## 四步证据链

1. **问题卡片**：用户、场景、成功标准，一页纸。
2. **基线**：不用大模型时的做法和耗时。
3. **最小系统**：只解决主路径，评测集同步建立。
4. **答辩材料**：对比表、失败案例、下一步限制。

答辩时评委问「为什么用 Agent」，证据链能回答：基线已经碰到上限，评测集上的失败类型需要工具调用。答不上来，就先做检索问答。
