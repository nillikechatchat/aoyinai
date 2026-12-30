---
title: 秋招提前批要的是运行证据，不是模型清单
date: 2026-09-04T02:30:00.000Z
draft: false
description: 把「用过某某模型」改成可复现的数字：样本规模、通过率变化、单次成本。同一份材料同时服务面试和推免。
categories:
  - majors
tags:
  - 升学就业
  - 秋招
  - 作品集
  - 简历
  - 评测
image: covers/ai-major.svg
translations:
  en-US:
    title: >-
      Early Fall Recruitment Pre-Selection Requires Operational Proof, Not a
      Model List
    description: >-
      Replace claims like 'I've used XX model' with reproducible metrics: sample
      size, pass rate changes, and per-run cost. The same set of materials works
      for both job interviews and postgraduate recommendation.
  ja-JP:
    title: 秋採用の事前選考で必要なのはモデル一覧ではなく、実際に動作させた実績です
    description: >-
      「○○モデルを使ったことがある」という表現を、再現可能な数値に置き換えましょう：サンプル規模、合格率の変化、1回あたりのコスト。同じ資料を面接と推薦入学の両方に活用できます。
  ko-KR:
    title: 가을 채용 사전 선발에서 요구하는 것은 모델 목록이 아니라 실제 운용 실적입니다
    description: >-
      "○○ 모델 사용 경험이 있다"는 표현을 재현 가능한 수치로 대체하세요: 표본 규모, 합격률 변화, 1회당 비용. 같은 자료를 면접과
      추천 입학에 모두 활용할 수 있습니다.
  en-GB:
    title: >-
      Early Fall Recruitment Pre-Selection Requires Operational Proof, Not a
      Model List
    description: >-
      Replace claims like 'I've used XX model' with reproducible metrics: sample
      size, pass rate changes, and per-run cost. The same set of materials works
      for both job interviews and postgraduate recommendation.
---

## 面试官已经听过太多模型名

2026 年秋招提前批里，纯模型调参经历很难单独撑起一轮面试。对方更想看到：你在真实任务上定义过指标、跑过对比、能解释失败。一份带测试集的 README，比列出五六个模型名称更值钱。

最小证据包只有四项：任务说明、评测样本、版本对比表、边界与失败案例。数字不必很大，40 条真实样本上的通过率变化就足够打开对话。

## 同一份材料打两个场景

推免和秋招问的问题不同，证据可以共用。导师想看研究品味：你为什么这样切问题、评测是否诚实。面试官想看工程习惯：能不能复现、成本是否可控。把评测表和复现步骤放在仓库根目录，两种场合都直接打开。

本周可执行的动作：选一个暑期项目，补 20 条失败样本，跑一次模型对比，把表格贴进简历项目描述。
