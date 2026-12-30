---
title: 论文复现赛怎么打：先跑通，再谈超越
date: 2026-10-08T02:00:00.000Z
draft: false
description: 复现赛的 implicit 规则是：能复现的人，才有资格谈改进。本文给出 14 天复现节奏、常见翻车点和提交清单。
categories:
  - events
tags:
  - 复现
  - 竞赛
  - 论文
image: covers/ai-competition.svg
cover:
  image: covers/ai-competition.svg
  alt: 赛场历练，以赛代练
  hidden: false
translations:
  en-US:
    title: >-
      How to Tackle Paper Replication Competitions: Get It Running First, Then
      Talk About Outperforming
    description: >-
      The implicit rule of replication competitions is: only those who can
      successfully replicate the work are qualified to discuss improvements.
      This article provides a 14-day replication timeline, common pitfalls, and
      a submission checklist.
  ja-JP:
    title: 論文再現コンテストの勝ち方：まず正常に動作するようにしてから、性能向上を語る
    description: >-
      再現コンテストの暗黙のルールは、再現できる人だけが改良を語る資格があるということだ。本記事では、14日間の再現スケジュール、よくある失敗例、提出チェックリストを紹介する。
  ko-KR:
    title: '논문 재현 대회 공략법: 우선 재현에 성공하고, 그 다음 성능 향상을 논하라'
    description: >-
      재현 대회의 암묵적 규칙은 재현할 수 있는 사람만이 개선을 이야기할 자격이 있다는 것이다. 본 글에서는 14일 재현 일정, 흔한 실수
      포인트, 제출 체크리스트를 안내한다.
  en-GB:
    title: >-
      How to Tackle Paper Replication Competitions: Get It Running First, Then
      Talk About Outperforming
    description: >-
      The implicit rule of replication competitions is: only those who can
      successfully replicate the work are qualified to discuss improvements.
      This article provides a 14-day replication timeline, common pitfalls, and
      a submission checklist.
---

## 一、分数在「一致」之后才开始算

很多队伍一上来改结构、换 backbone，最后既没对齐原文指标，也说不清新方法好在哪。评审首先看：你是否在相同设定下靠近了论文数字。靠近了，改进才被当成改进。

《中庸》说「君子之道，辟如行远必自迩」。迩就是原文表格里的那一行。

![石阶之上，皆是赶路人](/images/illu-events.png)

## 二、14 天节奏

**D1–D2**：读通实验设定。数据集版本、预处理、评价指标、随机种子。把这些抄进一页纸，组内统一。

**D3–D6**：跑通官方或社区仓库。目标是：在约定硬件上得到可重复的数。差 1 个点可以接受，差 10 个点说明设定没对齐。

**D7–D10**：只改一件事。学习率、数据增强或一处结构。同时改三处，消融无法写。

**D11–D14**：固化脚本、画对比图、写复现报告。报告里必须有「我们没能对齐的地方」——诚实比吹涨幅更像做研究。

## 三、常见翻车

1. 用错数据划分，指标虚高；
2. 评价脚本与论文不一致（宏平均 vs 微平均）；
3. 预训练权重悄悄换了版本；
4. 把验证集当测试集调参。

这四条够让名次从前列掉到无人问津。提交前让没写代码的队友按 README 从零跑一遍。

## 四、提交清单

- 一键复现命令；
- 硬件与耗时；
- 与原文表格的逐项对比；
- 随机种子；
- 失败实验（至少一条）。

> 信以传信，疑以传疑。复现报告的信誉，来自你把疑点也写下来。

---

*能让别人三小时内复现你的复现，这场比赛就算打完了。*
