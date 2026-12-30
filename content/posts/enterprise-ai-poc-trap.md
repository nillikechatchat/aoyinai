---
title: 企业 AI 预算三道坎：POC 很漂亮，生产很骨感
date: 2026-10-08T02:00:00.000Z
draft: false
description: 很多项目死在「演示满分、上线零分」。本文按立项、试点、生产三道坎，拆企业 AI 预算真正花到哪里，以及怎样避免把 POC 当成交付。
categories:
  - market
tags:
  - 企业服务
  - POC
  - 预算
image: covers/market-2026.svg
cover:
  image: covers/market-2026.svg
  alt: 行业风向，观澜而动
  hidden: false
translations:
  en-US:
    title: >-
      Enterprise AI Budget: Three Hurdles, Where Promising POCs Fall Flat in
      Production
    description: >-
      Many projects fail at the 'perfect demo, zero score at launch' stage. This
      article breaks down where enterprise AI budgets actually go, and how to
      avoid treating POCs as final deliverables, following the three hurdles of
      project initiation, pilot testing, and production.
  ja-JP:
    title: 企業AI予算の3つの関門：POCは華やかでも、本番運用は厳しい現実が待つ
    description: >-
      「デモは満点、リリースは0点」で失敗するプロジェクトは多い。本記事では、プロジェクト立ち上げ、パイロット運用、本番運用という3つの関門に沿って、企業AI予算の実際の使われ方を解説し、POCを納品物と誤認しないための方法を紹介する。
  ko-KR:
    title: '기업 AI 예산의 3가지 장벽: POC는 화려하지만 생산 단계는 현실적인 한계를 마주한다'
    description: >-
      데모는 완벽하지만 출시 후 성과가 전혀 나오지 않는 프로젝트가 많다. 본 글은 프로젝트 기획, 파일럿 테스트, 생산 단계의 3가지
      장벽을 따라 기업 AI 예산이 실제로 어디에 사용되는지 분석하고, POC를 최종 납품물로 오해하지 않는 방법을 소개한다.
  en-GB:
    title: >-
      Enterprise AI Budget: Three Hurdles, Where Promising POCs Fall Flat in
      Production
    description: >-
      Many projects fail at the 'perfect demo, zero score at launch' stage. This
      article breaks down where enterprise AI budgets actually go, and how to
      avoid treating POCs as final deliverables, following the three hurdles of
      project initiation, pilot testing, and production.
---

## 一、演示环境是温室

POC 用精选的 20 条问题、干净的 PDF、厂商派来的解决方案架构师。生产面对的是扫描件、权限、值班电话和「能不能接我们十年前的 OA」。两者分数不可比。

《孟子》说「徒善不足以为政」。只有模型好，不够从政——不够上生产。

![行者问津，路在脚下](/images/illu-market.png)

## 二、第一道坎：立项口径

预算委员会听得懂的是：替代多少人时、缩短多少流程、风险能否审计。听不懂的是 Arena 排名。把目标写成「客服一线解决率从 54% 到 70%」，后面的模型选择才有尺子。

常见偏差：把「能聊天」写成项目成功标准。聊天是能力展示，不是业务结果。

## 三、第二道坎：试点范围

试点要小，数据要真。选一个部门、一类工单、一个权限域。我们见过把全公司知识库一次性接入的试点，三个月后谁也说不清哪条答错该怪检索还是该怪权限。

试点预算应明确包含：数据清洗、权限对接、评测集标注。这三项经常被算进「模型费用」之外，结果模型只占 15%，集成占 70%，标注被忘了。

## 四、第三道坎：生产运行

生产要的是值班、回滚、内容安全、会话留存周期。模型升级等于发版：要灰度、要对比、要能一键切回旧提示词。把这些写进 SLA，比把「99.9% 可用」写进 PPT 更有用。

隐性成本三件套：

1. 每次改提示词的回归人力；
2. 高峰扩容与限流用户体验；
3. 合规审计要导出的日志存储。

## 五、怎么过坎

验收用业务题。试点期冻结模型版本。上线后设「人工接管率」为健康指标——这个数字上升，比 loss 曲线更早报警。

> 始知纸上得来浅。POC 是纸，生产是地。

---

*预算评审时带上评测集和一张值班表，比带上榜单截图更像要办事的人。*
