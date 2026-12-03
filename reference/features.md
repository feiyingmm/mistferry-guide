# 全部功能、入口与支持边界

::: info 先核对版本
本页面向尚未发布的配置工作区新版；0.9.6 仍是当前正式下载版。来源／组合、覆写、多固定出口已经完成模块实现与独立审查；完整同步、迁移和双端集成以本轮最终验收为准。此页会随最终交付回填，不能把设计范围当成旧包已具备的功能。
:::

## 从空白到可用

| 你要做什么 | 去哪里 | 看哪份教程 |
| --- | --- | --- |
| 安装 Windows 和 Android | 下载安装包，各设备本机运行 | [下载](../start/download.md)、[安装](../start/install.md) |
| 第一次进入应用 | 阅读免责声明，点一次同意 | [从零配置](../start/manual.md) |
| 只有一个原始订阅 | 添加链接，下载，选中并启动 | [导入方式](../profiles/import.md) |
| 有多家机场 | 每家建一条来源，再建立组合 | [单条来源](../shared/sources.md)、[组合](../shared/overview.md) |
| 自己录多个 SOCKS5 | 手动节点库添加，也可批量导入 URI／YAML | [手动节点](../profiles/custom.md) |
| 想复用一组手动节点 | 建命名手动来源，组合引用它 | [手动来源](../shared/sources.md#手动来源怎样建) |
| 导入以前配置 | 按来源和格式迁移，检查原件与不支持项 | [迁移](../sync/migration.md) |
| 换电脑或手机 | 绑定同一仓库／分支和恢复密钥，预览并接受整套配置 | [GitHub 从零](../start/github.md) |

## 来源和组合

| 功能 | 支持方式与边界 | 教程 |
| --- | --- | --- |
| 任意数量 URL 来源 | 不固定三家；可单独下载与配置更新周期 | [来源](../shared/sources.md) |
| 本地文件来源 | 导入本机副本，可编辑与配置处理顺序 | [导入](../profiles/import.md) |
| 加密来源 | 单条订阅使用自己的解密密钥，与工作区私钥区分 | [字段速查](./fields.md) |
| 自定义请求头／下载路径／超时 | 每条 URL 来源独立保存 | [来源字段](../shared/sources.md#表单每一项的含义) |
| 单家刷新／全部刷新 | 并发同源请求去重；一家失败不覆盖其他家成功输入 | [刷新](../shared/refresh.md) |
| 同身份成功缓存 | 失败可沿用旧输入；换 URL／认证／解密密钥不能冒充新账号成功 | [刷新边界](../shared/refresh.md) |
| 多份组合 | 保存有序成员，预览并导入原生卡片；来回切换无需改生成文本 | [切换](../shared/switch.md) |
| 来源与组合处理器 | 过滤、改名、排序、去重、设置字段、引用脚本，顺序可见 | [处理器](../shared/filters.md) |
| 组合重复导入 | 更新已关联卡片；后续原生编辑保留 | [组合全过程](../shared/overview.md) |
| 删除引用保护 | 显示依赖；仍被引用的来源／节点应先解除对应关系 | [配置管理](../profiles/manage.md) |

## 原生配置编辑

| 功能 | 在哪里看或改 | 教程 |
| --- | --- | --- |
| 节点正文、认证与协议项 | 手动节点库和节点编辑器 | [节点](../profiles/custom.md) |
| 手选、自动择优、回退、负载均衡组 | 所属自定义配置的代理组 | [组](../profiles/groups.md) |
| 自定义分流、排序、启停和快速文本 | 所属配置规则及相关全局配置入口 | [规则](../profiles/rules.md) |
| 规则集、代理集、图标集、过滤预设 | 原生资源及关联编辑页 | [资源](../profiles/providers.md) |
| 普通链式拨号 | 节点的拨号代理及所属配置关系 | [手工拨号](../profiles/dialers.md) |
| 全局与局部 YAML／JS 覆写 | 覆写项及作用范围／顺序 | [覆写](../profiles/overrides.md) |
| JavaScript 正文与引用 | 原生脚本库；内置 QuickJS，无外部 Node.js 环境 | [脚本](../profiles/scripts.md) |
| 原始与最终配置 | 区分下载原文、持久化修改和编译结果 | [配置管理](../profiles/manage.md) |

原生可视化表单不可能把 Mihomo 每个未知扩展字段都变成独立按钮。已保留的原始字段、导入收据和可编辑正文需区分；不支持的转换必须说明，不能以静默丢字段表示迁移成功。

## 多个固定出口与故障切换

| 功能 | 行为 | 教程 |
| --- | --- | --- |
| 多个 SOCKS5 末端 | 每个节点可在所属配置中独立启用绑定 | [固定出口](../shared/fixed.md) |
| 指定前置来源／组 | 按实际有效候选展开，校验缺失引用和循环 | [填写范围](../shared/fixed.md) |
| 完整链自动选择 | 测“前置 → 同一末端 → 测试地址”，不能只看前置延迟 | [自动选择](../shared/health.md) |
| 首次未测／空候选／全失败 | 相应逻辑出口拒绝新连接；恢复后开放 | [状态说明](../shared/health.md#每种状态意味着什么) |
| 出口间隔离 | A 失败不自动换 B 或直连；B 按自身状态运行 | [隔离验证](../shared/health.md) |
| 预期 IP 核验 | 漂移只提示，继续接受新连接 | [核验](../shared/fixed.md) |
| 新旧连接区别 | 切换针对新连接；已有 TCP 需要业务重连 | [健康边界](../shared/health.md) |

## GitHub 完整工作区

| 功能 | 使用边界 | 教程 |
| --- | --- | --- |
| 私库绑定 | 每台设备各自保存令牌，绑定相同仓库和分支 | [令牌](../sync/credentials.md) |
| 全套对象与资源 | 包含引用关系与必要文件，恢复后在原页面编辑 | [首次推送](../sync/create.md) |
| 敏感正文 age 加密 | 令牌和工作区私钥本机留存；订阅、节点认证等业务凭据加密同步 | [隐私](../settings/privacy.md) |
| 三文件原子提交 | 同一提交关联 workspace.yaml、private.age、recovery.age | [日常同步](../sync/daily.md) |
| 预览、三方比较与冲突 | 不同对象可合并，同对象变化明确处理，不强推覆盖 | [冲突](../sync/recovery.md) |
| 历史恢复提案 | 应用后形成新变更，再以当前远端为父推送新提交 | [恢复](../sync/recovery.md) |
| 旧版只读迁移 | profile.yaml 作为旧版输入，不双写新旧协议 | [迁移](../sync/migration.md) |

## 网络、观察与维护

| 范围 | 包含的功能 | 教程 |
| --- | --- | --- |
| 出站 | 规则、全局、直连 | [模式](../network/modes.md) |
| Windows | 系统代理、PAC、排除、TUN、相关桌面设置 | [系统代理](../network/system.md)、[TUN](../network/tun.md) |
| Android | VPN、应用访问控制、通知和后台设置 | [手机](../settings/android.md) |
| 网络细节 | LAN、监听端口、控制器、认证、网卡、路由、TCP 等 | [端口](../network/ports.md)、[连接](../network/options.md) |
| DNS 与嗅探 | 上游、Fake-IP、缓存、Hosts、协议嗅探等 | [DNS](../network/dns.md)、[嗅探](../network/sniffer.md) |
| 请求观察 | 连接链、最近请求、DNS 查询、规则、日志 | [请求](../observe/requests.md)、[日志](../observe/logs.md) |
| 运行状态 | IP、速度、累计流量、内存、服务探测 | [仪表盘](../observe/dashboard.md) |
| 资源维护 | Geo、规则集、图标和其他受管资源 | [资源维护](../observe/resources.md) |
| 外观与交互 | 语言、主题、字体、布局、动画、托盘和快捷键 | [外观](../settings/appearance.md)、[快捷键](../settings/hotkeys.md) |
| 备份与版本 | 本地／WebDAV 备份、版本与更新、隐私清理 | [备份](../settings/backup.md)、[更新](../settings/update.md)、[清理](../settings/privacy.md) |

## 当前不应期待什么

固定公网 IP 由服务商提供；软件不能生成一条真实可用的机场订阅或固定出口。测速、节点数量和 GitHub 下载成功都不能代替实际业务请求验证。

当前不承诺既有连接无损迁移、固定链 UDP／QUIC 切换、任意 Node.js／网络 I/O 脚本、与 Party 每个插件及 Smart 内核完全等价、无人值守自动解决 Git 冲突、没有实机验收的平台已可交付。条件启用的 HTTPS 解密能力见[专页](../settings/conditional.md)，不按普通已启用功能宣传。
