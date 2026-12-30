---
title: API 账单拆成四段：输入、输出、工具、重试
date: 2026-09-04T05:10:00.000Z
draft: false
description: 只看百万 token 单价会低估 Agent 成本。把每次任务拆成输入、输出、工具调用和失败重试，才能比较 Flash 与旗舰是否真便宜。
categories:
  - cloud-deals
tags:
  - 算力优惠
  - 成本
  - Agent
  - Token
  - 账单
image: covers/cloud-deals.svg
translations:
  en-US:
    title: 'API Bill Split into Four Segments: Input, Output, Tools, Retries'
    description: >-
      Looking only at the per-million token price will underestimate Agent
      costs. Only by breaking down each task into input, output, tool calls, and
      failed retries can you truly compare whether Flash is cheaper than the
      flagship model.
  ja-JP:
    title: APIの請求書を4つのセグメントに分割：入力、出力、ツール、再試行
    description: >-
      100万トークンあたりの単価だけを見ると、エージェントのコストを過小評価してしまいます。各タスクを入力、出力、ツール呼び出し、失敗時の再試行に分割することで、Flashとフラッグシップモデルのどちらが本当に安いかを比較できます。
  ko-KR:
    title: 'API 청구서를 4개 세그먼트로 분할: 입력, 출력, 도구, 재시도'
    description: >-
      백만 토큰당 단가만 보면 에이전트 비용을 과소평가하게 됩니다. 각 작업을 입력, 출력, 도구 호출, 실패 재시도로 분해해야
      Flash와 플래그십 모델이 실제로 더 저렴한지 비교할 수 있습니다.
  en-GB:
    title: 'API Bill Split into Four Segments: Input, Output, Tools, Retries'
    description: >-
      Looking only at the per-million token price will underestimate Agent
      costs. Only by breaking down each task into input, output, tool calls, and
      failed retries can you truly compare whether Flash is cheaper than the
      flagship model.
---

## 单价下降，账单未必下降

token 均价下跌后，很多人以为「换更便宜的模型就省钱」。Agent 场景里，输出和工具调用才是大头：一次任务可能包含多轮思考、几次检索、一次代码执行和两次重试。只比较输入单价，会得出错误的选型结论。

## 怎么记

每次任务写四列：输入 token 费用、输出 token 费用、工具 / 检索费用、因失败产生的重试费用。周报只看「完成一次成功任务的全成本」和完成率。完成率低的模型，哪怕单价更低，全成本也会更高。

缓存命中定价（部分国产 API 已提供）适合长系统提示词。把稳定的系统提示放进可缓存前缀，比把整段对话每次重传更省。具体折扣以厂商定价页为准。
