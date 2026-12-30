---
title: 用失败样本做回归：模型对比从感觉变成表格
date: 2026-09-04T01:30:00.000Z
draft: false
description: 把线上或作业里的失败输入收成回归集，每次换模型、改提示词都先跑这批样本，避免「看起来更好」的错觉。
categories:
  - tutorials
tags:
  - 教程
  - 评测
  - 失败样本
  - 回归测试
  - LLM
image: covers/llm-basics.svg
translations:
  en-US:
    title: >-
      Regression with Failure Samples: Model Comparison Shifts From Gut Feeling
      to Tables
    description: >-
      Collect failure inputs from online services or workflows into a regression
      set, and run this batch of samples first every time you switch models or
      adjust prompts, to avoid the illusion of 'seemingly better performance'.
  ja-JP:
    title: 失敗サンプルを用いた回帰：モデル比較を感覚から表へ
    description: >-
      オンラインサービスや業務フローからの失敗入力を回帰セットにまとめ、モデルを変更したりプロンプトを調整したりするたびにまずこのサンプル群を実行し、「良くなったように見える」という錯覚を避ける。
  ko-KR:
    title: '실패 샘플을 활용한 회귀: 모델 비교를 감각에서 표로'
    description: >-
      온라인 서비스나 업무 프로세스의 실패 입력을 회귀 세트로 수집하고, 모델을 변경하거나 프롬프트를 수정할 때마다 먼저 해당 샘플 세트를
      실행하여 '더 나아 보인다'는 환상을 피하세요.
  en-GB:
    title: >-
      Regression with Failure Samples: Model Comparison Shifts From Gut Feeling
      to Tables
    description: >-
      Collect failure inputs from online services or workflows into a regression
      set, and run this batch of samples first every time you switch models or
      adjust prompts, to avoid the illusion of 'seemingly better performance'.
---

## 成功案例会骗人，失败案例不会

抽检几条「回答得很流畅」的对话，几乎总会觉得新模型更好。真正决定产品能不能用的，是空输入、超长上下文、工具超时、用户改口这几类失败。把它们收成回归集，比再写二十条漂亮示范更有用。

## 失败类别先写死

建议至少覆盖五类：格式不合规、事实无依据、工具调用参数错、超时后无降级、用户追问后上下文丢失。每类 3 至 5 条就够开学阶段使用。

每次改动只允许做一件事：换模型，或改提示词，或改检索。三件事一起改，表格无法归因。

## 回归怎么跑

用同一脚本、同一温度、同一随机种子跑完回归集，输出通过 / 失败和成本。分数下降就回滚；分数持平但成本下降，才能替换默认模型。Flash 档适合承担这套高频回归，旗舰档留给回归通过后再跑的长程任务。
