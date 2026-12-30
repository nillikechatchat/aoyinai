---
title: B200 每小时降到 7.69 美元：Lambda 11 月 16 日调价与零成本三件套
date: 2026-11-10T06:00:00.000Z
draft: false
description: >-
  Lambda 官方定价页确认 11 月 16 日 00:00 UTC 起全线云 GPU 调价，8 卡 B200 降至 7.69 美元/GPU/小时；同期
  Google 免费层、OpenRouter :free 模型与 GitHub 学生包构成零成本三件套。价格随时变动，以官方最新公告为准。
categories:
  - cloud-deals
tags:
  - 算力优惠
  - GPU云
  - Lambda
  - 免费额度
  - 学生包
  - 成本优化
image: covers/cloud-deals.svg
cover:
  image: covers/cloud-deals.svg
  alt: 君子生非异也，善假于物也
  hidden: false
translations:
  en-US:
    title: >-
      B200 drops to $7.69 per hour: Lambda's November 16 price adjustment and
      zero-cost trio
    description: >-
      Lambda's official pricing page confirms that all cloud GPU prices will be
      adjusted starting 00:00 UTC on November 16, with 8-card B200 dropping to
      $7.69 per GPU per hour; at the same time, Google Free Tier, OpenRouter
      :free models and GitHub Student Pack form a zero-cost trio. Prices are
      subject to change at any time, please refer to the latest official
      announcements for the latest information.
  ja-JP:
    title: B200が1時間あたり7.69ドルに値下がり：Lambdaの11月16日価格改定とゼロコスト3点セット
    description: >-
      Lambdaの公式価格ページでは、11月16日午前0時UTCより全クラウドGPUの価格改定が実施され、8枚構成のB200が1GPUあたり1時間7.69ドルに値下がりすることが確認されました。同時に、Google無料層、OpenRouter
      :freeモデル、GitHub Student
      Packの3つでゼロコスト3点セットが構成されます。価格は随時変更される場合があり、最新情報は公式の最新告知をご確認ください。
  ko-KR:
    title: 'B200이 시간당 7.69달러로 인하: Lambda 11월 16일 가격 조정 및 무료 3종 세트'
    description: >-
      Lambda 공식 가격 페이지에서 11월 16일 00:00 UTC부터 전체 클라우드 GPU 가격 조정이 시행되며, 8카드 B200이
      GPU당 시간당 7.69달러로 인하된다고 확인했습니다. 동시에 Google 무료 티어, OpenRouter :free 모델,
      GitHub Student Pack로 무료 3종 세트가 구성됩니다. 가격은 언제든지 변경될 수 있으며, 최신 정보는 공식 최신 공지를
      참고해 주세요.
  en-GB:
    title: >-
      B200 drops to $7.69 per hour: Lambda's November 16 price adjustment and
      zero-cost trio
    description: >-
      Lambda's official pricing page confirms that all cloud GPU prices will be
      adjusted starting 00:00 UTC on November 16, with 8-card B200 dropping to
      $7.69 per GPU per hour; at the same time, Google Free Tier, OpenRouter
      :free models and GitHub Student Pack form a zero-cost trio. Prices are
      subject to change at any time, please refer to the latest official
      announcements for the latest information.
---

## 一、一张生效日为 11 月 16 日的价目表

Lambda 官方定价页列出新价格体系，生效时间 11 月 16 日 00:00（UTC）：8 卡 B200 节点降至每 GPU 小时 7.69 美元，8 卡 H100 降至 4.59 美元，A100 40GB 单卡 1.99 美元，A6000 1.09 美元，V100 0.79 美元；1-Click Clusters 大集群档，B200 256 卡每 GPU 小时 8.87 美元，H100 256 卡 5.54 美元；公司域名同步迁移至 lambda.com（来源：Lambda 官方定价页，2026-11-10 核验）。本文所有价格与额度随时可能调整，以各厂商官方页面最新公告为准。

![君子生非异也，善假于物也](/images/illu-cloud-deals.png)

《荀子》说「君子生非异也，善假于物也」。算力省钱的本质就是「善假于物」：借价格阶梯、借免费层、借身份福利。本文先讲 Lambda 这张表的用法，再盘点当前仍有效的三条零成本路径。

### 2. 怎么读这张调价表

