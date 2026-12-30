---
title: Agent 上线先做回滚：没有逆向操作就不要写写权限
date: 2026-09-04T05:40:00.000Z
draft: false
description: 能改邮件、改工单、改代码的 Agent，必须先有失败回滚路径。写权限应当晚于只读工具接入。
categories:
  - t-agent
tags:
  - T-agent
  - 回滚
  - 安全
  - 工具调用
  - 生产环境
image: covers/t-agent.svg
translations:
  en-US:
    title: >-
      Agents must support rollback before deployment: do not grant write
      permissions if reverse operations (rollback) are not available.
    description: >-
      Agents capable of modifying emails, tickets, and code must have a failure
      rollback path in place first. Write permissions should be granted only
      after read-only tools are integrated.
    available: true
  ja-JP:
    title: エージェントのデプロイ時には、まずロールバックを優先すること：逆操作が存在しないものには、書き込み権限を付与しない
    description: >-
      メールの編集、チケットの編集、コードの編集が可能なエージェントは、必ず失敗時のロールバックパスを事前に用意しておく必要がある。書き込み権限は、読み取り専用ツールの導入より後に付与するべきである。
    available: true
  ko-KR:
    title: 'Agent 배포 시 롤백을 우선 수행하세요: 역방향 작업이 존재하지 않으면 쓰기 권한을 부여하지 마세요'
    description: >-
      이메일, 티켓, 코드를 수정할 수 있는 Agent는 반드시 실패 시 롤백 경로를 갖추어야 하며, 쓰기 권한은 읽기 전용 도구 연동
      이후에 부여되어야 합니다.
    available: true
  en-GB:
    title: >-
      Agents must support rollback before deployment: do not grant write
      permissions if reverse operations (rollback) are not available.
    description: >-
      Agents capable of modifying emails, tickets, and code must have a failure
      rollback path in place first. Write permissions should be granted only
      after read-only tools are integrated.
---

## 写权限是产品，不是默认能力

给 Agent 邮箱发送、工单关闭、代码合并这类写权限，等于把不可逆操作交给一条不确定的推理链。上线顺序应反过来：先只读检索和草稿生成，人工确认后再执行；每类写操作必须有对应的逆向动作或补偿事务。

没有逆向操作的能力，就不要进工具名单。删库、不可撤回的对外发送、直接 push 到主分支，都属于这一类。

## 工程检查单

- 每条写操作日志可按任务 ID 回放。
- 失败后状态机停在「待确认」，而不是「已完成」。
- 演示环境与生产凭证隔离，演示允许模拟成功。

企业采购已经把回滚当成必选项。课程项目和黑客松 Demo 提前按这个标准做，作品集里的「可审计」才不是空话。
