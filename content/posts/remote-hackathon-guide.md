---
title: 远程黑客松生存术：时区、协作、评审三件套
date: 2026-10-10T02:00:00.000Z
draft: false
description: 线上 48 小时最容易死在沟通，而不是模型。本文给远程队伍一套时区排班、仓库纪律和评审录像清单，避免「代码在，演示崩」。
categories:
  - hackathons
tags:
  - 远程
  - 黑客松
  - 协作
image: covers/hackathon.svg
cover:
  image: covers/hackathon.svg
  alt: 黑客松夜战，限期成事
  hidden: false
translations:
  en-US:
    title: >-
      Remote Hackathon Survival Guide: Time Zones, Collaboration, and Review –
      The Three Essentials
    description: >-
      48-hour online hackathons are most likely to fail due to poor
      communication, not model performance. This article provides remote teams
      with a checklist for time zone scheduling, repository discipline, and
      review recordings to avoid the dreaded 'the code works but the demo
      crashes' scenario.
  ja-JP:
    title: リモートハッカソン生存術：タイムゾーン・コラボレーション・レビューの3点セット
    description: >-
      48時間のオンラインハッカソンで最も多い失敗原因はモデルの性能ではなく、コミュニケーションの問題です。本記事ではリモートチーム向けに、タイムゾーンに合わせたシフト勤務の方法、リポジトリの運用ルール、レビュー用の録画チェックリストを紹介し、「コードは正常に動作するのにデモが崩れる」という事態を回避する方法を解説します。
  ko-KR:
    title: '원격 해커톤 생존 가이드: 타임존, 협업, 리뷰 3종 세트'
    description: >-
      48시간 온라인 해커톤에서 가장 흔한 실패 원인은 모델 문제가 아닌 커뮤니케이션 부족입니다. 본 글에서는 원격 팀을 위한 타임존
      스케줄링, 저장소 관리 규칙, 리뷰 영상 체크리스트를 소개해 '코드는 정상 작동하는데 데모가 망가지는' 상황을 예방하는 방법을
      알려드립니다.
  en-GB:
    title: >-
      Remote Hackathon Survival Guide: Time Zones, Collaboration, and Review –
      The Three Essentials
    description: >-
      48-hour online hackathons are most likely to fail due to poor
      communication, not model performance. This article provides remote teams
      with a checklist for time zone scheduling, repository discipline, and
      review recordings to avoid the dreaded 'the code works but the demo
      crashes' scenario.
---

## 一、战场在通话里

远程赛没有走廊可以拉住队友。需求漂移、接口对不上、演示账号过期，都发生在各人的耳机里。模型选错可以换，沟通断了，48 小时就没了。

《诗经》说「兄弟阋于墙」。墙是时区。排班写清楚，阋于墙的概率会下降。

![帐内运筹，刻漏为师](/images/illu-hackathons.png)

## 二、时区排班

把 48 小时切成 6 个 8 小时重叠班。每班必须有 1 小时双人在线：交接演示环境、合并主分支、确认下一步。没有重叠的队伍，凌晨提交时往往会发现主分支是两套产品。

睡眠是战术资源。全员通宵，评审时语无伦次。留一个口齿清楚的人睡满 5 小时，专门负责答辩。

## 三、仓库纪律

主分支永远可演示。功能进 feature 分支，合并前必须有人在干净环境跑通。环境变量放 `.env.example`，密钥不进 git。README 第一行是「如何在 3 分钟内启动」。

演示数据预置。评委不会等你现场爬网。准备一段 90 秒的录像备份，网络翻车时播放。

## 四、评审三分钟

结构固定：问题 20 秒、演示 90 秒、方法 40 秒、还差什么 30 秒。演示只点主路径，失败路径用一句话承认。评委问「如果用户是医生」，你要能立刻切到对应角色，切不了就说尚未做，不要现场改代码。

工具：共享倒计时、唯一演示账号、备用热点。这些比再调一个超参重要。

> 工欲善其事，必先利其器。远程赛的器，是可演示的主分支和一张排班表。

---

*赛后把排班表和事故列表留下，下场远程赛会快很多。*
