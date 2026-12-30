---
title: 把课表当成产品场景：一周内可验证的三个校园微需求
date: 2026-09-04T06:20:00.000Z
draft: false
description: 开学第一周最容易落地的 AI 场景是课表冲突、文献阅读和实验记录。先找一位真实同学核对问题，再设计可数的改善指标。
categories:
  - inspiration
tags:
  - 灵感
  - 开学季
  - 校园
  - 产品场景
  - 微项目
image: covers/ai-major.svg
translations:
  en-US:
    title: >-
      Treat the class schedule as a product scenario: Three campus micro-needs
      verifiable within a week
    description: >-
      The AI scenarios easiest to implement in the first week of school are
      schedule conflicts, literature reading, and lab record-keeping. First
      verify the problem with a real student, then design quantifiable
      improvement metrics.
  ja-JP:
    title: 時間割をプロダクトシナリオとして捉える：1週間で検証可能な3つのキャンパス向けマイクロニーズ
    description: >-
      新学期最初の1週間で最も導入が容易なAIシナリオは、時間割の競合、文献閲覧、実験記録の3つです。まず実際の学生に問題を確認し、定量化可能な改善指標を設計してください。
  ko-KR:
    title: '시간표를 프로덕트 시나리오로 간주하기: 1주일 내 검증 가능한 3개의 캠퍼스 마이크로 니즈'
    description: >-
      개학 첫 주에 가장 도입이 쉬운 AI 시나리오는 시간표 충돌, 문헌 독서, 실험 기록입니다. 먼저 실제 학생에게 문제를 확인한 후,
      정량화 가능한 개선 지표를 설계하세요.
  en-GB:
    title: >-
      Treat the class schedule as a product scenario: Three campus micro-needs
      verifiable within a week
    description: >-
      The AI scenarios easiest to implement in the first week of school are
      schedule conflicts, literature reading, and lab record-keeping. First
      verify the problem with a real student, then design quantifiable
      improvement metrics.
---

## 场景要小到一周能验证

「做个校园大模型助手」太大。改成三个可验证的微需求：

1. **课表冲突**：输入两份课表，输出冲突时段和可调换建议，指标是人工核对正确率。
2. **文献初筛**：针对一门课的 10 篇指定阅读，输出每篇的问题、方法和局限，指标是老师或助教的可用率。
3. **实验记录归档**：把杂乱笔记整理成可复现步骤，指标是同学按文档能否独立复现。

每个需求只服务一位真实使用者，先面谈再开发。没有使用者的项目，评测集也无从谈起。

Flash 档 API 足够支撑这些任务的评测循环。做完一个微需求，再决定要不要扩成 Agent。开学季真正稀缺的是被验证过的问题，而不是又一个聊天窗口。
