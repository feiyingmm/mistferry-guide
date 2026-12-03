# 全部功能索引与实际支持范围

这是按当前源码与界面整理的入口总表。**继承 FlClash**与**岚渡新增**分开说明；条件功能不写成已启用。

## 开始与普通代理能力

| 功能 | 当前入口与操作 | 教程 |
| --- | --- | --- |
| Windows本机代理、Android本地VPN | 导入、选中、启动、系统接管 | [安装](../start/install.md) |
| 免责声明一次同意 | 首次阅读后点同意继续 | [首次配置](../start/manual.md) |
| 链接、文件、二维码、批量链接、自定义 | 配置添加菜单 | [导入](../profiles/import.md) |
| 配置切换/更新/编辑/重命名/删除 | 配置卡与更多菜单 | [管理](../profiles/manage.md) |
| 代理节点、代理集、自定义组 | 自定义配置与资源 | [编辑](../profiles/custom.md) |
| 手选、测速、自动组 | 当前配置策略组 | [组与节点](../profiles/groups.md) |
| 规则、附加规则、规则集 | 配置/进阶配置 | [分流](../profiles/rules.md) |
| 拨号代理、链式连接 | 自定义配置 | [链式代理](../profiles/dialers.md) |
| 覆写、脚本、运行时预览 | 扩展/进阶配置 | [覆写](../profiles/overrides.md) |

## 岚渡新增共享工作流

| 功能 | 当前行为 | 教程 |
| --- | --- | --- |
| 原始多机场来源 | 追云/DaWang/Crosswall三槽；策略可编辑来源定义 | [来源](../shared/sources.md) |
| 独立刷新、独立错误与成功缓存 | 一家失败不覆盖另外两家成功内容 | [刷新](../shared/refresh.md) |
| 三机场/仅追云本机模式 | 不用手工改生成YAML | [切换](../shared/switch.md) |
| 节点过滤、重命名、来源命名空间 | 正则处理，校验空结果与名字冲突 | [筛选](../shared/filters.md) |
| 固定SOCKS5与每节点前置 | 一个固定出口，多个完整链路候选 | [固定出口](../shared/fixed.md) |
| 完整静态链路自动选择与全失败保护 | 失败拒绝新连接；恢复放行；IP漂移提示 | [健康保护](../shared/health.md) |
| 私库加密同步 | age密文、SHA冲突、发布/拉取/历史 | [从零GitHub](../start/github.md) |
| Party迁移、加密包、通用快照 | 结构受支持范围约束 | [迁移](../sync/migration.md) |

## 网络与观察

| 范围 | 功能 | 教程 |
| --- | --- | --- |
| 出站 | 规则、全局、直连 | [模式](../network/modes.md) |
| Windows接管 | 系统代理、PAC、排除域名、TUN、UWP | [系统代理](../network/system.md) |
| Android接管 | VPN、绕过选项、访问控制 | [手机设置](../settings/android.md) |
| 网络细节 | LAN、端口、认证、控制器、网卡、路由、TCP | [端口](../network/ports.md)、[高级](../network/options.md) |
| DNS | 覆写、上游、规则、Fake-IP、缓存、Hosts | [DNS](../network/dns.md) |
| 嗅探 | 协议、域名/IP范围、目标覆盖 | [嗅探](../network/sniffer.md) |
| 观察 | IP、流量、内存、策略组、请求、DNS、日志 | [仪表盘](../observe/dashboard.md) |
| 资源 | Geo、规则集、脚本、图标集更新 | [资源](../observe/resources.md) |

## 设置与维护

语言、主题色、字体、缩放、玻璃与动画见[外观](../settings/appearance.md)；自启动、静默、自动/按需运行、TLS、日志捕获见[常规](../settings/general.md)；桌面快捷键与托盘见[快捷键](../settings/hotkeys.md)；本地/WebDAV备份与恢复见[备份](../settings/backup.md)；关于、版本和安装更新见[更新](../settings/update.md)。

## 当前未完成或不承诺

任意共享代理组的完整可视化同步编辑、多固定SOCKS5出口池、所有节点全量长期健康保证、既有TCP无损迁移、任意PartyJS执行、iOS实机交付、GitHub无人值守定时双向合并、完整MITM界面、自己的自动Release发布体系。具体限制见[功能对比](./comparison.md)。
