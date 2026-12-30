---
title: 企业买 Agent 先问三件事：权限、留痕、回滚
date: 2026-09-04T02:20:00.000Z
draft: false
description: 9 月采购季里，Agent 产品过门的标准从功能清单转向权限边界、操作留痕和失败回滚。演示能跑已经不够。
categories:
  - market
tags:
  - 市场
  - Agent
  - 企业采购
  - 安全审计
  - 治理
image: covers/market-2026.svg
translations:
  en-US:
    title: >-
      Three Key Questions Enterprises Should Ask Before Buying an Agent:
      Permissions, Audit Trails, Rollback
    description: >-
      In the September procurement season, the standard for evaluating Agent
      products has shifted from feature lists to permission boundaries,
      operation audit trails, and failure rollback. A working demo is no longer
      sufficient.
  ja-JP:
    title: 企業がAgentを導入する前に確認すべき3つのこと：権限、操作履歴、ロールバック
    description: >-
      9月の調達シーズンにおいて、Agent製品の評価基準は機能一覧から権限の範囲、操作の履歴保存、失敗時のロールバックへと移行している。デモが動くだけではもう足りない。
  ko-KR:
    title: '기업이 Agent를 구매하기 전에 확인해야 할 3가지 사항: 권한, 작업 이력, 롤백'
    description: >-
      9월 조달 시즌에 들어서면서 Agent 제품의 평가 기준이 기능 목록에서 권한 범위, 작업 이력 저장, 실패 시 롤백으로 바뀌고
      있습니다. 데모가 실행되는 것만으로는 이제 부족합니다.
  en-GB:
    title: >-
      Three Key Questions Enterprises Should Ask Before Buying an Agent:
      Permissions, Audit Trails, Rollback
    description: >-
      In the September procurement season, the standard for evaluating Agent
      products has shifted from feature lists to permission boundaries,
      operation audit trails, and failure rollback. A working demo is no longer
      sufficient.
---

## 采购清单变了

开学和财年规划叠在一起，不少团队会在 9 月定 Agent 工具。功能清单（能写信、能改代码、能查库）仍然必要，真正卡单的是另外三问：这个 Agent 能碰哪些系统、每一步有没有不可抵赖的记录、失败后能不能把状态退回去。

这三问对应工程上的权限矩阵、审计日志和事务边界。缺任何一项，演示再流畅也过不了安全评审。

## 厂商侧的信号

GOAI 复赛评审在 9 月 4 日启动，官网强调多 Agent 分工、可复用和可观测。企业评标时用的语言几乎一样：系统是不是黑盒、工具调用能不能复盘、出了问题谁负责。开源项目如果能把这三项写成默认配置，比再堆一个新角色更接近商用。

对创业团队的建议很具体：把「允许的工具、超时、人工接管条件」写成对外可展示的协议，而不是埋在内部 Wiki。采购方会把这份协议当成合同附件来读。
