---
title: 2026 年大模型 API 价格战：谁在免费，谁在涨价？
date: 2026-07-11T02:30:00.000Z
draft: false
description: 国产大模型 API 价格持续下探，部分模型已接近免费。2026 年 Q2 的价格格局和选型建议。
categories:
  - market
tags:
  - 市场
  - 大模型
  - API
  - 价格
  - DeepSeek
  - Qwen
  - Kimi
image: covers/agent-market-2026.svg
translations:
  en-US:
    title: >-
      2026 Large Model API Price War: Who's Offering Free Access, Who's Raising
      Prices?
    description: >-
      Domestic large model API prices continue to fall, with some models nearing
      free access. Price landscape and selection recommendations for Q2 2026.
  ja-JP:
    title: 2026年大規模モデルAPI価格戦争：無料提供しているのはどこ？値上げしているのはどこ？
    description: 国産大規模モデルAPIの価格は下落を続け、一部のモデルはほぼ無料となっています。2026年Q2の価格動向と選定の提案。
  ko-KR:
    title: '2026년 대규모 모델 API 가격 전쟁: 어디가 무료 제공이고, 어디가 가격 인상하나요?'
    description: >-
      국산 대규모 모델 API 가격이 지속적으로 하락하며 일부 모델은 거의 무료 수준에 이르렀습니다. 2026년 Q2 가격 구도 및 선정
      제안.
  en-GB:
    title: >-
      2026 Large Model API Price War: Who's Offering Free Access, Who's Raising
      Prices?
    description: >-
      Domestic large model API prices continue to fall, with some models nearing
      free access. Price landscape and selection recommendations for Q2 2026.
---

## 价格战的起点

2024 年 5 月，字节跳动率先将豆包大模型的 API 价格降到每百万 token 0.8 元，引发了一场持续至今的价格战。两年后的今天，国产大模型 API 的价格已经降了 90% 以上。

2026 年 Q2 的价格格局可以用一句话概括：**基础能力趋近免费，差异化能力开始收费。**

## 2026 年 Q2 主流模型价格一览

| 模型 | 输入价格（/百万 token） | 输出价格 | 特点 |
|------|----------------------|---------|------|
| DeepSeek V4 | ¥0.5 | ¥2 | 开源标杆，推理能力强 |
| Qwen3 | ¥0.3 | ¥1.2 | 阿里旗舰，工具调用优秀 |
| Kimi K2.6 | ¥1 | ¥3 | 长上下文，128K 窗口 |
| GLM-5.2 | ¥0.8 | ¥2.5 | 智谱旗舰，中文理解强 |
| MiniMax M3 | ¥0.5 | ¥2 | 百万 token 上下文，Agent 能力突出 |
| 豆包 Seed | ¥0.3 | ¥1 | 字节系，性价比高 |
| GPT-4o | $2.5 | $10 | OpenAI 旗舰，多模态 |
| Claude Opus | $15 | $75 | Anthropic，代码能力最强 |

国产模型的价格已经是 GPT-4o 的 1/20 到 1/50。

## 免费额度：各家的"试用装"

除了降价，各家还提供了大量免费额度：

- **火山引擎**：新用户注册送 500 万 token，部分模型限时免费
- **阿里云百炼**：Qwen 系列每月 100 万 token 免费
- **智谱 AI**：GLM 系列新用户送 500 万 token
- **Kimi API**：新用户送 15 元额度
- **DeepSeek**：开源模型可自部署，API 价格已是国产最低

对于个人开发者和小团队来说，**用免费额度做 MVP 验证，已经是零成本的事。**

## 价格战的终局

价格战不会无限持续。当基础模型能力趋同、价格趋近于零时，竞争会转向：

1. **模型差异化**：代码、Agent、多模态、长上下文——细分能力成为定价依据
2. **工具链整合**：模型 + 向量数据库 + 工具调用 + 部署——打包服务比单卖 API 更有价值
3. **行业解决方案**：通用模型价格战，垂直领域模型溢价

对开发者来说，选型建议是：**基础任务用最便宜的，关键任务用最合适的，不要只看价格。**

> 数据截至 2026 年 7 月，价格可能随时变动，请以各平台官方公告为准。
