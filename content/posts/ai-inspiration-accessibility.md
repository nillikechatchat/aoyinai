---
title: AI + 无障碍：让「找一个能进去的门」不再是一种奢望
date: 2026-07-02T06:00:00.000Z
draft: false
description: 从轮椅用户找不到场馆入口的困境出发，探讨 AI 如何降低无障碍信息采集和适配的门槛，以及每个人为什么都应该关注这件事。
categories:
  - inspiration
tags:
  - 灵感
  - 无障碍
  - AI公益
  - 渐冻症
  - 适老化
image: covers/ai-competitions-2026.svg
translations:
  en-US:
    title: >-
      AI + Accessibility: "Finding a door you can actually enter" is no longer a
      luxury.
    description: >-
      Starting from the dilemma of wheelchair users being unable to find venue
      entrances, it explores how AI can lower the barriers to accessibility
      information collection and adaptation, and why everyone should care about
      this issue.
  ja-JP:
    title: AI + バリアフリー：「入れるドアを見つけることがもはや贅沢ではなくなる」
    description: >-
      車椅子ユーザーが会場の入口を見つけられないという課題を出発点に、AIがバリアフリー情報の収集・適応のハードルをどう低減するかを探り、誰もがこの事柄に注目すべき理由についても考察する
  ko-KR:
    title: 'AI + 무장애: 이제 「들어갈 수 있는 문 찾기」가 더 이상 사치가 아니다'
    description: >-
      휠체어 사용자가 시설 출입구를 찾지 못하는 어려움을 출발점으로, AI가 무장애 정보 수집과 맞춤화의 장벽을 낮추는 방법을 살펴보고
      모든 사람이 이 문제에 주목해야 하는 이유도 함께 다룹니다.
  en-GB:
    title: >-
      AI + Accessibility: "Finding a door you can actually enter" is no longer a
      luxury.
    description: >-
      Starting from the dilemma of wheelchair users being unable to find venue
      entrances, it explores how AI can lower the barriers to accessibility
      information collection and adaptation, and why everyone should care about
      this issue.
---

## 一个进不去的门

2019 年，一位轮椅用户想去看一场演出。他在场馆外绕了半个多小时，始终找不到轮椅能进去的入口。最后他坐在楼下的咖啡厅里，用手机看完了直播。

这不是个例。对超过 8500 万中国残障人士来说，"能不能进去"是一个每天都在重复的问题。而这个问题的核心不是没有无障碍设施——很多场馆确实有坡道、有电梯、有无障碍卫生间——问题是**你到了现场才知道有没有，甚至到了现场也找不到**。

地图 App 标注了全世界的咖啡厅和加油站，但标注无障碍坡道的位置？几乎没有。

## AI 能做什么

这个场景里，AI 的价值不在于"创造新能力"，而在于**把已有的人力放大几个数量级**。

过去，无障碍信息采集的流程是：志愿者到现场 → 手动记录 → 人工审核 → 录入数据库 → 发布。一个点位从采集到可被查询，可能需要几天甚至几周。而残障人士需要的信息是实时的、精确的（比如"今天这个门锁了"），传统流程根本跟不上。

AI 改变了这个等式：

- **照片识别**：志愿者拍一张照片，AI 自动识别是否有坡道、台阶高度、门宽是否达标，省掉大量人工审核
- **屏幕理解**：过去让视障人士用 App 需要逐个页面做无障碍适配（给每个按钮加 label），现在 AI 能直接"看懂"屏幕内容并语音播报，适配成本从 O(N) 降到 O(1)
- **众包纠错**：AI 对比多个用户上传的同一地点数据，自动识别矛盾和过期信息

## 为什么每个人都该关心

"无障碍"听起来像是少数人的需求。但仔细想想：

- 推婴儿车的父母需要坡道
- 拎行李箱的旅客需要电梯
- 老了腿脚不便的父母需要扶手
- 临时骨折打石膏的你需要无障碍通道

**每个人都可能在某个时刻成为有障群体。** 无障碍不是"他们的事"，是所有人的事。

而 AI 恰好擅长解决"信息不对称"这个问题。当你知道哪里有坡道、哪个电梯在维修、哪条路轮椅能走，你就能做出更好的出行决策。这种"知道"本身，就是一种自由。

## 可以怎么落地

如果你想做一个类似的项目，以下是几个关键点：

1. **从一个城市的一类场景开始**：比如只做地铁站的无障碍信息，不要一上来就想覆盖所有
2. **众包 + AI 审核**：用户拍照上传，AI 自动识别和分类，降低人工成本
3. **和地图平台合作**：接入高德/百度地图的 POI 数据，补充无障碍属性
4. **关注信息时效性**：无障碍设施会变动（维修、临时关闭），需要机制让用户反馈"这个信息过期了"

技术门槛不高——用现成的视觉模型做图像分类，接一个地图 API，搭一个小程序。真正难的是**坚持运营和数据积累**。

> 灵感来源：腾讯研究院 AI&Society 创造营「小蜜蜂无障碍」项目。该项目已有 18000+ 人参与，采集了 1.4 万处无障碍设施点位。
