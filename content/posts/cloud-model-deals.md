---
title: 云厂商大模型 API 优惠汇总（2026 年 7 月更新）
date: 2026-06-25T00:00:00.000Z
updated: 2026-07-01T06:00:00.000Z
draft: false
description: 整理阿里云、腾讯云、华为云、火山引擎、DeepSeek 等主流平台的模型 API 最新定价、免费额度与优惠活动。
categories:
  - cloud-deals
tags:
  - 云厂商
  - API 优惠
  - 大模型
  - DeepSeek
  - 通义千问
image: covers/cloud-deals.svg
cover:
  image: covers/cloud-deals.svg
  alt: 云厂商 API 优惠
  hidden: false
translations:
  en-US:
    title: Cloud Provider Large Model API Discount Summary (Updated July 2026)
    description: >-
      Compilation of the latest pricing, free quotas, and promotional activities
      for model APIs from mainstream platforms including Alibaba Cloud, Tencent
      Cloud, Huawei Cloud, Volcano Engine, DeepSeek, etc.
  ja-JP:
    title: クラウドベンダー大規模モデルAPI割引まとめ（2026年7月更新）
    description: >-
      アリババクラウド、テンセントクラウド、ファーウェイクラウド、ボルケーノエンジン、DeepSeekなどの主要プラットフォームのモデルAPIの最新料金、無料枠、キャンペーン情報をまとめました。
  ko-KR:
    title: 클라우드 공급업체 대규모 모델 API 할인 요약 (2026년 7월 업데이트)
    description: >-
      알리바바 클라우드, 텐센트 클라우드, 화웨이 클라우드, 볼케이노 엔진, DeepSeek 등 주요 플랫폼의 모델 API 최신 요금,
      무료 할당량, 할인 행사 정보를 정리했습니다.
  en-GB:
    title: Cloud Provider Large Model API Discount Summary (Updated July 2026)
    description: >-
      Compilation of the latest pricing, free quotas, and promotional activities
      for model APIs from mainstream platforms including Alibaba Cloud, Tencent
      Cloud, Huawei Cloud, Volcano Engine, DeepSeek, etc.
---

## 一句话结论

2026 年 7 月，国产大模型 API 价格已降到"厘时代"——DeepSeek 低至 0.001 元/千 tokens，字节豆包降幅 99.6%。**现在接入大模型的成本比一年前低了 95% 以上**。

---

## 阿里云（百炼平台）

百炼集成了 180+ 模型，含通义全系、DeepSeek、Kimi 等第三方，统一计费。

| 优惠项 | 内容 |
|--------|------|
| 新用户免费额度 | 100 万 Tokens，有效期 90 天，覆盖 150+ 模型 |
| Qwen3.7-Max 限时 5 折 | 折后低至原价 50%，全场景调用 |
| AI 通用型节省计划 | 最高 **5.3 折**，一份计划覆盖所有模型，跨模型灵活使用 |
| 免费试用额度 | 7000 万 Tokens 免费试用（限 AI 产品） |
| 批量调用 | 半价优惠 |
| 上下文缓存 | 可大幅降低重复输入成本 |
| 订阅用户 | 专属 API Key + 按量 7 折 + 显式缓存免费 |

> 入口：https://www.aliyun.com/product/bailian

---

## 火山引擎（豆包）

豆包引领了 2026 年的降价潮，价格创行业新低。

| 项目 | 价格 |
|------|------|
| 豆包 Pro | **每千 tokens 低至 0.8 元**（从 120 元降至 0.8 元，降幅 99.6%） |
| 豆包 2.1 Turbo | Pro 价格的一半，面向高频调用 |
| 豆包 Bot 平台 | 免费计划可用 |
| 方舟企业版 | 首年 6 折 |

> 入口：火山方舟控制台

---

## 字节豆包 / DeepSeek 价格对照

| 模型 | 输入（元/千 tokens） | 输出（元/千 tokens） | 备注 |
|------|---------------------|---------------------|------|
| DeepSeek-V3 | 0.0027 | 待确认 | 全球最低 |
| DeepSeek-V4（Flash） | $0.0028/M tokens | — | 缓存命中价 |
| 豆包 Pro | — | — | 降 99.6% |
| 文心一言 | 0.05 | — | 从 1.2 元降 95.8% |
| 智谱 GLM-5 | 0.008 | — | 降 98.7% |

---

## 腾讯云（TI 平台 / 混元）

- **混元大模型**：C 端（元宝）完全免费，暂无收费动作
- **注册送** 50 万 Tokens
- **注意**：腾讯云 2026 年上半年已连续两次上调 API 价格（3 月和近期），部分服务涨价约 30%

---

## 百度智能云（文心一言）

- 文心一言基础版：最低 **0.05 元/千 tokens**（从 1.2 元降 95.8%）
- 基础会员仅 **9 元/月起**
- 国内大模型收费的先行者，2023 年 11 月就推出了会员体系

---

## 华为云（盘古 / 昇腾）

- 盘古大模型行业套件：首购 7 折
- 昇腾算力包：企业认证送 1000 卡时
- 入口：华为云 ModelArts

---

## DeepSeek（独立平台）

- C 端完全免费
- **V4-Pro API 永久降价 75%**，输出降至每百万 Token 仅 6 元
- 输入缓存命中价低至 0.025 元/百万 tokens
- 全系 API 价格降至首发价的 1/10
- Pro 模型叠加优惠后每百万 tokens 输入仅 0.025 元，**全球最低**

---

## 综合对比（2026 年 7 月）

| 维度 | 最便宜 | 免费额度最大 | 企业最省 |
|------|--------|-------------|---------|
| 单价最低 | DeepSeek | 阿里百炼（7000 万 T） | 阿里节省计划 5.3 折 |
| C 端免费 | DeepSeek / 元宝 | Qwen APP 永久免费 | — |
| 海外多模型 | API2D（Claude/GPT 聚合） | — | 阿里百炼 180+ 模型 |

---

## 省钱建议

1. **个人开发/学习**：DeepSeek C 端免费 + 阿里百炼 100 万免费额度，零成本入门
2. **创业团队**：豆包 Pro 高频低价 + 阿里节省计划锁定折扣
3. **企业合规**：阿里百炼（不用于训练的数据 + RAM 权限 + 日志审计）
4. **海外模型**：优先选用已在国内完成备案的模型服务或云厂商合规的海外区域调用，注意遵守平台条款与所在地法规

> 价格随时变动，请以各平台最新公告为准。欢迎提 PR 更新。
