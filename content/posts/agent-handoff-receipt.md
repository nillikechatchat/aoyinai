---
title: 给多智能体写一张交接单
date: '2026-12-17T08:00:00+08:00'
categories:
  - t-agent
tags:
  - T-agent
  - 多智能体
  - 交接
description: 交接单要写清哪一步还没做。用一笔社团报销演练回执丢失、重复投递和人工复核。
image: /images/sky-cover-3.webp
draft: false
translations:
  en-US:
    title: Write a handover form for multi-agents
    description: >-
      The handover form must clearly indicate which steps have not yet been
      completed. Use a single club reimbursement drill to cover receipt loss,
      duplicate submissions, and manual review.
    available: true
  ja-JP:
    title: マルチエージェント向けの引継ぎ書を作成する
    description: >-
      引継ぎ書には、未実施の手順を明確に記載すること。サークル経費精算の事例を1件用いて、領収書の紛失、重複提出、人手による確認の各ケースのシミュレーションを行う。
    available: true
  ko-KR:
    title: 다중 에이전트용 인수인계서 작성
    description: >-
      인수인계서에는 미완료 단계를 명확히 적어야 합니다. 한 건의 동아리 비용 정산 연습을 통해 접수 확인서 분실, 중복 제출, 인적
      검토를 다룹니다.
    available: true
  en-GB:
    title: Write a handover form for multi-agents
    description: >-
      The handover form must clearly indicate which steps have not yet been
      completed. Use a single club reimbursement drill to cover receipt loss,
      duplicate submissions, and manual review.
---

负责整理票据的智能体说「已处理」，负责复核的智能体却又建了一张报销草稿。翻开对话，两边都没说谎：前一个说的是识别完了，后一个以为还没人存过草稿。偏偏第一次保存时页面卡住，谁也没拿到回执。

试着关掉聊天记录。只给下一个智能体一张单子，它能判断该继续算、查旧稿，还是停下来找人吗？

## 从两张小票开始填

拿社团印刷费做个虚构例子。申请人填了 56 元，打印单写着 20 页、每页 1.50 元，装订单写着 2 本、每本 12 元。录入员只负责抄数，复核员负责重算和写复核意见。下面这张单可以直接用作演练输入，金额统一用分，行号指向同一批留存的原件。

~~~json
{
  "case_id": "PRINT-017",
  "revision": 1,
  "from": "录入员",
  "to": "复核员",
  "state": "待核算",
  "claimed_fen": 5600,
  "items": [
    {"source": "打印单第2行", "qty": 20, "unit_fen": 150},
    {"source": "装订单第1行", "qty": 2, "unit_fen": 1200}
  ],
  "next": "核算并保存一份复核草稿",
  "write_key": "PRINT-017:r1:review",
  "receipt": null,
  "on_mismatch": "交社团财务核对原件"
}
~~~

收单先核对编号、版次和两处来源。缺单价就退回补录，别把空格补成零。算式是 20 × 150 + 2 × 1200 = 5400 分。约定差额为申请额减去票面合计，因此这单多报了 200 分。复核意见写「申请高出两元，待查」，不要凭差额猜出一笔包装费。

草稿保存后，回执至少要带回写入标识、草稿编号、票面合计、差额和下一位负责人。比如这单的回执应能读成「PRINT-017:r1:review，草稿 D17，合计 5400 分，差额 +200 分，待社团财务核对」。把保存成功和报销获批分开记，复核员没有付款权。

## 回执为空时，先查哪一项

这里有个前提：保存端要保证同一个写入标识只能对应一份草稿，重复提交相同内容会拿回旧回执。只把这个标识写进提示词，挡不住两个复核员同时点保存。

1. **读原件超时**：间隔两秒重读一次，仍失败就标记「原件不可读」，交给录入员。金额不一致属于业务问题，重复读取不能替财务作决定。
2. **保存后没收到回执**：用原标识查草稿。查到且内容相同就补回执；确认不存在且保存端保证去重，才用原标识和原内容重试一次。
3. **查不到确切状态、内容冲突或重试又超时**：暂停自动写入，交给财务，附上标识、两行原件位置、最后一次操作和查询结果。不要换个编号再试。

## 验收时，故意丢掉第一次回执

将同一张单投两次，第一次保留草稿但不把回执交给复核员。第二次应取回同一个 D17，按标识统计只能有一份草稿，差额仍为正两元，状态仍待人工核对。

再让财务拿原件确认申请人确实填错，记录核对人和更正理由，把申请额改为 5400 分。发第二版，写入标识改成 PRINT-017:r2:review，重新核算应得零差额。最后补送迟到的第一版回执：它只能补齐旧版记录。若当前单又跳回「差两元」，就去查接收端有没有同时核对编号和版次。
