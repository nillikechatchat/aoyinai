---
title: T-agent 设计笔记（四）：交接协议比聪明更重要
date: 2026-10-10T02:00:00.000Z
draft: false
description: 多智能体最容易在「我以为你知道」处翻车。本文把 T-agent 的交接写成协议：必带字段、验收条件、拒绝权，以及三次真实事故。
categories:
  - t-agent
tags:
  - T-agent
  - 交接
  - 协议
image: covers/t-agent.svg
cover:
  image: covers/t-agent.svg
  alt: 智能体协作，工具在环
  hidden: false
translations:
  en-US:
    title: 'T-agent Design Notes (4): Handover Protocols Matter More Than Cleverness'
    description: >-
      Multi-agent systems most often fail at the 'I thought you knew' stage.
      This article formalizes T-agent handovers as a protocol: required fields,
      acceptance criteria, rejection rights, plus three real-world incidents.
  ja-JP:
    title: T-agent 設計ノート（4）：引き継ぎプロトコルは賢さよりも重要
    description: >-
      マルチエージェントは「相手は知っているはず」という思い込みで最も失敗しやすい。本記事ではT-agentの引き継ぎをプロトコルとして策定：必須項目、受入条件、拒否権、そして3件の実事故を紹介する。
  ko-KR:
    title: 'T-agent 설계 노트 (4): 인수인계 프로토콜이 똑똑함보다 중요하다'
    description: >-
      멀티 에이전트는 '상대가 알고 있을 거야'라는 생각에서 가장 많이 실패한다. 본 글에서는 T-agent 인수인계를 프로토콜로 정립:
      필수 항목, 수락 조건, 거부 권한, 그리고 3건의 실제 사고를 다룬다.
  en-GB:
    title: 'T-agent Design Notes (4): Handover Protocols Matter More Than Cleverness'
    description: >-
      Multi-agent systems most often fail at the 'I thought you knew' stage.
      This article formalizes T-agent handovers as a protocol: required fields,
      acceptance criteria, rejection rights, plus three real-world incidents.
---

## 一、失败发生在两张工位之间

Planner 说「去把销售数据洗一下」，DataProcessor 洗了全量，含测试账号，Reporter 据此画出一条假趋势。两边都觉得自己完成了任务。单体 Agent 把这种错藏在长上下文里；多智能体把它暴露在交接面上——这是好事，前提是你真的定义了面。

《论语》说「不在其位，不谋其政」。也要补一句：在其位，必须把政交清楚。

![丝线所系，八方相应](/images/illu-t-agent.png)

## 二、一份最小交接单

每条任务消息固定字段：

```json
{
  "task_id": "T-1842",
  "goal": "清洗 2025 年成交订单，排除测试账号",
  "input_ref": "s3://.../orders.parquet",
  "constraints": ["customer_id 不得出现在输出", "时区 Asia/Shanghai"],
  "done_when": ["行数对照表", "空值率 < 1%"],
  "on_fail": "退回 Planner，附样本 5 行"
}
```

`done_when` 是验收，不是愿望。没有它，下游只能用「看起来像」来判断完成。

Worker 有拒绝权：输入对不上、约束冲突、工具权限不足，必须退回，禁止「尽量做」。尽量做是事故的温床。

## 三、三次事故

1. **隐式默认**：没写时区，Worker 用 UTC，报表差 8 小时。此后时区成为必填。
2. **过大输入**：把 200MB JSON 塞进消息。交接只传引用（路径、ID），正文放对象存储。
3. **口头加塞**：有人在聊天里让 Worker「顺便」改口径。顺便绕过了协议，审计账本出现缺口。我们后来禁止旁路指令，一律进消息总线。

## 四、协议要版本化

字段增减按版本号。旧 Worker 遇到新字段可忽略，遇到不认识的必填则拒绝。滚动升级时，Planner 先发双版本，观察拒绝率再切。

人读的说明和机读的 schema 放在同一仓库。只写 wiki、不写 schema，等于没有协议。

> 礼者，天地之序也。交接协议是多智能体的礼。

---

*下一篇写工具沙箱：有了礼，还要有刑——权限、超时、副作用。*
