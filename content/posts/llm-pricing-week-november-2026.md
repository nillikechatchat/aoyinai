---
title: 三大旗舰同周降价：GPT-6.1 Sol、Fable 5.2、Gemini 4 Carbon 定价对比
date: 2026-11-10T02:00:00.000Z
draft: false
description: >-
  11 月第一周，OpenAI GPT-6.1 Sol、Anthropic Claude Fable 5.2、Google Gemini 4 Carbon
  相继公布新定价：入门档挤进 2 美元区间，缓存与批量成为隐藏杠杆。本文汇总官方口径并给采购决策三个信号；所有价格以官方最新公告为准。
categories:
  - market
tags:
  - 行业动态
  - 模型定价
  - OpenAI
  - Anthropic
  - Google
  - 成本优化
image: covers/market-2026.svg
cover:
  image: covers/market-2026.svg
  alt: 观乎天文，以察时变
  hidden: false
translations:
  en-US:
    title: >-
      Three Flagship Models Drop Prices the Same Week: Pricing Comparison of
      GPT-6.1 Sol, Fable 5.2, Gemini 4 Carbon
    description: >-
      In the first week of November, OpenAI GPT-6.1 Sol, Anthropic Claude Fable
      5.2, and Google Gemini 4 Carbon announced new pricing one after another:
      the entry-level tier has entered the $2 range, with caching and batch
      processing becoming hidden levers. This article compiles official
      information and offers three signals for procurement decisions; all prices
      are subject to the latest official announcements.
  ja-JP:
    title: 3つのフラッグシップモデルが同一週に値下げ：GPT-6.1 Sol、Fable 5.2、Gemini 4 Carbonの価格比較
    description: >-
      11月第1週に、OpenAI GPT-6.1 Sol、Anthropic Claude Fable 5.2、Google Gemini 4
      Carbonが相次いで新価格を発表しました。エントリーモデルが2ドル台に突入し、キャッシュとバッチ処理が隠れたレバレッジとして機能しています。本記事では公式情報をまとめ、調達判断のための3つのシグナルを提示。価格はすべて最新の公式発表に準じます。
  ko-KR:
    title: '3대 플래그십 모델 동시 주 가격 인하: GPT-6.1 Sol, Fable 5.2, Gemini 4 Carbon 가격 비교'
    description: >-
      11월 첫째 주, OpenAI GPT-6.1 Sol, Anthropic Claude Fable 5.2, Google Gemini 4
      Carbon이 잇달아 신규 가격을 공표했습니다. 엔트리급 모델이 2달러 대에 진입했으며, 캐시와 배치 처리가 숨겨진 레버리지로
      작용하고 있습니다. 본 문서는 공식 발표 내용을 정리해 조달 결정을 위한 3가지 시그널을 제시하며, 모든 가격은 최신 공식 발표를
      기준으로 합니다.
  en-GB:
    title: >-
      Three Flagship Models Drop Prices the Same Week: Pricing Comparison of
      GPT-6.1 Sol, Fable 5.2, Gemini 4 Carbon
    description: >-
      In the first week of November, OpenAI GPT-6.1 Sol, Anthropic Claude Fable
      5.2, and Google Gemini 4 Carbon announced new pricing one after another:
      the entry-level tier has entered the $2 range, with caching and batch
      processing becoming hidden levers. This article compiles official
      information and offers three signals for procurement decisions; all prices
      are subject to the latest official announcements.
---

## 一、同一周，三张价目表

11 月上旬值得记录的一件事：三家旗舰模型在同一天级别的时间窗内更新定价。OpenAI 发布 GPT-6.1 Sol，定价每百万 token 输入 2 美元、输出 10 美元，缓存输入 0.1 美元，并预告 Ultrafast 8 倍速选项（来源：OpenAI 官方发布页）；Anthropic 发布 Claude Fable 5.2 与 Mythos 5.2，定价 8 美元/40 美元，Fast 模式 16/80 美元，官方称输出速度较 5.1 提升 30%（来源：Anthropic 官方博客，2026-11-09）；Google 宣布 Gemini 4 Carbon 于 11 月 10 日全量开放，介绍价 2 美元/10 美元，有效期至 11 月 30 日，12 月 1 日起恢复 4 美元/20 美元（来源：Google 官方博客，2026-11-10）。本文所有价格截至 2026-11-10 核验，以各家官方定价页最新公告为准。

![观乎天文，以察时变](/images/illu-market.png)

《易经》说「观乎天文，以察时变」。价目表就是行业的「天文」：旗舰价格下探到 2 美元入门档，说明推理成本曲线继续下移；三家在同周出牌，说明价格已是公开竞争武器。对采购方，这是年内第三次重看合同的机会。

