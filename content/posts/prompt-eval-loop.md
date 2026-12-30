---
title: 提示词也要有回归：用 50 条样本管住「感觉更好了」
date: 2026-10-09T02:00:00.000Z
draft: false
description: 改一句提示词，线上就换一张脸。本文给出一套最小评测回路：样本、断言、对比、冻结，让提示词改动像代码一样可回滚。
categories:
  - tutorials
tags:
  - 提示词
  - 评测
  - 回归
image: covers/llm-basics.svg
cover:
  image: covers/llm-basics.svg
  alt: 格物致知，学而时习
  hidden: false
translations:
  en-US:
    title: 'Prompts Need Regression Too: Use 50 Samples to Rein In ''Feels Better'''
    description: >-
      Tweak a single prompt line and the live output changes entirely. This
      article presents a minimal evaluation loop: samples, assertions,
      comparison, and freezing, making prompt changes as rollbackable as code.
  ja-JP:
    title: プロンプトにも回帰が必要だ：50件のサンプルで「感じが良くなった」を押さえる
    description: >-
      プロンプトを1行変更するだけで、本番環境の出力がガラリと変わる。本記事では、サンプル・アサーション・比較・凍結からなる最小限の評価ループを紹介し、プロンプトの変更をコードと同じようにロールバック可能にする。
  ko-KR:
    title: '프롬프트에도 회귀가 필요하다: 50개 샘플로 ''더 좋아진 것 같다''는 느낌을 통제하다'
    description: >-
      프롬프트를 한 줄만 수정해도 실제 서비스의 출력이 완전히 바뀐다. 본 글에서는 샘플, 어설션, 비교, 동결로 구성된 최소 평가 루프를
      소개해 프롬프트 수정을 코드처럼 롤백할 수 있도록 안내한다.
  en-GB:
    title: 'Prompts Need Regression Too: Use 50 Samples to Rein In ''Feels Better'''
    description: >-
      Tweak a single prompt line and the live output changes entirely. This
      article presents a minimal evaluation loop: samples, assertions,
      comparison, and freezing, making prompt changes as rollbackable as code.
---

## 一、体感是骗子

提示词改动最危险的地方，是它看起来「立刻更好」。你拿三五个例子一试，流畅了、礼貌了、格式对了，就推上线。两天后客服群里出现一批新的答非所问——那些例子你没测到。

《大学》讲「物有本末，事有终始」。提示词的「本」是样本集，不是灵感。没有冻结的输入，任何「提升」都无法复现。

![一卷在手，思潮如萤](/images/illu-tutorials.png)

## 二、最小评测集长什么样

50 条就够起步。来源必须是线上真实提问，人工标三类标签：必过、可接受、禁止。每条附一个简短断言，例如：

1. 必须包含出处编号；
2. 不得编造不存在的套餐名；
3. JSON 字段 `intent` 只能是 `query|refund|other`。

我们在一个客服助手上做过对照：只用 12 条「好看的例子」改提示词，上线后投诉率升了 8%；换成 50 条含 15 条刁钻样本的回归集，同样的改动被拦住了 3 处回退。

样本要分层：正常 60%、边界 25%、对抗 15%。对抗包括：让模型忽略规则、把价格说成「随便」、把内部工具名套出来。

## 三、怎么跑、怎么判

每次改 system prompt，对这 50 条原样重跑。温度固定为 0，种子固定。输出用规则打分，能自动判的不要人看：

- 正则/JSON schema 过不过；
- 关键词黑名单（竞品、内部代号）；
- 长度上下限。

主观质量用「并排对比」：旧输出 vs 新输出，标注更好/更差/持平。只有「更好」净胜且必过项零回退，才合并。

提示词文件进 git。每次合并写明：样本版本、通过率、回退条数。回滚就是 checkout，别在对话框里回忆「上周那版好像更好」。

## 四、常见自欺

把评测集写成提示词的一部分，模型会背答案，分数虚高。评测输入必须与线上一致，且对模型保密。

另一件：用更强的模型当裁判，却不校准。裁判模型偏好更长、更客气的回答，会把「短而准」判输。规则能覆盖的，先用规则。

## 五、结语

提示词是产品逻辑，只是碰巧写在自然语言里。按代码的纪律对待它：有测试、有对比、有冻结、有回滚。

> 工欲善其事，必先利其器。提示词的器，是那 50 条不肯说谎的样本。

---

*样本不够时，先去线上翻失败日志，那里比头脑风暴值钱。*