三个读法。第一，看斜率：B200 单卡 7.69 美元对 H100 单卡 4.59 美元，单位算力价格比约 1.67 倍，而 B200 对 H100 的训练吞吐提升通常高于此比例（以实际负载测试为准），大模型继续预训练的场景下 B200 性价比占优；推理微调这类中小任务，H100 与 A100 仍是稳妥选择。第二，看粒度：A6000 与 V100 的存在说明「百元级月预算」也有入场券——A6000 1.09 美元/小时，一天跑 8 小时实验约合 6.3 元人民币/小时量级（按当前汇率估算，示意）。第三，看集群档差价：256 卡集群档比单节点零售价高约 15%，买的是「开箱即用的互联与调度」，确定性交付场景值得付这个溢价。

| 型号（每 GPU 小时） | 新价（11-16 起） | 适用场景 |
| --- | --- | --- |
| B200（8 卡节点） | $7.69 | 大规模训练、长上下文推理 |
| H100（8 卡节点） | $4.59 | 主力训练与高并发推理 |
| A100 40GB | $1.99 | 微调、中等规模推理 |
| A6000 | $1.09 | 实验与小模型训练 |
| V100 | $0.79 | 教学、批处理离线任务 |

比价时的另外两个数据源：Vast.ai 官方公开每 GPU 型号的最低价、p10 与中位价 JSON 行情源，每小时更新（来源：Vast.ai 官方定价说明页），适合做市场价参照系；RunPod 11 月 2 日宣布开发者数量突破 100 万（来源：RunPod 官方博客），其 Pods 分 Reserved 与 Spot 两档，Serverless 冷启动官方口径低于 200 毫秒——突发推理场景值得对比 Spot 价格。

### 3. 零成本三件套：免费层的现状

预算为零时，当前仍有效的三条路。**第一条，Google AI Studio / Gemini API 免费层**：官方定价页列明 Gemini 3.8 Flash、3.6 Flash、Flash-Lite 系列等型号保留免费调用额度；Grounding with Google Search 提供每月 5000 次免费请求（Gemini 3+ 共享额度）；Gemini 4 Carbon 免费层暂未开放（来源：Google AI 官方定价页，2026-11-10 核验）。免费层适合原型验证与个人工具，注意免费档数据可能被用于服务改进，商用敏感数据走付费档。**第二条，OpenRouter :free 模型**：带 :free 后缀的模型零价格调用，本月上新值得关注的包括 Thinking Machines 的 Inkling 2 Small（594B 总参、17B 激活、1M 上下文，11 月 9 日上架）与 Liquid LFM3-1.7B（来源：OpenRouter 官方模型列表，2026-11 核验）；免费模型有速率限制，适合分流低优先级请求。**第三条，Google 科学家计划**：面向 1 万名科学家的申请制福利，获批者可在 Google Antigravity 中以最高用量档免费用 Argon 与 Carbon 6 个月，滚动录取、通道仍开放（来源：Google 官方博客，2026-11-10）。科研身份的读者值得一封申请邮件。

### 4. 学生包：被低估的老朋友

GitHub Student Developer Pack 长期有效，2026 年的清单值得重新逐项过一遍（来源：GitHub Education 官方页面）：Azure 25 个以上云服务免费外加 100 美金额度（18 岁以上、免信用卡）；GitHub Copilot 学生免费（无限补全加 AI Credits）；新增 Camber 学生计划，面向数据科学场景每月 40 compute 小时加 50GB 存储；另有 JetBrains 全家桶、Heroku 每月 13 美元额度乘 24 个月等。组合建议：Azure 额度跑课程作业，Copilot 提效写代码，Camber 做数据实验，一年下来的等效算力价值按官方标价折算在数千元量级——具体以各服务商学生条款为准，续期条件与身份核验要求逐年可能调整。

### 5. 组合决策表

把本文内容收进一张决策表：

| 你的处境 | 首选路径 | 备选路径 |
| --- | --- | --- |
| 课程作业、个人原型 | Google 免费层 + OpenRouter :free | 学生包 Azure 额度 |
| 论文实验、小规模训练 | Lambda A6000/A100 按需 | Vast.ai 市场价参照 |
| 微调上线、稳定服务 | Lambda H100 包月 | RunPod Reserved |
| 大规模预训练 | Lambda 1-Click Clusters | 多云分单比价 |
| 科研身份、长周期 | Google 科学家计划申请 | 机构采购折扣 |

三条纪律写在最后：其一，所有标价以官方页面实时数据为准，本文数据截至 2026-11-10 核验，Lambda 新价 11 月 16 日生效前下单按旧价；其二，免费层与优惠档位通常附带数据使用与速率条款，商用前逐条阅读；其三，真实成本按「单位任务」核算，同一任务在 A6000 跑 4 小时与在 H100 跑 1 小时，谁便宜要用自己的负载说话。《增广贤文》说「省钱便是赚钱」——省钱的正确姿势，是让每一度算力都花在验证过的负载上。
