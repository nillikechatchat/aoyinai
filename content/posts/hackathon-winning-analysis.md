---
title: 黑客松获奖复盘：他们做对了什么
date: 2026-07-11T08:00:00.000Z
draft: false
description: 分析多个黑客松获奖项目的共同特征，总结出获奖团队在选题、实现和演示三个环节的关键决策。
categories:
  - hackathons
tags:
  - 黑客松
  - 获奖
  - 复盘
  - 产品
  - AI
image: covers/hackathon-winning-tips.svg
translations:
  en-US:
    title: 'Hackathon Winning Retrospective: What They Did Right'
    description: >-
      Analyzes the common characteristics of multiple award-winning hackathon
      projects, summarizing the key decisions winning teams made in the three
      stages of topic selection, implementation, and presentation.
  ja-JP:
    title: ハッカソン受賞プロジェクトの振り返り：彼らが正しかった点
    description: 複数のハッカソン受賞プロジェクトの共通点を分析し、受賞チームがテーマ選定、実装、プレゼンテーションの各段階で下した重要な意思決定をまとめます。
  ko-KR:
    title: '해커톤 수상 프로젝트 회고: 그들이 잘한 점'
    description: >-
      다수의 해커톤 수상 프로젝트의 공통 특징을 분석하여, 수상 팀이 주제 선정, 구현, 발표 세 단계에서 내린 핵심 의사결정을
      정리합니다.
  en-GB:
    title: 'Hackathon Winning Retrospective: What They Did Right'
    description: >-
      Analyzes the common characteristics of multiple award-winning hackathon
      projects, summarizing the key decisions winning teams made in the three
      stages of topic selection, implementation, and presentation.
---

## 获奖项目的共性

分析了 2025-2026 年多个黑客松（包括 B 站 AI 创造公开赛、Datawhale 黑客松、魔搭 AI Camp）的获奖项目后，发现它们有一些共同特征。

这些特征不是"技术最强"或"代码最多"，而是**在有限时间内做出了最能打动评委的东西**。

## 选题：解决一个具体问题

获奖项目的选题通常有以下特点：

**1. 问题具体，不宏大**

- 差："用 AI 改善教育" —— 太大，做不完
- 好："帮高三学生用 AI 整理错题本" —— 具体，48 小时能做出来

**2. 有真实用户场景**

获奖项目通常回答了"谁会用这个问题"这个问题。不是"技术很酷"，而是"真的有人需要"。

**3. 有差异化**

如果 10 个团队都做"AI 聊天机器人"，评委会审美疲劳。找到一个独特的切入角度。

## 实现：做减法比做加法重要

获奖团队通常在实现阶段做了大量的**减法**：

**功能砍到只剩一个核心**

```
初始想法：AI 学习助手（聊天 + 笔记 + 测试 + 进度追踪）
砍到：AI 错题本（自动分类 + 生成类似题）
```

**技术选最熟的，不选最新的**

```
差：用刚发布的 SOTA 模型，花 6 小时配环境
好：用你最熟的 GPT-4o API，30 分钟跑通
```

**先跑通再优化**

```
差：花 4 小时设计完美的数据库 schema
好：先用 JSON 文件存数据，跑通整个流程再考虑数据库
```

## 演示：讲故事比讲技术有效

获奖团队的演示通常有以下结构：

**1. 问题（1 分钟）**

"我妈妈是一名农村教师，她每天要花 2 小时批改作业。"

**2. 解决方案（2 分钟）**

现场演示产品，让评委看到实际效果。

**3. 技术亮点（1 分钟）**

简要说明用了什么技术，为什么选择这个方案。

**4. 总结（30 秒）**

"我们的产品帮老师把批改时间从 2 小时缩短到 10 分钟。"

## 获奖团队的时间分配

以 48 小时黑客松为例：

```
前 4 小时：选题 + 分工 + 搭建基础框架
中间 30 小时：并行开发核心功能
中间 8 小时：集成 + 调试 + 修 bug
最后 6 小时：做 PPT + 排练演示 + 录制备份视频
```

注意：**最后 6 小时做演示准备**。很多技术很强的团队因为演示准备不足而落选。

## 评委视角

了解评委怎么看比赛，能帮你做出更好的决策：

- **评委看每个项目的时间很短**（通常 3-5 分钟），所以演示要精炼
- **评委关注的是"解决了什么问题"**，不是"用了什么技术"
- **现场演示比 PPT 截图有说服力 100 倍**
- **有用户反馈（哪怕是测试用户的）比没有强**

## 避坑清单

- 不要在比赛开始后才讨论"做什么"——提前想好 2-3 个方向
- 不要试图做一个"完整的产品"——做 MVP，做最小可演示版本
- 不要忽略团队协作——用 Git、写文档、定期同步
- 不要熬夜到天亮——疲劳状态下写出的代码全是 bug
- 不要忽略提交要求——格式、文件名、README，细节决定成败

> 推荐阅读：本博客《黑客松团队组建指南》和《B 站 AI 创造公开赛》赛事详情。
