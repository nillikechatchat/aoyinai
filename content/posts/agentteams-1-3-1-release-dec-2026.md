---
title: AgentTeams 1.3.1 发布：助手独立会话、Persist 持续模式，多 Agent 团队学会自己排障
date: 2026-12-27T02:00:00.000Z
draft: false
description: >-
  AgentTeams v1.3.1 于 2026-12-24 发布：9 个仓库合计合并 164 个 PR。助手支持独立会话，长任务进入 Persist
  持续模式，Leader 可排查停滞节点并重新派工；Web 新增幻灯片与视频审阅，手机端支持连续语音导航，watchOS / Wear OS 预览版首次亮相。
categories:
  - t-agent
tags:
  - T-agent
  - AgentTeams
  - 多智能体
  - 开源
  - 版本发布
  - Human-in-the-loop
image: covers/t-agent.svg
cover:
  image: covers/t-agent.svg
  alt: 人与 Agent 团队，协作进化
  hidden: false
translations:
  ko-KR:
    title: >-
      AgentTeams 1.3.1 출시: 어시스턴트 독립 세션, Persist 지속 모드, 다중 Agent 팀이 스스로 장애를 해결하는
      법을 배우다
    description: >-
      AgentTeams v1.3.1은 2026년 12월 24일 출시되었습니다: 9개 저장소에서 총 164개의 PR가 병합되었습니다. 보조
      기능은 독립 세션을 지원하며, 장기 작업은 Persist 지속 모드로 전환됩니다. 리더는 정체된 노드를 조사하고 재할당할 수
      있습니다. 웹에는 슬라이드 및 영상 검토 기능이 추가되었고, 모바일에서는 연속 음성 내비게이션이 지원됩니다. watchOS/Wear
      OS 미리보기 버전이 처음 공개되었습니다.
  ja-JP:
    title: >-
      AgentTeams 1.3.1
      リリース：アシスタントの独立セッション、Persist持続モード、マルチエージェントチームが自力でトラブルシューティング可能に
    description: >-
      AgentTeams v1.3.1
      は2026-12-24にリリース：9つのリポジトリで合計164件のPRがマージされました。アシスタントが独立したセッションをサポートするようになり、長いタスクはPersist持続モードに移行可能に。Leaderは停滞ノードの調査と再作業の割り当てが可能となり、Web版にスライド・動画レビュー機能が追加されました。モバイル版が連続音声ナビゲーションをサポートし、watchOS
      / Wear OSプレビュー版が初めて登場します。
  en-US:
    title: >-
      AgentTeams 1.3.1 Released: Independent Assistant Sessions, Persist
      Persistent Mode, Multi-Agent Teams Learn to Troubleshoot Themselves
    description: >-
      AgentTeams v1.3.1 was released on December 24, 2026: a total of 164 PRs
      were merged across 9 repositories. The assistant now supports independent
      sessions, and long-running tasks can enter Persist continuous mode.
      Leaders can identify stalled nodes and reassign work. The web version adds
      slide and video review features, the mobile client supports continuous
      voice navigation, and preview versions for watchOS and Wear OS make their
      debut.
  en-GB:
    title: >-
      AgentTeams 1.3.1 Released: Independent Assistant Sessions, Persist
      Persistent Mode, Multi-Agent Teams Learn to Troubleshoot Themselves
    description: >-
      AgentTeams v1.3.1 was released on December 24, 2026: a total of 164 PRs
      were merged across 9 repositories. The assistant now supports independent
      sessions, and long-running tasks can enter Persist continuous mode.
      Leaders can identify stalled nodes and reassign work. The web version adds
      slide and video review features, the mobile client supports continuous
      voice navigation, and preview versions for watchOS and Wear OS make their
      debut.
---

## 一、多 Agent 协作，开始进入「长期主义」

2026 年 12 月 24 日，开源多 Agent 协作平台 **AgentTeams** 发布 **v1.3.1**（来源：官方 GitHub Release）。自 v1.3.0 以来，AgentTeams 及配套项目的 **9 个仓库共合并 164 个 PR**——Core 57 个、Web 37 个、App 与 Watch 共 36 个、6 个 Harness 合计 34 个。

