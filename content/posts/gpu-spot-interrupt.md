---
title: Spot 卡中断怎么扛：检查点、队列与什么时候该改包月
date: 2026-10-08T02:00:00.000Z
draft: false
description: 竞价实例便宜，也随时会被收回。本文给出一套可落地的中断应对：检查点频率、任务切片、多区容错，以及从 Spot 切到包月的判断阈值。
categories:
  - cloud-deals
tags:
  - Spot
  - GPU
  - 检查点
image: covers/cloud-deals.svg
cover:
  image: covers/cloud-deals.svg
  alt: 算力折扣，善用云端
  hidden: false
translations:
  en-US:
    title: >-
      How to Handle Spot Instance Interruptions: Checkpoints, Queues, and When
      to Switch to On-Demand
    description: >-
      Spot instances are low-cost, but can be reclaimed at any time. This
      article provides a practical, actionable interruption response plan:
      checkpoint frequency, task sharding, multi-region fault tolerance, and the
      threshold for switching from Spot to On-Demand.
  ja-JP:
    title: Spotインスタンスの中断への対処法：チェックポイント、キュー、オンデマンドインスタンスへの切り替え時期
    description: >-
      スポットインスタンスは低価格ですが、いつでも回収される可能性があります。本記事では、実践的な中断対策を紹介します：チェックポイントの設定頻度、タスクのシャーディング、マルチリージョンの障害耐性、そしてスポットインスタンスからオンデマンドインスタンスへ切り替える判断基準です。
  ko-KR:
    title: '스팟 인스턴스 중단 대응 방법: 체크포인트, 큐, 그리고 온디맨드 인스턴스로 전환해야 할 시점'
    description: >-
      스팟 인스턴스는 저렴하지만 언제든지 회수될 수 있습니다. 이 글에서는 실행 가능한 중단 대응 방안을 제시합니다: 체크포인트 주기,
      작업 분할, 다중 리전 장애 허용, 그리고 스팟 인스턴스에서 온디맨드 인스턴스로 전환하는 판단 기준입니다.
  en-GB:
    title: >-
      How to Handle Spot Instance Interruptions: Checkpoints, Queues, and When
      to Switch to On-Demand
    description: >-
      Spot instances are low-cost, but can be reclaimed at any time. This
      article provides a practical, actionable interruption response plan:
      checkpoint frequency, task sharding, multi-region fault tolerance, and the
      threshold for switching from Spot to On-Demand.
---

## 一、便宜的前提是你扛得住收回

Spot / 抢占式实例把价格打到包月的三四成，交换条件是：可能在 30 秒到 2 分钟内被回收。训练脚本如果只会 `save` 在最后一步，那你买的不是便宜，是随机删实验。

《孟子》说「生于忧患」。忧患就是 SIGTERM。为它写代码，才能享受低价。

![江船待发，薄利多载](/images/illu-cloud-deals.png)

## 二、检查点怎么设

按时间，按 epoch。建议每 10–20 分钟落到对象存储，本地盘只当缓存。恢复时能从最新检查点续跑，损失小于一次咖啡时间。

保存内容：模型权重、优化器状态、步数、随机状态、数据游标。漏掉游标，恢复后会重复训练或跳过样本，指标会飘，你还找不到原因。

捕获回收信号：云厂商会发中断通知。进程接到后立刻做一次快速保存再退出。没有通知的环境，就用更密的定时保存。

## 三、任务要切片

把 24 小时训练切成可独立提交的阶段：预处理、预训练若干步、评测。队列系统（哪怕是自己写的循环脚本）在失败后自动再申请一台 Spot。

多可用区：单一区域现货枯竭是常态。镜像和数据预先复制到两个区域，脚本用环境变量切。

## 四、何时改包月

满足任一条就该算账：

1. 一周内中断超过 8 次，有效训练时间不到 50%；
2. 截止日期小于 72 小时，不能赌；
3. 多卡同步任务，一台被抢会导致全部重来。

包月是买确定性。论文截止、客户演示、课程 DDL，确定性比单价重要。

> 谋定后动。谋的是中断，动的是便宜算力。

---

*第一次用 Spot，先拿一个 30 分钟的假任务练保存与恢复，再投正式实验。*
