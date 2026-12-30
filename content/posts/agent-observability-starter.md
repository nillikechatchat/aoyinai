---
title: 把 Agent 做成可排错的系统：一张任务追踪表跑通首个闭环
date: 2026-08-07T02:00:00.000Z
draft: false
description: 用任务 ID、阶段耗时、工具结果和人工复核四类字段，为第一个 Agent 项目建立可观测闭环。
categories:
  - tutorials
tags:
  - Agent
  - 可观测性
  - 实战
  - 任务追踪
image: covers/t-agent.svg
translations:
  en-US:
    title: >-
      Build Agent as a Debuggable System: Run Through the First Closed Loop with
      a Single Task Tracking Sheet
    description: >-
      Use four categories of fields—Task ID, stage duration, tool outputs, and
      manual review—to establish an observable closed loop for the first Agent
      project.
    available: true
  ja-JP:
    title: Agentをデバッグ可能なシステムにする：タスク追跡表1枚で最初のフィードバックループを回す
    description: 最初のエージェントプロジェクト向けに、タスクID、段階所要時間、ツール結果、手動レビューの4種類のフィールドを用いて観測可能な閉ループを構築する。
    available: true
  en-GB:
    title: >-
      Build Agent as a Debuggable System: Run Through the First Closed Loop with
      a Single Task Tracking Sheet
    description: >-
      Use four categories of fields—Task ID, stage duration, tool outputs, and
      manual review—to establish an observable closed loop for the first Agent
      project.
  ko-KR:
    title: 'Agent를 디버깅 가능한 시스템으로 만들기: 작업 추적표로 첫 번째 폐쇄 루프 구축'
    description: >-
      첫 번째 Agent 프로젝트에 작업 ID, 단계별 소요 시간, 도구 결과, 수동 검토 4가지 유형의 필드를 활용해 관측 가능한
      폐루프를 구축하세요.
    available: true
---

## 先记录，再优化

Agent 出错时，先回答四个问题：任务在哪里停住、模型花了多久、工具返回了什么、谁确认了结果。为每次运行生成任务 ID，并将每个阶段写入同一条记录。

| 字段 | 用途 |
| --- | --- |
| task_id | 串联一次完整执行 |
| stage | 区分规划、检索、工具调用与生成 |
| duration_ms | 定位耗时瓶颈 |
| outcome | 记录成功、失败和待人工确认 |

## 最小闭环

从一个高频任务开始，例如“读取需求并生成待办”。先保存输入摘要和输出，再接入检索或外部工具。高风险动作保留人工确认点，失败时保存错误上下文与重试次数。

可观测记录会把一次演示变成可复盘的工程系统。下一次优化只选择一个指标：成功率、耗时或人工介入率。
