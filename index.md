---
outline: false
---

# 岚渡使用指南

按真实界面学习每个功能，完成 Windows 和 Android 的本地代理配置。

[下载 Windows / Android 0.9.6 安装包](./start/download.md) · 软件私库下载需登录有权限的 GitHub 账号。

<StartRoutes />

<AppShot src="/shots/shared-top.png" caption="共享代理配置是岚渡新增的配置入口。先学会添加来源、应用，再学习固定出口与 GitHub。" />

## 这套软件怎样工作

电脑和手机各自运行一套 Mihomo 内核。订阅服务提供节点，规则决定请求去哪，GitHub 可以保存两端共用的来源与策略。手机配好后，电脑关机仍能独立使用。

| 你手头的资料 | 从这里开始 |
|---|---|
| 只有一家机场给的订阅链接 | [第一次手填订阅](start/manual.md) |
| 有追云、DaWang、Crosswall 的原始链接 | [录入与合并三家来源](shared/sources.md) |
| 已有保存正式配置的私库 | [给空白设备配对](start/github.md) |
| 还没有 GitHub 配置仓库 | [第一台设备建库与发布](sync/create.md) |
| 想一直使用固定公网出口 | [填写固定 SOCKS5](shared/fixed.md)，再看[完整链自动切换](shared/health.md) |
| 不理解仪表盘或图标 | [看懂四张截图](start/screens.md) |

## 每个操作都会说明什么

页面会给出用途、入口、准备资料、操作步骤、预期变化和失败后的检查方法。截图可以点击放大。先完成最短可用流程，再按需要使用进阶功能。

## 对应哪个版本

当前下载版为岚渡0.9.6；Windows与Android操作截图来自0.9.5，相关功能流程延续使用，功能核对至源码提交 1e086ff，截图中 PRE 属于预发布构建的界面标识。功能开放情况以[全部功能索引](reference/features.md)和[当前限制](reference/changes.md)为准。

[查看所有功能](reference/features.md) · [遇到问题](reference/troubleshooting.md) · [安装与升级](start/install.md)

## 同一操作，双端对照

[查看完整截图总览](./reference/screenshots.md)：Windows与Android并排，涵盖24类界面与操作，手机窄屏自动上下排列。图片可点击放大。
