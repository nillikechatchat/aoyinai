---
title: 黑客松团队组建指南：找到对的人比写对代码更重要
date: 2026-07-11T04:00:00.000Z
draft: false
description: 黑客松的核心不是技术，是团队。如何找到互补的队友、分工协作、在 48 小时内做出可演示的产品。
categories:
  - hackathons
tags:
  - 黑客松
  - 团队
  - 协作
  - 产品
  - vibe coding
image: covers/hackathon-winning-tips.svg
translations:
  en-US:
    title: >-
      Hackathon Team Building Guide: Finding the Right People Is More Important
      Than Writing Correct Code
    description: >-
      The core of a hackathon is not technology, but the team. Learn how to find
      complementary teammates, divide responsibilities and collaborate, and
      build a demoable product within 48 hours.
  ja-JP:
    title: ハッカソン チーム結成ガイド：適切な人材を見つけることは、正しいコードを書くことよりも重要です
    description: >-
      ハッカソンの核心は技術ではなく、チームにあります。補完し合えるチームメイトの見つけ方、役割分担と協業、そして48時間以内にデモ可能なプロダクトを作る方法を解説します。
  ko-KR:
    title: '해커톤 팀 구성 가이드: 적합한 인재를 찾는 것이 정확한 코드를 작성하는 것보다 중요합니다'
    description: >-
      해커톤의 핵심은 기술이 아니라 팀입니다. 상호 보완적인 팀원을 찾는 방법, 역할 분담과 협업, 그리고 48시간 내 데모 가능한 제품을
      만드는 방법을 안내합니다.
  en-GB:
    title: >-
      Hackathon Team Building Guide: Finding the Right People Is More Important
      Than Writing Correct Code
    description: >-
      The core of a hackathon is not technology, but the team. Learn how to find
      complementary teammates, divide responsibilities and collaborate, and
      build a demoable product within 48 hours.
---

## 团队比技术重要

参加过黑客松的人都有一个共识：**赢的团队不一定是技术最强的，但一定是配合最好的。**

一个技术很强但各自为战的 4 人团队，往往输给一个技术一般但分工明确的 3 人团队。原因很简单：黑客松的时间有限（通常 24-48 小时），沟通成本是最大的瓶颈。

## 理想团队构成

### 3-4 人是最优规模

- **2 人太少**：一个人写代码一个人做 PPT，没有人做产品思考
- **5 人太多**：沟通成本指数级增长，决策变慢
- **3-4 人**：刚好覆盖核心角色，沟通高效

### 核心角色

| 角色 | 职责 | 技能要求 |
|------|------|---------|
| 产品/队长 | 需求定义、功能取舍、演示 | 产品思维、表达能力 |
| 全栈开发 | 前后端开发、API 对接 | 编程能力、快速实现 |
| AI 工程师 | 模型调用、prompt 工程、数据处理 | LLM 使用、工具调用 |
| 设计/文档 | UI 设计、PPT、演示视频 | 设计能力、讲故事 |

在 vibe coding 时代，很多工作可以交给 AI 辅助完成，所以**一个人可以兼任多个角色**。但产品思维和演示能力是 AI 无法替代的。

## 去哪里找队友

1. **赛事官方群**：大多数黑客松都有 Discord/微信群，里面有人在找队友
2. **Datawhale 社区**：组队学习积累的人脉，适合找有共同学习背景的队友
3. **GitHub/社交媒体**：发帖说明你的技能和需求
4. **线下活动**：黑客松开场前的组队环节，面对面沟通效率最高

## 分工协作策略

### 时间分配（48 小时黑客松）

```
前 4 小时：讨论需求、确定 MVP 范围、分工
中间 36 小时：并行开发、每 6 小时同步一次
最后 8 小时：集成测试、修 bug、做 PPT、排练演示
```

### 功能取舍原则

- **MVP 只做 1 个核心功能**：不要贪多，把一个功能做到能演示
- **砍掉一切"nice to have"**：登录、注册、设置页——全部砍掉
- **先跑通再优化**：先用硬编码让流程跑通，再考虑通用性

### 代码协作

- **用 Git**：不要用 U 盘传代码
- **前后端分离**：前端用 mock 数据先开发，后端接口好了再对接
- **API 文档先行**：先定义好接口，前后端并行开发

## 演示技巧

演示是黑客松的最后一环，也是最容易翻盘的一环：

1. **讲故事，不要讲技术**：评委想听的是"你解决了什么问题"，不是"你用了什么框架"
2. **现场演示**：比 PPT 截图有说服力 100 倍
3. **控制时间**：5 分钟演示 = 1 分钟问题 + 3 分钟产品 + 1 分钟总结
4. **准备 Plan B**：如果现场演示失败，准备一个录屏视频

## 避坑清单

- 不要在比赛开始后才讨论"做什么"——提前想好 2-3 个方向
- 不要试图用新技术栈——用你最熟悉的技术
- 不要熬夜到天亮——疲劳状态下写出的代码全是 bug
- 不要忽略提交要求——格式、文件名、README，细节决定成败

> 推荐阅读：本博客《黑客松获奖攻略》和《B 站 AI 创造公开赛》赛事详情。
