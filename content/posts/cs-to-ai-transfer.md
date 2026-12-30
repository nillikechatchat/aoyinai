---
title: 转专业读 AI：必须补的五门，可以后置的三门
date: 2026-10-09T02:00:00.000Z
draft: false
description: 从软件、自动化、数学转到人工智能，最容易在「补课清单」上迷路。本文按优先级给出必补与可后置，并附一个学期的课表草案。
categories:
  - majors
tags:
  - 转专业
  - 课程
  - 补课
image: covers/ai-major.svg
cover:
  image: covers/ai-major.svg
  alt: 升学择业，知止而后定
  hidden: false
translations:
  en-US:
    title: >-
      Switching Majors to Study AI: 5 Required Make-Up Courses, 3 That Can Be
      Postponed
    description: >-
      Students switching to AI from software, automation, or mathematics are
      most likely to get lost on their "make-up course list". This article ranks
      required and postponable courses by priority, and includes a draft
      semester schedule.
  ja-JP:
    title: AI専攻に転向する場合：必修の補講5科目、後回し可能な3科目
    description: >-
      ソフトウェア、オートメーション、数学の各専攻からAIに転向する場合、「補講リスト」で迷いやすい。本記事は優先度順に必修科目と後回し可能な科目を紹介し、1学期の時間割案も掲載している。
  ko-KR:
    title: 'AI 전공으로 전과하기: 필수 보충 과목 5개, 미뤄도 되는 3개'
    description: >-
      소프트웨어, 자동화, 수학 전공에서 AI로 전과할 경우 '보충 과목 목록'에서 길을 잃기 쉽다. 본 글은 우선순위에 따라 필수 보충
      과목과 미뤄도 되는 과목을 정리하고, 한 학기 시간표 초안도 함께 제공한다.
  en-GB:
    title: >-
      Switching Majors to Study AI: 5 Required Make-Up Courses, 3 That Can Be
      Postponed
    description: >-
      Students switching to AI from software, automation, or mathematics are
      most likely to get lost on their "make-up course list". This article ranks
      required and postponable courses by priority, and includes a draft
      semester schedule.
---

## 一、别从「深度学习」开始

转专业的同学常买最厚的那本深度学习书，两周后卡在反向传播的矩阵形状上。真正挡住你的，往往是概率直觉、线性代数的几何意义，以及把实验跑通的工程习惯。

《荀子》说「不积跬步，无以至千里」。跬步是线代和代码，千里才是 Transformer。

![庠序之内，薪火相传](/images/illu-majors.png)

## 二、必须补的五门

1. **线性代数（几何视角）**：特征值、投影、SVD。能解释 PCA 在干什么，再碰 embedding。
2. **概率与信息论入门**：条件概率、KL、最大似然。看不懂 loss 曲线时，多半缺这个。
3. **Python 工程**：虚拟环境、CUDA 报错、数据管道。模型课教公式，实验室要的是你周五前跑出 baseline。
4. **机器学习基础**：偏差方差、正则、交叉验证。没有这层，深度学习课会像空中楼阁。
5. **一门 NLP 或 CV 实践课**：带作业、带数据。只听网课，缺少被截止日期逼着交实验的压力。

软件工程背景的人，3 和 5 会快；数学背景的人，1 和 2 会快。自动化背景两边都要补一点，但控制系统直觉在机器人方向是加分。

## 三、可以后置的三门

1. **凸优化全文**：懂梯度、学习率、正则即可入门，细节等你真的在推新算法再读。
2. **强化学习大部头**：除非你明确做控制或 Agent 决策，否则先把监督学习和语言模型做扎实。
3. **编译原理/体系结构深水区**：对写内核、做推理引擎的人必要，对做应用与研究的人可以后置。

后置不是永远不学，是先用一个能跑的系统换信心。

## 四、一个学期的草案

周中：线代习题 + 概率作业。周末：跟一门实践课交两个实验。同步读一篇「能复现」的论文，把仓库跑通，写一页笔记。学期末你该有：一份 GitHub 实验记录、一份复现报告、一份还算清楚的缺口清单。

考研或申请时，这份清单比「我看完了某某课」更像证据。

> 知止而后有定。先止于五门，再谈广博。

---

*补课最怕平行开启八条线。一条实践课加两门基础，已经很满。*
