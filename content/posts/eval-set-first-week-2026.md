---
title: 开学第一周先做评测集：20 条真实样本够用一学期
date: 2026-09-04T01:10:00.000Z
draft: false
description: 把暑期项目收口成可复跑的评测：固定模型版本，用 20 至 50 条真实样本记录通过率、延迟和单任务成本。
categories:
  - tutorials
tags:
  - 教程
  - 评测
  - 开学季
  - Evals
  - 工程化
image: covers/rag-system.svg
translations:
  en-US:
    title: >-
      First Week of School: Prioritize the Evaluation Set, 20 Real Samples Are
      Enough for the Whole Semester
    description: >-
      Wrap up summer projects into reproducible evaluations: lock in model
      versions, use 20 to 50 real samples to track pass rates, latency, and
      per-task costs.
  ja-JP:
    title: 新学期最初の1週間は評価セットを優先：20件の実サンプルで1学期間十分
    description: >-
      夏休みのプロジェクトを再実行可能な評価に仕上げる：モデルバージョンを固定し、20～50件の実サンプルを用いて合格率、レイテンシー、タスクごとのコストを記録する。
  ko-KR:
    title: '개학 첫 주는 먼저 평가 세트를: 20개 실제 샘플로 한 학기 충분'
    description: >-
      여름 프로젝트를 재실행 가능한 평가로 마무리하기: 모델 버전을 고정하고 20~50개의 실제 샘플을 사용해 통과율, 지연 시간,
      태스크별 비용을 기록한다.
  en-GB:
    title: >-
      First Week of School: Prioritize the Evaluation Set, 20 Real Samples Are
      Enough for the Whole Semester
    description: >-
      Wrap up summer projects into reproducible evaluations: lock in model
      versions, use 20 to 50 real samples to track pass rates, latency, and
      per-task costs.
---

## 先有表，再谈模型

开学后最容易发生的事，是继续换模型、改提示词，却说不清效果变好还是变坏。一套最小评测集能把这个问题关掉：样本固定、指标固定、每次改动只看三列数字。

规模不用大。覆盖主要场景的 **20 至 50 条** 就够日常回归；正式验收再扩到一两百条。关键是样本来自真实任务，而不是你想看到的标准问法。

## 收口三件套

1. **固定版本**：模型名、温度、检索库快照、提示词文件都写进 README。
2. **真实样本**：从自己用过的作业、客服记录或失败对话里抽，每条标注期望输出和失败类别。
3. **三列指标**：通过率、p95 延迟、单任务成本（输入 + 输出 + 工具 + 重试）。

Flash 档 API 把单次试错成本打到分钱级，反复跑失败样本已经可以当成每周作业，而不是「等有预算再测」。

## 本周就能做完的步骤

- 从日志或聊天记录里挑 10 条成功、10 条失败。
- 用同一套脚本连续跑两遍，确认分数可复现。
- 换一个更便宜的模型重跑，只保留「分数不掉、成本下降」的组合。

评测集一旦建好，这学期所有模型对比都有同一张表。秋招和课程作业也能直接引用这组数字。
