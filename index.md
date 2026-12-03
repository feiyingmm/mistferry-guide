---
outline: false
---

# 岚渡使用指南

Windows 与 Android 各自运行本地代理，用同一套可查看、可编辑、可迁移的配置。

::: info 本站正在更新配置工作区新版
新版按来源、组合、节点、代理组、规则、资源、覆写和脚本分别组织，再通过 GitHub 同步整套配置。目前尚未发布；正式下载仍为 0.9.6。新版页面有明确版本提示，旧版截图仅用于解释历史界面。
:::

[下载 Windows／Android 正式安装包](./start/download.md) · 软件私库下载需登录有权限的 GitHub 账号。

<StartRoutes />

## 先选最贴近你的起点

| 你手头有什么 | 先完成什么 |
| --- | --- |
| 一家机场的 Clash／Mihomo 链接 | [导入、选中、启动](start/manual.md)，先验证一次真实请求 |
| 两家、三家或更多原始订阅 | [分别保存来源](shared/sources.md)，再[建立组合并导入配置](shared/overview.md) |
| 多个 SOCKS5 或其他手动节点 | [录入节点库](profiles/custom.md)，按需要建立命名手动来源和组合 |
| 希望工作网站走固定末端 | [给对应 SOCKS5 配置前置范围](shared/fixed.md)，再看[完整链切换与保护](shared/health.md) |
| 第一台设备已经配置好，尚无配置仓库 | [申请令牌](sync/credentials.md)，再[首次推送整套配置](sync/create.md) |
| 新电脑或手机，需要直接使用同一套配置 | [从 GitHub 拉取、预览并接受](start/github.md)，到各自页面核对 |
| 以前的 Party 或岚渡 0.9.6 配置 | [迁移与原件检查](sync/migration.md)，确认哪些已转换、哪些仍需处理 |
| 不理解按钮、单位或专业词 | [名词](reference/glossary.md)、[字段](reference/fields.md)、[旧截图解释](start/screens.md) |

## 三件事分清以后，就不会找错入口

**编辑配置**：来源、节点、组、规则、覆写和脚本到各自页面改。组合只维护所选成员和处理顺序，节点密码仍在节点库编辑。

**运行代理**：选中一份配置，启动本机内核，并完成 Windows 系统代理／TUN 或 Android VPN 接管。用新请求检查实际命中规则和连接链。

**跨设备同步**：本机保存不等于已经上传。主动推送整套配置，另一台再拉取、预览、接受；端口、系统权限和设备网络仍分别管理。

<div class="flow-strip"><span>原始订阅 + 手动节点</span><span>→ 组合／组／规则／覆写<br>保留来源关系</span><span>→ 本机代理<br>Windows 或 Android 独立运行</span></div>

## 教程怎样使用

每页说明用途、准备资料、实际入口、步骤、应看到的结果和失败后的检查方法。正文中的 example.com、占位符和样例节点不是可用订阅或免费代理，请换成自己的真实资料。

同一操作的双端截图会并排展示；手机窄屏上下排列，点击图片可以放大。新版操作截图将在实际双端验证后更新，历史截图会保留其真实版本说明，不用演示图代替运行证据。

[所有功能](reference/features.md) · [相对 FlClash 新增了什么](reference/changes.md) · [常见故障](reference/troubleshooting.md) · [截图总览](reference/screenshots.md)
