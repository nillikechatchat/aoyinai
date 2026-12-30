---
title: 多智能体交接清单：超时、上下文摘要和人工接管
date: 2026-09-04T05:50:00.000Z
draft: false
description: 子 Agent 交接失败的常见原因是上下文过长和责任不清。用固定清单约束超时、摘要字段和接管条件。
categories:
  - t-agent
tags:
  - T-agent
  - 交接
  - 多智能体
  - 可观测
  - 清单
image: covers/t-agent.svg
translations:
  en-US:
    title: >-
      Multi-Agent Handoff Checklist: Timeouts, Context Summaries, and Manual
      Takeover
    description: >-
      Common causes of sub-agent handoff failures are overly long context and
      unclear responsibilities. Use a fixed checklist to constrain timeouts,
      summary fields, and takeover conditions.
  ja-JP:
    title: マルチエージェント引き継ぎチェックリスト：タイムアウト、コンテキスト要約、手動引き継ぎ
    description: >-
      サブエージェントの引き継ぎ失敗の一般的な原因は、コンテキストが長すぎることと責任の所在が不明確なことです。固定チェックリストを使用して、タイムアウト、要約フィールド、引き継ぎ条件を制約します。
  ko-KR:
    title: '다중 에이전트 인계 체크리스트: 타임아웃, 컨텍스트 요약, 수동 인계'
    description: >-
      하위 에이전트 인계 실패의 일반적인 원인은 컨텍스트가 너무 길고 책임 소재가 불분명한 것입니다. 고정 체크리스트를 사용해 타임아웃,
      요약 필드, 인계 조건을 제한합니다.
  en-GB:
    title: >-
      Multi-Agent Handoff Checklist: Timeouts, Context Summaries, and Manual
      Takeover
    description: >-
      Common causes of sub-agent handoff failures are overly long context and
      unclear responsibilities. Use a fixed checklist to constrain timeouts,
      summary fields, and takeover conditions.
---

## 交接是协议，不是再生成一段对话

把完整聊天记录丢给下一个 Agent，很快就会出现上下文污染：谁做过什么、哪些结论已确认、哪些工具已失败，全部混在一起。交接应使用固定字段：目标、已完成步骤、未完成步骤、允许的工具、截止时间、失败历史摘要。

## 清单

1. **超时**：每个子任务有独立截止时间，到期必须返回，不允许无限循环。
2. **摘要**：交接包不超过约定长度，原始日志另存，不塞进提示词。
3. **人工接管**：连续失败次数或高风险工具调用触发升级，而不是换一个模型再试。

把这三条做成代码里的断言，比写成最佳实践文档更有效。评测时专门准备「交接失败」样本：上游超时、上游返回空、上游工具报错，看下游是否会假装成功。
