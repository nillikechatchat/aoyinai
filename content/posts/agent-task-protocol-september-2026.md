---
title: 把权限写进任务协议：GOAI 复赛评审在看的三件事
date: 2026-09-04T05:30:00.000Z
draft: false
description: 多 Agent 系统过评审的关键是权限边界、超时和人工接管条件。把这三项写成任务协议，比再加一个角色更接近可审计。
categories:
  - t-agent
tags:
  - T-agent
  - 任务协议
  - 权限
  - GOAI
  - 可审计
image: covers/t-agent.svg
translations:
  en-US:
    title: >-
      Write Permissions into the Task Agreement: Three Things the GOAI Rematch
      Judges Are Looking For
    description: >-
      The key to getting a multi-agent system to pass audits is permission
      boundaries, timeouts, and human takeover conditions. Formalizing these
      three elements as task protocols brings the system closer to being
      auditable than adding another role would.
    available: true
  ja-JP:
    title: タスクプロトコルに権限を記載する：GOAI 二次審査員が確認している3つのポイント
    description: >-
      マルチエージェントシステムが審査を通過するための鍵は、権限の境界、タイムアウト、人手による引き継ぎ条件の3つである。これら3つをタスクプロトコルとして定める方が、新たなロールを追加するよりも監査可能性に近い。
    available: true
  ko-KR:
    title: '권한을 작업 계약서에 명시하기: GOAI 결선 심사가 보는 세 가지'
    description: >-
      다중 에이전트 시스템이 심사를 통과하는 핵심은 권한 경계, 타임아웃, 수동 개입 조건 세 가지이다. 이 세 항목을 작업 프로토콜로
      작성하는 것이 새로운 역할을 하나 더 추가하는 것보다 감사 가능성에 더 가깝다.
    available: true
  en-GB:
    title: >-
      Write Permissions into the Task Agreement: Three Things the GOAI Rematch
      Judges Are Looking For
    description: >-
      The key to getting a multi-agent system to pass audits is permission
      boundaries, timeouts, and human takeover conditions. Formalizing these
      three elements as task protocols brings the system closer to being
      auditable than adding another role would.
---

## 协议比角色重要

GOAI Agent Infra 赛道把多 Agent 分工、可复用和可观测写进赛题方向。复赛材料已于 9 月 3 日截止，9 月 4 日评审启动。无论是否参赛，这三项都是生产系统过安全评审的同一套语言。

任务协议是一份给人和给机器看的短文档，至少包含：允许调用的工具名单、每类工具的参数约束、超时、重试次数、何时交给人类。角色提示词可以变，协议不应在运行时被 Agent 自己改写。

## 最小实现

- 工具白名单放在配置文件，不放在提示词里。
- 每次调用写审计日志：谁、调用了什么、入参摘要、结果摘要、耗时。
- 超时或连续失败后进入只读模式，等待人工确认。

这三件事做完，系统才谈得上可审计。再增加子 Agent 之前，先让这一份协议在单 Agent 上跑稳。
