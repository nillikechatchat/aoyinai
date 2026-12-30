---
title: T-agent 设计笔记（六）：人在回路——何时打断，如何恢复
date: 2026-10-08T02:00:00.000Z
draft: false
description: 全自动很好卖，关键步骤仍需要人点头。本文给出 T-agent 的打断点设计、恢复协议，以及如何避免人变成新的单点瓶颈。
categories:
  - t-agent
tags:
  - T-agent
  - 人在回路
  - 审核
image: covers/t-agent.svg
cover:
  image: covers/t-agent.svg
  alt: 智能体协作，工具在环
  hidden: false
translations:
  en-US:
    title: >-
      T-agent Design Notes (6): Human-in-the-Loop — When to Interrupt, How to
      Resume
    description: >-
      Full automation sells well, but key steps still require human approval.
      This article presents T-agent's interrupt point design, recovery protocol,
      and how to avoid turning humans into the new single point of bottleneck.
  ja-JP:
    title: T-agent 設計ノート（6）：ヒューマン・イン・ザ・ループ — いつ割り込むか、どう復旧するか
    description: >-
      全自動は需要が高いが、重要な工程では依然として人間の承認が必要だ。本記事では、T-agentの割り込みポイント設計、復旧プロトコル、そして人間を新たな単一ボトルネックにしない方法について解説する。
  ko-KR:
    title: 'T-agent 디자인 노트 (6): 휴먼 인 더 루프 — 언제 중단할지, 어떻게 복구할지'
    description: >-
      완전 자동화는 인기가 좋지만, 핵심 단계에는 여전히 인간의 동의가 필요하다. 본 글에서는 T-agent의 중단점 설계, 복구
      프로토콜, 그리고 인간이 새로운 단일 병목점이 되지 않도록 하는 방법을 소개한다.
  en-GB:
    title: >-
      T-agent Design Notes (6): Human-in-the-Loop — When to Interrupt, How to
      Resume
    description: >-
      Full automation sells well, but key steps still require human approval.
      This article presents T-agent's interrupt point design, recovery protocol,
      and how to avoid turning humans into the new single point of bottleneck.
---

## 一、回路不是失败，是产品

把人设计进去，比事后「出了问题再找人」便宜。T-agent 把人看成一种特殊 Worker：延迟高、准确率高、成本高。调用它要像调用贵价工具一样克制。

《孟子》说「权，然后知轻重」。权就是打断点。不是每一步都问人，是在重量改变的地方问。

![一曲既出，百偶齐舞](/images/illu-t-agent.png)

## 二、三类必须打断

1. **不可逆**：对外发送、删数据、付款、改权限。
2. **低置信**：Planner 自评低于阈值，或两个 Worker 结论冲突。
3. **策略模糊**：提示词没覆盖的新意图，例如用户要求「按竞争对手口径改数」。

打断时给人的不是原始 JSON，是一页决策卡：目标、将要执行的动作、风险、可选按钮（批准 / 改约束 / 终止）。人的时间比 token 贵，界面要配得上这个价格。

## 三、如何恢复

批准后，从打断处继续，重跑整个计划。消息账本写入 `human_decision`，后续 Worker 只读决定，不读聊天情绪。

改约束则回到 Planner 重新分解。终止则关闭 `task_id`，保留现场，便于事后审计。

超时：人 15 分钟未响应，按任务类型走默认策略——内部分析可降级继续，对外动作必须停。默认策略写进协议，值班人只执行，不临场发明。

## 四、避免人成为单点

统计每人每天审核条数。超过阈值说明打断点太密，该把规则下沉成自动策略。例如「金额 < 50 且命中白名单」自动过。人应该看见例外。

审核意见要结构化。自由文本只作为注释，机器只认枚举决策。否则恢复时又要让模型「理解」一段口语。

> 劳于用人，俭于用言。人要少用，用时话要短。

---

*人在回路做得好，自动化才敢开大。这是顺序，不是矛盾。*