如果上一版回答的是「能不能把一群 Agent 组织起来干活」，这一版回答的是更实际的问题：**活干到一半卡住了怎么办？任务跑得久，人要不要一直守着？交付物怎么一起看、一起改？**

官方给出的答案可以浓缩成五个关键词：**独立会话、Persist 持续模式、自动排障、交付审阅、随手处理**。

![人与 Agent 团队，协作进化](/images/illu-t-agent.png)

## 二、AgentTeams 是什么

按官网（[agentteams.cloud](https://agentteams.cloud/)）的定位，AgentTeams 是一个「开源 · 多 Agent 协作 · Human-in-the-loop」平台：

> 把目标交给 AI 助手，让 Agent 团队分工推进。从第一句需求到最终成果，在一个工作台里协作完成。

它采用 **Manager–Workers 架构**：Human 提出目标、提供上下文并参与决策；Manager 协调任务与 Workers；Workers 使用各自的运行时和工具执行任务、反馈进度与结果。协作基础设施包括承载会话的 Matrix 房间、MinIO / OSS 共享文件存储、Higress AI 网关，以及管理资源生命周期的 Controller。

几个值得注意的设计：

- **运行时开放**：OpenClaw、QwenPaw、Hermes、DeepSeek Harness（实验性）、OpenHuman、Codex 可以混编在同一支团队里，各用所长。
- **过程可见**：Dashboard 把 Overview、Tasks、Chat、Resources & Diagnostics 收进同一个控制台，任务看板是 Human-in-the-loop 的入口。
- **从目标到交付**：官网把协作拆成三步——定义目标 → 协作执行 → 共同交付。
- **开源 + 商业双轨**：开源版之外还有商业版 [AgentCore](https://www.aliyun.com/product/agentcore)，补齐企业账号、细粒度权限、云端托管与自动扩缩容等企业级能力。

第一次体验，可以直接用官网的「一键部署辩论小队」：主持人 + 正反两位辩手，围绕一个辩题交锋三轮（[示例地址](https://agentteams.cloud/examples/debate-squad/)）。

## 三、v1.3.1 的五个主要更新

### 1. 同一个助手，多个独立会话

每个话题保留自己的上下文。Web 和 App 支持新建、查找和切换助手会话；暂时不用的会话可以归档，需要时再恢复。每个会话有独立的聊天房间，运行时按房间区分上下文——切回旧会话，就能接着上次的进度聊。

### 2. 聊天里先看正文，按需展开过程

群聊保留头像和昵称，用三种气泡背景区分本人、其他成员和 Agent。思考和工具调用被移到正文气泡外：单独展开某一步即可查看详情，收起后仍保留执行记录。

翻历史也更顺手：上翻时会跳过只有思考或工具调用的记录，分批加载更早的内容，直到找到至少 5 条可读消息或到达会话开头，并尽量保持当前阅读位置。

### 3. 长任务可以持续跟进，遇到阻塞也能接着做

这是 1.3.1 最值得关注的更新。在任务详情中设置 **Persist 目标** 后，Leader 会按目标定期检查进展；持续没有变化时，系统会降低唤醒模型的频率。

即使没开持续模式，当节点长时间没有进展时，系统也会请负责这项任务的 Leader 检查：查看当前要求、上游交付、最近的工具活动、执行检查点和消息送达情况，再判断是否需要调整。阻塞解除后，Leader 可以更新节点的输入和执行要求、重新派工，并在 Worker 提交后继续验收和收尾——需要人工审批的步骤，仍然由你确认。

### 4. 交付文件和说明一起看

单个附件可以带上交付说明，团队交付报告会作为附件说明显示在同一条消息里。Web 新增 **幻灯片和视频审阅**：首稿发布后可以切换已交付的版本，对照具体页码或视频时间位置讨论修改，聊天记录和制作进度留在旁边。

### 5. 用语音找任务，在手机和手表上处理待办

Web、iOS、Android 和 macOS 支持连续语音导航，合计覆盖 80 多项导航功能，比如直接说「打开任务看板」「只看失败的任务」。手机首页集中展示待办和未读提醒；**watchOS 和 Wear OS 独立客户端（v0.0.1 预览版）** 首次推出，可以在手表上查看提醒、处理审批，以及查看和管理 Persist 目标。

## 四、任务执行与排障：这次更新的「里子」

宣传语之外，1.3.1 在任务执行链路上补了不少细节，值得负责落地的团队细看：

| 能力 | 说明 |
| --- | --- |
| 只重试一个执行中的节点 | 管理员可在 Web 任务拓扑中选择需要重试的节点，保留整份计划 |
| 节点停滞诊断 | Leader 可查看当前要求、上游交付、最近工具活动、执行检查点与消息送达情况 |
| 补齐输入后继续 | 阻塞解除后更新节点输入与执行要求、重新派工，原阻塞记录仍可查阅 |
| Worker 退出记录 | Worker 重启后仍可查看保留的退出信息，按需获取实时采样 |
| 自动归档 | 主任务完成、无活跃子任务且连续 15 天无协作活动的房间默认移出日常同步列表；消息和文件保留，私聊、普通群聊和团队房间不受影响 |
| 用量面板 | Web、iOS、Android 的会话用量面板用饼图展示每个 Worker 的 Token 占比、输入输出与缓存命中率 |

问题修复清单也很长：并行任务派工中「一个节点消息未送达导致其他独立节点被阻塞」、计划变更后的验收恢复、大任务说明过长导致 Matrix 消息发不出去、Codex 把其他已完成任务的文件一并发出的附件归属问题、升级后默认 Codex 镜像仍停留在旧版本等，都在这一版修复。

## 五、六个 Harness 运行时同步升级

1.3.1 的更新不是 Core 单点发力。六个运行时都支持了独立助手会话和持续模式检查，Codex、Claude Code 和 DeepSeek 还为启用签名保护的 Leader 提供了独立工作目录：

- **Codex**：私聊收到补充要求时可简短确认并继续执行原命令；新的补充到达或本轮结束后，不再发送过时的确认。
- **Claude Code**：安装依赖遇到临时网络故障会重试，聊天中减少后台检查消息。
- **Hermes**：改进停止执行时的进程清理，减少命令在后台继续运行。
- **QwenPaw**：收到精简派工通知后先校验回执，再读取完整要求并开始执行；MinIO 客户端配置移出工作区。
- **DeepSeek**：升级至 DSH 0.3.0-rc.4，保留 Worker 会话与任务交接记录，发送图片和文件优先走 Matrix 标准媒体上传接口。
- **OpenHuman**：规划时提供可用的任务 ID 和各节点必填信息，后台检查只在需要介入时向房间发消息。

## 六、客户端全家桶：Web v1.4.6、App v0.0.2、Watch v0.0.1

- **Web v1.4.6**：新增工作区首页，集中展示任务、资产、审批和助手提醒；连接设置集中展示局域网地址、二维码和证书信息；任务支持拖动查看依赖图；群聊可 @ 已加入房间的所有成员；新增幻灯片和视频审阅；团队和 Worker 头像可更换并同步到服务端。
- **App v0.0.2 预览版（iOS、Android、macOS，build 36）**：新增工作区首页；每个房间本地保留最近 2,000 条消息及相关工具记录；手机端长按任务卡可执行操作；交付文件支持缩略图与缓存复用。
- **Watch v0.0.1 预览版（watchOS、Wear OS，build 1）**：独立登录工作区，查看提醒、处理审批，查看和管理 Persist 目标。

Web 和 App 还同步接入了**安全输入卡**：可以指定凭据的用途和接收对象，覆盖模型 API Key、MCP 请求头和 Worker 环境变量，核对目标后再提交，聊天中通过回执查看处理结果。

## 七、升级前请留意

官方在 Release Notes 里列了三条升级注意事项，升级前建议逐条核对：

1. **检查自动归档设置。** Controller 启动约 1 分钟后首次扫描，之后每 24 小时扫描一次，已有任务房间首次扫描即可能归档。如需保留当前列表，升级前将 `AGENTTEAMS_TASK_ROOM_AUTO_ARCHIVE_DAYS` 或 Helm 的 `controller.taskRoomAutoArchiveDays` 设为 `0`（启用时可设为 1–365 天）。
2. **Kubernetes 部署需同步更新 Worker CRD**，以支持定向安全输入。
3. **任务文件上传默认上限为 64 MiB**，可在 Controller 设置 `AGENTTEAMS_FILE_MAX_SIZE` 调整；自建运行时镜像需同步更新 TeamHarness 和 `agt`。

## 八、如何获取与快速开始

准备至少 2 核 CPU、4 GB 可用内存（同时运行多个 Agent 建议 4 核 8 GB 起步），以及 Docker 或兼容的 Podman 环境（Windows 需先切换到 Linux 容器），然后运行对应系统的安装命令——官网安装器默认使用 v1.3.1：

```bash
# macOS / Linux
curl -fsSL https://agentteams.cloud/install.sh | bash
```

```powershell
# Windows PowerShell
iwr -UseBasicParsing https://agentteams.cloud/install.ps1 | iex
```

安装完成后访问 Dashboard（默认 `http://127.0.0.1:13000`），用安装器给出的管理员账号登录，在「助手」里找到 Manager 私聊发送「你好，请简单介绍一下你能做什么」即可验证。已有实例可以单独启动 Dashboard（v1.4.6）：

```bash
curl -fsSL https://agentteams.cloud/agentteams-dashboard.sh | bash
```

**版本获取入口：**

- 服务端：[AgentTeams v1.3.1](https://github.com/agentscope-ai/AgentTeams/releases/tag/v1.3.1)（Linux amd64 / arm64 镜像）、[Dashboard v1.4.6](https://github.com/agentteams-group/agentteams-dashboard/releases/tag/v1.4.6)、[Helm Chart 1.3.1](https://higress.io/helm-charts/agentteams-1.3.1.tgz)
- 客户端：[App v0.0.2 预览版](https://agentteams.cloud/docs/deploy/clients/#apps)（Android APK 已签名；iOS IPA 需自行签名；macOS DMG 仅支持 Apple 芯片）
- 手表：[Watch v0.0.1 预览版](https://agentteams.cloud/docs/deploy/clients/#watches)（watchOS 需自行签名；Wear OS 提供已签名 APK）
- 校验：[五个安装包的 SHA-256 校验值](https://github.com/agentteams-group/agentteams-app-client/releases/tag/v0.0.2)
- 文档：[快速开始](https://agentteams.cloud/docs/quickstart/) · [系统架构](https://agentteams.cloud/docs/basics/architecture/) · [客户端指南](https://agentteams.cloud/docs/deploy/clients/) · [项目源码](https://github.com/agentscope-ai/AgentTeams)

## 九、谁该升级

- **已经在用 AgentTeams 的团队**：如果遇到过任务卡住没人管、验收通知重试耗尽、大任务派不出去、并行节点互相阻塞，这一版基本是对症下药。
- **想让 Agent 跑长任务的团队**：Persist 持续模式 + Leader 自动检查停滞节点，把「人一直盯着」变成「有异常再介入」。
- **需要移动办公的人**：手机端语音导航 + 手表端审批，把「等回到电脑前再处理」变成随手处理。
- **第一次接触多 Agent 协作的读者**：官网的辩论小队示例 + 一键安装，是成本很低的入门方式。

《周易·系辞》说：「二人同心，其利断金。」多 Agent 协作真正难的不是把 Agent 放进同一个房间，而是让它们**分工清楚、交接有据、卡住有人管、交付能验收**。AgentTeams 1.3.1 补的正是后半段——让协作不仅「可见」，而且能「持续」。如果你也在搭自己的多 Agent 团队，这一版值得亲手跑一遍。

*本文基于 2026-12-27 前的官网与官方 Release Notes 整理，版本细节与安装要求以 [AgentTeams 官方文档](https://agentteams.cloud/docs/) 为准。*