### 1. 三张表摆在一起看

| 模型（官方口径） | 输入价/M token | 输出价/M token | 缓存输入价 | 备注 |
| --- | --- | --- | --- | --- |
| GPT-6.1 Sol | $2 | $10 | $0.10 | 预告 Ultrafast 8 倍速 |
| Claude Fable 5.2 | $8 | $40 | 官方页为准 | Fast 模式 $16/$80 |
| Gemini 4 Carbon（介绍价） | $2 | $10 | 官方页为准 | 至 11-30，12-01 起 $4/$20 |

三个观察。第一，入门档位聚拢在 2/10 美元，旗舰间「标价差」收窄到 4 倍以内，且 Google 的价格是限时介绍价，12 月起翻倍——比价必须看生效日期。第二，输出价仍是输入价的 4-5 倍，控制输出长度依然是最直接的省钱手段。第三，各家都把「低价」藏进条件里：缓存、批量、限时速档，标价只是入口。

### 2. 缓存与批量：价目表上的隐藏杠杆

本月真正的价差不在标价，在两个折扣位。缓存输入：GPT-6.1 Sol 公布缓存输入 0.1 美元/百万 token，是标价的二十分之一；对系统提示词长、多轮会话频繁的应用，缓存命中率直接决定账单结构。批量处理：Google 官方定价页列明 Batch API 一律五折，Gemini 4 Carbon 的批量变体标价 1 美元/5 美元（来源：Google Gemini API 官方定价页，2026-11 抓取）；离线任务走批量通道是零工程量的半价。

国内线同样活跃。MiniMax 10 月 19 日发布 M3.1 Flash，定价输入 1 元、输出 4 元、缓存 0.1 元（每百万 token），官方称成本较前代下降 70%、输出速度 200+ TPS，并预告开放权重（来源：MiniMax 官方博客，2026-10-19）；DeepSeek 10 月 17 日升级 V4.1-Flash-1017 并宣布 API 名称与定价不变，同时把自研 Search/Fetch API 对外开放（来源：DeepSeek 官方 API 更新日志，2026-10-17）。国产旗舰的元级定价与美系 2 美元档形成两个价格锚点，跨锚点选型先算单位任务成本，再看榜单。

### 3. 资本线：Anthropic 递交 S-1

模型降价的同时，资本线给出另一个信号：Anthropic 于 10 月 26 日向 SEC 递交 S-1 文件启动 IPO 程序，11 月 10 日开始路演（来源：Anthropic 官方公告，2026-10-26 与 2026-11-10）。一家把旗舰价格往下打的头部厂商选择此时上市，说明行业的竞争焦点已经从「能力验证」转向「规模与效率」。同期可核验的并购与融资还有：Meta 收购 AI 编程创业公司 Conductor（TechCrunch，2026-11-04）、OpenAI 关联的 Thrive Holdings 收购 ADT（TechCrunch，2026-10-29）、Trajectory 获 4500 万美元融资（TechCrunch，2026-11-02）。一级市场的钱在向「应用层效率」集中，这与模型层降价互为因果。

### 4. 开源线：权重发布没有停

价格战之外，开源权重在本窗口继续放量：智谱 GLM-5.3 以 Apache-2.0 开源，744B 总参数、40B 激活，官方称编程基准较 5.2 提升 50%（来源：GLM 官方 GitHub 仓库与博客，约 2026-10-15）；阿里 Qwen3.8 系列多个型号上架 Hugging Face，含 2.4T 总参数、95B 激活的旗舰（来源：Qwen 官方 Hugging Face 组织页，约 2026-11-06）。自托管成本曲线同步下移，API 与自托管两条路线的交叉点，每季度都要重新算一次。

### 5. 给采购方的三个信号

把本月的观察收敛成三条可执行的判断。第一，合同里写进「重议价条款」：介绍价有时效（Gemini 4 Carbon 的 2/10 只到 11 月 30 日），按季度重看定价页应成为流程。第二，把缓存命中率与批量占比纳入月度成本报表：这两项是官方明码标注的折扣位，命中率提升一半，等效单价可能低于换一家厂商。第三，用任务级基准而非榜单选型：同样的 2 美元档，不同模型在你的任务上命中率差异远大于标价差异。Uber 本月公开表示几乎无人使用 AI agent 订车（TechCrunch，2026-11-04），提醒所有人：需求真实性比价格弹性更值得先验证。

《孙子兵法》说「多算胜，少算不胜」。价格战的好处是把选择权交回买方，前提是买方真的在算。从本月起，把三张价目表放进同一张对比表，是成本工程里投入最小、见效最快的一步。所有价格与产品名截至 2026-11-10 核验，以官方最新公告为准。
