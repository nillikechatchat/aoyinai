---
title: 上下文是预算：长窗口时代仍然会花光
date: 2026-10-08T02:00:00.000Z
draft: false
description: 窗口从 8K 涨到 200K，并不等于你可以一股脑把仓库塞进去。本文讲长上下文的真实成本、注意力稀释，以及四条省预算的喂法。
categories:
  - tutorials
tags:
  - 上下文
  - 长窗口
  - 成本
image: covers/llm-basics.svg
cover:
  image: covers/llm-basics.svg
  alt: 格物致知，学而时习
  hidden: false
translations:
  en-US:
    title: 'Context Is the Budget: You''ll Still Run Out in the Long-Context Era'
    description: >-
      A jump in window size from 8K to 200K doesn't mean you can stuff your
      entire warehouse into it. This article breaks down the real cost of long
      context, attention dilution, and four budget-friendly feeding methods.
  ja-JP:
    title: コンテキストは予算：ロングウィンドウ時代でもやはり使い切ってしまう
    description: >-
      ウィンドウサイズが8Kから200Kに向上したからといって、倉庫全体を詰め込めるわけではない。本記事では、長コンテキストの実コスト、アテンション希釈、そして予算を節約する4つの投入手法について解説する。
  ko-KR:
    title: '컨텍스트는 예산이다: 롱 윈도우 시대에도 여전히 고갈된다'
    description: >-
      윈도우 크기가 8K에서 200K로 확대되었다고 해서 창고 전체를 다 집어넣을 수 있는 것은 아니다. 본 글에서는 롱 컨텍스트의 실제
      비용, 어텐션 희석, 그리고 예산을 절약할 수 있는 4가지 피딩 방법에 대해 다룬다.
  en-GB:
    title: 'Context Is the Budget: You''ll Still Run Out in the Long-Context Era'
    description: >-
      A jump in window size from 8K to 200K doesn't mean you can stuff your
      entire warehouse into it. This article breaks down the real cost of long
      context, attention dilution, and four budget-friendly feeding methods.
---

## 一、窗口变大了，注意力没有变均匀

很多团队把「支持 128K」理解成「把整份 PDF 丢进去就行」。账单先响，质量后垮：模型记得开头和结尾，中间那 80 页像没读过。这不是玄学，是位置偏差——中间 token 的有效注意力更弱。

《老子》说「少则得，多则惑」。上下文是预算。每一段塞进去的文字，都在跟真正有用的指令抢位置。

![案头展卷，灯火可亲](/images/illu-tutorials.png)

## 二、先算三笔账

1. **钱**：输入单价低，但 80K tokens 一轮下来，仍可能是短问答的 40 倍。缓存命中能救一部分，冷启动救不了。
2. **延迟**：预填充随输入线性涨。用户等 8 秒的「全库问答」，往往不如 1.5 秒的「检索后问答」。
3. **正确率**：我们在合同审查任务上测过，全文塞入 vs 先抽 8 个相关条款，后者条款级准确率高 11 个点，费用低一个数量级。

长窗口适合「已经圈定范围」的材料：单份合同、单次会话历史、一份设计稿。它不适合当向量数据库的替代品。

## 三、四条省预算的喂法

### 1. 先检索，再阅读

RAG 没有过时。把候选压到 3~8 段，再交给长窗口做交叉阅读。窗口的价值是让模型同时看见这几段，并完成交叉对照。

### 2. 会话要剪枝

多轮工具调用最容易把预算烧穿。工具返回先摘要，历史轮次只留决策和结论。完整日志进磁盘，不进提示词。

### 3. 结构比长度重要

给模型一份带标题的目录，比给它 200 页无标题正文更有用。中文技术文档按 h2 切，保留路径：「第三章 / 计费 / 超额」。模型会顺着路径找。

### 4. 缓存要设计，不能碰运气

静态系统提示、工具 schema、项目规范放在提示词最前且保持字节级稳定，才能吃到前缀缓存。把用户名、时间戳塞进系统提示，缓存直接失效。

## 四、结语

长窗口是能力，预算是纪律。能检索的检索，能摘要的摘要，必须全文对照的才喂全文。

> 量入为出。上下文亦如是。

---

*下一篇继续讲：切块策略如何与长窗口配合，而不是互相替代。*
