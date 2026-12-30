---
title: 多 Agent 协作总丢上下文：一份交接契约让任务稳定流转
date: 2026-08-07T03:00:00.000Z
draft: false
description: 定义任务目标、已知事实、工具结果、风险和下一步动作，让多 Agent 在交接时保留可验证的上下文。
categories:
  - t-agent
tags:
  - T-agent
  - 多智能体
  - 上下文
  - 工作流
image: covers/t-agent.svg
translations:
  en-US:
    title: >-
      Multi-Agent Collaboration Keeps Losing Context: A Handover Contract for
      Stable Task Flow
    description: >-
      Define task objectives, known facts, tool results, risks, and next steps
      to ensure multi-agents retain verifiable context during handovers.
  ja-JP:
    title: マルチエージェント協業でコンテキストが失われる問題：タスクの安定した受け渡しを実現する引き継ぎ契約
    description: タスク目標、既知の事実、ツールの結果、リスク、次のアクションを定義し、マルチエージェントが引き継ぎ時に検証可能なコンテキストを保持できるようにする。
  ko-KR:
    title: '다중 에이전트 협업에서 문맥이 유실되는 문제: 안정적인 작업 흐름을 위한 인수인계 계약'
    description: >-
      작업 목표, 알려진 사실, 도구 결과, 위험, 다음 조치를 정의하여 다중 에이전트가 인수인계 시 검증 가능한 문맥을 유지할 수 있도록
      합니다.
  en-GB:
    title: >-
      Multi-Agent Collaboration Keeps Losing Context: A Handover Contract for
      Stable Task Flow
    description: >-
      Define task objectives, known facts, tool results, risks, and next steps
      to ensure multi-agents retain verifiable context during handovers.
---

## 交接需要结构化信息

Agent 之间传递自然语言摘要时，容易遗漏约束和工具结果。交接对象至少包含任务目标、输入来源、已验证事实、执行过的动作、待处理风险和下一步负责人。

## 每次交接都能复核

让接收方先确认关键信息，再执行下一步工具调用。工具结果保存为可追溯引用，高风险动作记录审批人和时间。出现异常时，协调 Agent 可以根据交接记录选择重试、回滚或转人工。

从两个角色的简单流程开始，例如“资料检索 Agent”交给“报告生成 Agent”。稳定后再加入评审或执行角色，多 Agent 架构会更容易维护。
