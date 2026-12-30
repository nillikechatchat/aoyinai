---
title: 家里不装摄像头也能做看护：CUHK-X 给的非 RGB 思路
date: 2026-09-04T06:00:00.000Z
draft: false
description: CUHK-X 要求模型全程不用 RGB，改用深度、IMU、毫米波和骨架。这为居家看护和养老场景提供了可参赛、可验证的技术路径。
categories:
  - inspiration
tags:
  - 灵感
  - 隐私
  - 养老
  - 毫米波
  - 行为识别
image: covers/ai-competition.svg
translations:
  en-US:
    title: 'Home Care Without Installing Cameras: CUHK-X''s Non-RGB Approach'
    description: >-
      CUHK-X requires the model to avoid using RGB data throughout the process,
      instead leveraging depth, IMU, millimeter-wave, and skeleton data. This
      provides a competition-eligible, verifiable technical path for home care
      and elderly care scenarios.
  ja-JP:
    title: カメラ設置なしで介護が可能に：CUHK-Xの非RGBアプローチ
    description: >-
      CUHK-Xはモデルが全過程でRGBを使用せず、深度、IMU、ミリ波、骨格データを使用することを要求しています。在宅介護や高齢者介護の現場において、コンテスト参加や検証が可能な技術的パスを提供します。
  ko-KR:
    title: '카메라 설치 없이도 요양 가능: CUHK-X의 비 RGB 접근법'
    description: >-
      CUHK-X는 모델이 전 과정에서 RGB를 사용하지 않고, 깊이, IMU, 밀리미터파, 스켈레톤 데이터를 사용하도록 요구합니다. 재택
      요양 및 노인 요양 현장에서 대회 참가와 검증이 가능한 기술적 경로를 제공합니다.
  en-GB:
    title: 'Home Care Without Installing Cameras: CUHK-X''s Non-RGB Approach'
    description: >-
      CUHK-X requires the model to avoid using RGB data throughout the process,
      instead leveraging depth, IMU, millimeter-wave, and skeleton data. This
      provides a competition-eligible, verifiable technical path for home care
      and elderly care scenarios.
---

## 产品约束先于模型

居家看护最难过的关不是精度，是「能不能装摄像头」。很多家庭接受监测的前提是画面不离开房间。CUHK-X 把这条约束写成赛题：训练、验证、推理都不用 RGB，改用深度、IMU、毫米波和骨架，识别 40 类日常动作，并按跨被试划分评估。

> 来源：[CUHK-X Challenge](https://openaiotlab.github.io/CUHK-X-Challenge/)，提交截止 2026-09-15。

## 启发到课程和社区项目

不必直接参赛，也可以借用同一约束：选一个真实使用者（独居长辈、宿舍管理员），规定「无可见光画面」，用雷达或深度相机做跌倒、起夜、长时间不动三类告警。成功标准写成救援时间或误报率，而不是「模型分数」。

隐私友好不是口号，是模态选择。赛题已经提供数据集和评测协议，开学项目可以在这条路上做小规模复现。
