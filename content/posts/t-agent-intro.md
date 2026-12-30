---
title: T-agent：我正在做的多智能体协作框架
date: 2026-06-26T12:00:00.000Z
draft: false
description: T-agent 是一个面向研究场景的多智能体协作框架。
categories:
  - t-agent
tags:
  - T-agent
  - 多智能体
  - 开源项目
image: covers/t-agent.svg
cover:
  image: covers/t-agent.svg
  alt: T-agent
  hidden: false
translations:
  en-US:
    title: 'T-agent: The Multi-Agent Collaboration Framework I''m Developing'
    description: >-
      T-agent is a multi-agent collaboration framework designed for research
      scenarios.
  ja-JP:
    title: T-agent：私が開発中のマルチエージェント協調フレームワーク
    description: T-agentは研究シーン向けのマルチエージェント協調フレームワークです。
  ko-KR:
    title: 'T-agent: 제가 개발 중인 멀티 에이전트 협업 프레임워크'
    description: T-agent는 연구 환경을 위한 멀티 에이전트 협업 프레임워크입니다.
  en-GB:
    title: 'T-agent: The Multi-Agent Collaboration Framework I''m Developing'
    description: >-
      T-agent is a multi-agent collaboration framework designed for research
      scenarios.
---

## 项目初衷

在大模型 + Agent 时代，单 Agent 的能力上限受到工具调用、上下文长度、任务复杂度的多重约束。**T-agent** 探索"任务分解 + 角色分工 + 协同验证"的多智能体范式。

## 核心特性

- **角色定义（Role）**：用 DSL 描述 Agent 身份与能力
- **任务编排（Plan）**：自动拆解 + 动态调整
- **通信协议（Comm）**：结构化消息总线
- **可观测性（Trace）**：完整可视化执行轨迹

## 架构概览

```mermaid
graph TD
  A[用户任务] --> B[Planner]
  B --> C[Researcher]
  B --> D[Coder]
  B --> E[Reviewer]
  C --> F[Tool Router]
  D --> F
  E --> G[Verifier]
  F --> H[Result]
  G --> H
```

## 路线图

- [x] v0.1 单智能体 + 工具调用
- [x] v0.2 多智能体协作
- [ ] v0.3 长期记忆与用户偏好
- [ ] v0.4 可视化 Studio
- [ ] v1.0 完整企业级特性

## 开源计划

源码会持续在 GitHub 公开，欢迎贡献 issue、PR 和新角色模板。

> 下一篇文章会写《T-agent 的角色设计与提示词工程实践》。
