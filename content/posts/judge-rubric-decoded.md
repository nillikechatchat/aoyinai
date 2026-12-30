---
title: 评委打分表拆解：30 场黑客松里反复出现的五条
date: 2026-10-09T02:00:00.000Z
draft: false
description: 奖金和主题每年不同，打分表很像。本文从若干场 AI 黑客松的公开 rubric 与评审笔记里，抽出五条几乎总会被加权的标准，以及对应的做题方式。
categories:
  - hackathons
tags:
  - 评审
  - 黑客松
  - 打分
image: covers/hackathon.svg
cover:
  image: covers/hackathon.svg
  alt: 黑客松夜战，限期成事
  hidden: false
translations:
  en-US:
    title: >-
      Breakdown of Judge Scoring Sheets: 5 Criteria That Repeatedly Appear
      Across 30 Hackathons
    description: >-
      Prizes and themes change every year, but scoring sheets are nearly
      identical. This article extracts 5 criteria that are almost always
      weighted, along with corresponding approaches to tackling hackathon
      projects, from public rubrics and judges' notes of multiple AI hackathons.
  ja-JP:
    title: 審査員採点表の内訳：30回のハッカソンで繰り返し現れる5つの評価基準
    description: >-
      賞金とテーマは年ごとに異なりますが、採点表は非常に似通っています。本記事では、複数のAIハッカソンの公開rubricと審査員のメモから、ほぼ必ず重視される5つの評価基準と、それに対応するプロジェクトの進め方を抽出しました。
  ko-KR:
    title: '심사위원 채점표 분석: 30회 해커톤에서 반복해서 등장하는 5가지 기준'
    description: >-
      상금과 주제는 해마다 바뀌지만 채점표는 매우 유사합니다. 본 글에서는 여러 AI 해커톤의 공개 rubric과 심사위원 노트에서 거의
      항상 가중치가 부여되는 5가지 기준과 이에 대응하는 프로젝트 준비 방식을 추출했습니다.
  en-GB:
    title: >-
      Breakdown of Judge Scoring Sheets: 5 Criteria That Repeatedly Appear
      Across 30 Hackathons
    description: >-
      Prizes and themes change every year, but scoring sheets are nearly
      identical. This article extracts 5 criteria that are almost always
      weighted, along with corresponding approaches to tackling hackathon
      projects, from public rubrics and judges' notes of multiple AI hackathons.
---

## 一、评委时间极短

一位评委一晚可能看十几支队伍。他记得住的是：你解决谁的痛、演示有没有闭环、技术是否用在刀刃上。记不住你的模型名字。

《韩非子》说「短于理则寡于功」。理短，功就显得少。三分钟里要把理说短。

![烛照方寸，智涌八方](/images/illu-hackathons.png)

## 二、五条反复加权的标准

### 1. 问题真实

「我们做了一个 GPT 套壳」几乎不得分。要有具体用户：急诊分诊、采购比价、实验记录。最好有一位领域的人点头。虚构的 universal agent 很难打动人。

### 2. 闭环可演示

输入、处理、输出、下一步动作。缺一截，分数会从「有想法」停在中游。现场联网失败等于没有闭环，所以要离线备份。

### 3. AI 用在不可替代处

用规则能做的事，硬上大模型，评委会问「为什么」。把模型放在歧义、语言、多模态理解上，规则放在计费、权限、提交上。

### 4. 技术深度适可而止

自研训练循环很少在 48 小时里加分，除非你能证明它解决了演示里那个具体错误。检索、工具调用、评测集，这三样更常见、更好讲。

### 5. 知道边界

主动说「幻觉如何处理」「数据不能出域」，比假装已经生产就绪更像专业。评委里常有安全与产品背景，他们在等你提风险。

## 三、把 rubric 印在手上

开赛两小时内找到打分表，按权重排工作。创新 10%、完成度 40% 的比赛，不要把时间花在新架构上。权重没公开，就按「演示闭环 > 故事 > 模型品牌」默认排序。

> 知彼知己。彼是打分表，己是这 48 小时能做完的那一块。

---

*答辩最后 20 秒留给「我们没做的」——这往往是加分句。*
