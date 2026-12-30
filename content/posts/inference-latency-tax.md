---
title: 延迟税：tokens 便宜之后，用户还在等什么
date: 2026-10-09T02:00:00.000Z
draft: false
description: 单价已经打到厘级，产品体验却仍卡在首 token 和尾延迟。本文把推理成本拆成钱、时间和排队，给出三档产品各自该买什么。
categories:
  - market
tags:
  - 推理
  - 延迟
  - 成本
image: covers/market-2026.svg
cover:
  image: covers/market-2026.svg
  alt: 行业风向，观澜而动
  hidden: false
translations:
  en-US:
    title: 'Latency Tax: What Are Users Still Waiting For Now That Tokens Are Cheap'
    description: >-
      Unit prices have dropped to the cent level, but product experience is
      still stuck on first-token latency and tail latency. This article breaks
      down inference costs into money, time, and queuing, and tells you what
      each of the three product tiers should buy.
  ja-JP:
    title: レイテンシ税：トークンが安くなった今、ユーザーは何を待っているのか
    description: >-
      単価は厘単位まで下がったものの、製品体験は依然としてファーストトークン遅延とテール遅延で停滞している。本記事では推論コストを費用・時間・待ち行列に分解し、3つの製品ティアがそれぞれ購入すべきかを提示する。
  ko-KR:
    title: '지연세: 토큰 가격이 싸진 지금, 사용자들은 무엇을 기다리고 있는가'
    description: >-
      단가는 리(厘) 단위까지 떨어졌지만 제품 경험은 여전히 첫 토큰 지연과 테일 지연에서 막혀 있다. 본 문서는 추론 비용을 비용,
      시간, 대기열로 분해하고 3가지 제품 등급 각각이 구매해야 할 것을 제시한다.
  en-GB:
    title: 'Latency Tax: What Are Users Still Waiting For Now That Tokens Are Cheap'
    description: >-
      Unit prices have dropped to the cent level, but product experience is
      still stuck on first-token latency and tail latency. This article breaks
      down inference costs into money, time, and queuing, and tells you what
      each of the three product tiers should buy.
---

## 一、账单降了，进度条还在转

2026 年输入价格已经让人麻木。真正让产品经理失眠的是：点下去 2 秒没字，生成到一半又卡 400ms。用户把这感觉记成「这个 AI 不好用」，不会去看你的 token 单价表。

《孙子》云「兵贵神速」。对话产品卖的是神速，不是折后价。

![山道盘桓，问路于跬步](/images/illu-market.png)

## 二、三笔延迟

**首 token 延迟（TTFT）**：用户是否觉得「它活着」。超过 1.2 秒，放弃率明显上升。流式输出能掩盖后续生成时间，掩盖不了这一秒。

**解码速度（TPS）**：长回答的体感。代码补全要快，报告生成可以慢，但必须一直有字出来。

**排队与限流**：高峰期的隐形税。免费档、新客包在晚高峰会从 200ms 变成 3s。压测要在对方的忙时做，周末下午的数字没有意义。

我们跟踪过一个写作助手：把模型从「更强但 TTFT 1.8s」换成「略弱但 TTFT 0.4s」，次日留存升了 6 个点。质量分只掉 2 分。

## 三、三档产品，三种买法

1. **补全/输入法**：买最快的小模型，本地或边缘更好。错一点可以改，卡一下就卸载。
2. **客服/内部工具**：中等模型 + 缓存 + 分类路由。80% 问题走快通道，20% 难问题再升级。
3. **深度研究/长文**：旗舰模型可以慢，但要分段吐、可暂停、可续写。让用户看见进度，等于减税。

同一产品里混用三档，比「全部上旗舰」更常见，也更省。路由规则写清楚：意图分类的那 30ms，能换回后面 2 秒。

## 四、别被预填缓存骗去

前缀缓存只在系统提示稳定时生效。把每次请求的时间、用户画像整段塞进最前，等于主动交税。能静态的放前面，能变的放后面。

## 五、结语

token 价格是采购指标，延迟是产品指标。两者同时看，才知道你到底在买什么。

> 欲速则不达，是做事；用户侧，不速则不达。

---

*下一篇会写企业预算如何从 POC 走到生产，延迟往往是验收条款里的暗刺。*
