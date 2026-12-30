---
title: 黑客松评委在想什么：一份倒推评审规则的参赛清单
date: 2026-08-17T01:00:00.000Z
draft: false
description: 从评委视角倒推黑客松的评审权重，把「评委想看什么」翻译成 48 小时内的可执行动作，减少凭感觉参赛的盲目性。
categories:
  - hackathons
tags:
  - 黑客松
  - 评委
  - 评审
  - 参赛策略
  - 方法论
image: covers/hackathon.svg
translations:
  en-US:
    title: >-
      What Hackathon Judges Are Thinking: A Contestant Checklist Derived by
      Working Backwards from Judging Criteria
    description: >-
      By working backwards from hackathon judging weights from the judges'
      perspective, this translates what judges want to see into actionable steps
      executable within 48 hours, reducing the blind guesswork of participating
      based on gut feeling.
  ja-JP:
    title: ハッカソン審査員が考えていること：審査基準を逆算した参加者向けチェックリスト
    description: >-
      審査員の視点からハッカソンの審査の重みを逆算し、「審査員が見たい内容」を48時間以内に実行可能なアクションに変換し、感覚で参加する盲目性を低減します。
  ko-KR:
    title: '해커톤 심사위원이 생각하는 것: 심사 규칙을 역산한 참가자 체크리스트'
    description: >-
      심사위원의 관점에서 해커톤 심사 가중치를 역산하여 '심사위원이 보고 싶은 것'을 48시간 내 실행 가능한 행동으로 전환해, 감에
      의존한 참가의 맹목성을 줄입니다.
  en-GB:
    title: >-
      What Hackathon Judges Are Thinking: A Contestant Checklist Derived by
      Working Backwards from Judging Criteria
    description: >-
      By working backwards from hackathon judging weights from the judges'
      perspective, this translates what judges want to see into actionable steps
      executable within 48 hours, reducing the blind guesswork of participating
      based on gut feeling.
---

## 先别急着写代码

很多团队报名黑客松后，第一反应是"赶紧开始写代码"。但真正拉开差距的动作，发生在写第一行代码之前：**想清楚评委怎么看你的项目。**

评委在 48 小时的成果里找的从来不是"功能最多的作品"，而是"问题最真实、闭环最完整、表达最清楚的方案"。倒推评审规则来准备，往往比盲目堆功能更高效。

## 评委的四个核心维度

综合主流黑客松的评审标准（AdventureX、Datawhale 联赛、欧莱雅黑客松等），评委的评分权重大致落在四个维度：

### 1. 问题是否真实（权重最高）

评委第一眼看的是：你解决的是一个**真实存在、有人痛点、有明确用户**的问题，还是一个自己发明的伪需求。

判断标准很简单：你的问题陈述能不能让一个不了解背景的人瞬间理解"为什么这值得做"？如果你的问题需要十句话解释才能说清，说明问题本身还不够聚焦。

### 2. 闭环是否完整

一个能跑通的极小闭环，胜过一堆"半成品功能"。

评委想看的是**输入 → 处理 → 输出 → 价值**的完整链条。哪怕功能简单，只要闭环成立、现场能演示，就已经胜过很多停留在 PPT 和代码片段的作品。

### 3. AI 是否用在刀刃上

2026 年的黑客松，评委已经对"套壳 ChatGPT"免疫。他们关注的是：**AI 在你的方案里解决了什么不可替代的问题？** 是用模型做了原本做不了的事情，还是仅仅把 API 包装了一层？

技术加分来自"技术方案与问题匹配"，而不是"用了多先进的模型"。

### 4. 表达是否清晰

同样质量的项目，表达差异能让最终名次差出好几个档位。这包括演示的流畅度、故事线的清晰度，以及评委提问时能否简洁回答核心决策。

## 48 小时时间分配建议

基于以上评审维度，一个经过验证的时间分配方案：

| 阶段 | 时长 | 动作 |
| --- | --- | --- |
| 需求定义 | 前 3-4 小时 | 锁定真实问题，写清用户与痛点，确定 Demo 最小闭环 |
| 核心闭环 | 前 24 小时 | 只做"能跑通的那一条主路径"，砍掉所有非必要功能 |
| 打磨演示 | 第 36-42 小时 | 预留整块时间做演示准备，而非继续加功能 |
| 路演准备 | 最后 6 小时 | 排练 Pitch、准备备选回答、检查环境 |

**最常犯的错**：在最后 6 小时还在加功能，导致演示不稳定、表达仓促。记住——评委看到的是"你的最后状态"，而不是"你做了多少"。

## 高频翻车点自查

赛前 1 小时，用这份清单自检：

- [ ] 开场 30 秒能否讲清"解决什么问题、为谁解决"
- [ ] 演示主路径是否能在评委面前稳定跑通（断网也演得出来吗）
- [ ] 能否说清"这个方案里 AI 到底做了什么不可替代的事"
- [ ] 是否准备了"你们最大的风险是什么"的诚实回答
- [ ] 是否有一个清晰的"下一步怎么做大"的故事

## 赛后沉淀比名次重要

无论拿没拿奖，赛后花 30 分钟复盘三件事：问题判断是否准确、闭环选得是否明智、团队配合哪里可改进。把这段经历整理成公开复盘，它的长期价值远超一块奖牌。

黑客松的本质是一次**在极限时间内验证判断力的实验**。评委打分打的不只是成品，更是你在这 48 小时里做出的每个取舍。

> 推荐阅读：本博客「黑客松获奖复盘」「黑客松 Demo 想拿高分」「黑客松作品设计方法论」，形成完整参赛体系。
