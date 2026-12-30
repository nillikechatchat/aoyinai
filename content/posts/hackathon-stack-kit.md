---
title: 黑客松赛前工具包：什么该自带，什么该现场搓
date: 2026-10-08T02:00:00.000Z
draft: false
description: 开赛再申请 API Key、再学部署，等于把第一晚送给了基础设施。本文给出一份赛前 72 小时清单：账号、模板、数据、演示，以及现场绝不该现学的东西。
categories:
  - hackathons
tags:
  - 工具包
  - 黑客松
  - 准备
image: covers/hackathon.svg
cover:
  image: covers/hackathon.svg
  alt: 黑客松夜战，限期成事
  hidden: false
translations:
  en-US:
    title: 'Hackathon Pre-Event Toolkit: What to Bring, What to Build On-Site'
    description: >-
      Applying for API Key and learning deployment after the event starts is
      essentially handing over your first night to infrastructure setup. This
      article provides a 72-hour pre-event checklist: accounts, templates,
      datasets, demos, and things you should never learn on the spot during the
      event.
  ja-JP:
    title: ハッカソン事前ツールキット：持参すべきものと、現地で作成すべきもの
    description: >-
      イベント開始後にAPI
      Keyを申請したり、デプロイ方法を学んだりするのは、初日の夜をインフラ整備に費やすようなものだ。本記事ではイベント前72時間のチェックリストを紹介する：アカウント、テンプレート、データ、デモンストレーション、そしてイベント中に絶対にその場で学ぶべきではないもの。
  ko-KR:
    title: '핵카톤 사전 툴킷: 가져올 것과 현장에서 제작할 것'
    description: >-
      대회 시작 후 API Key를 신청하거나 배포 방법을 배우는 것은 첫 날 밤을 인프라 구축에 바치는 것과 같다. 본 글에서는 대회 전
      72시간 체크리스트를 제공한다: 계정, 템플릿, 데이터, 데모, 그리고 대회 중 절대 현장에서 배우면 안 되는 것들.
  en-GB:
    title: 'Hackathon Pre-Event Toolkit: What to Bring, What to Build On-Site'
    description: >-
      Applying for API Key and learning deployment after the event starts is
      essentially handing over your first night to infrastructure setup. This
      article provides a 72-hour pre-event checklist: accounts, templates,
      datasets, demos, and things you should never learn on the spot during the
      event.
---

## 一、第一晚不该用来注册

高质量比赛的第一晚，赢家在验证题目假设，输家在等短信验证码。工具包的意义是：把所有与题目无关的摩擦提前清掉。

《周易》说「君子以思患而豫防之」。患是配额用尽、域名没备案、麦克风没驱动。

![夜营灯火，四十八时](/images/illu-hackathons.png)

## 二、自带清单

1. **账号与额度**：至少两家模型 API、一个对象存储、一个可公开 URL 的部署通道。额度截图发到队内。
2. **启动模板**：前后端最小仓库，含鉴权空壳、日志、健康检查。不要从 `create-next-app` 现场开始——除非题目强制新栈。
3. **演示数据**：三份：正常、刁钻、失败。文件名固定。
4. **设计零件**：配色、图标、一页落地模板。评委对「像成品」有直觉加分。
5. **录像与口播稿**：90 秒无字幕也能看懂的流程。

学生云与免费额度提前开通。现场发现「新客包要实名三天」是经典事故。

## 三、现场该搓的

题目相关的数据理解、主路径功能、评委可能追问的边界。这些无法提前做，也正是比赛要看的。把时间留给它们。

现场不该搓：CI、复杂权限、从零训练、新学一门框架。例外只有题目强制。

## 四、队长的 72 小时

赛前三天：确认模板能在两台电脑上跑起来；打印打分表（若有）；约好答辩人。赛前一天：睡觉。开赛后两小时：只讨论问题定义，不写花活。

> 预备，所以从容。从容，所以看起来像准备了很久。

---

*把这份清单做成队内仓库的 issue 模板，下场开赛前逐条打勾。*
