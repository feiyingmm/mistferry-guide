# Windows 与 Android 操作截图总览

同一操作左右对照，窄屏自动上下排列，点击图片可放大。新版图片来自 Windows 隔离验证包与小米 10 真机在 0.10.0-dev.1 开发周期内截取，使用合成订阅。截图用于定位操作，部分拍摄于较早开发提交；最终提交、测试结果和网络转发范围另见验收记录。

## 新版：冲突与历史提案

<ShotPair topic="ws-conflict" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1+2026122403" caption="同一对象发生两端冲突：对照正文，点击本地或远程标题后出现勾。图中规则均为合成测试域名。" />

<ShotPair topic="ws-history-form" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1+2026122403" caption="两端都在正常表单填写同一个确定历史提交 SHA；此时仅准备预览，不替换本机。" />

<ShotPair topic="ws-history-preview" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1+2026122403" caption="历史提案同时显示历史来源和当前远程 HEAD，并列出实际将改变的本机对象。" />

## 新版：从零添加与单条来源

<ShotPair topic="ws-empty" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="空白配置页面与添加配置按钮。" />

<ShotPair topic="ws-import-menu" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 菜单整理前" caption="菜单整理前的开发截图：组合订阅、单条来源和原有导入方式继续保留；图中手动节点快捷管理项已移除，录入节点请到工具 → 进阶配置 → 自定义资源 → 代理。" />

<ShotPair topic="ws-source-form" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="逐家填写独立订阅来源。" />

<ShotPair topic="ws-source-list" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="查看成功保存的来源与节点数量。" />

## 新版：手动节点、同步与迁移

<ShotPair topic="ws-tools" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 菜单整理前" caption="菜单整理前的开发截图：图中设置区的手动节点、资源、覆写项、脚本重复入口已移除；当前路径见本页说明或手动配置教程。" />

<ShotPair topic="ws-socks-form" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="选择 socks5 后填写名称、服务器、端口与服务商要求的认证。" />

<ShotPair topic="ws-github-home" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="独立的 GitHub 同步入口；未绑定时也能管理本机恢复身份。" />

<ShotPair topic="ws-github-bind" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="绑定表单的四个字段；空白示例图不包含令牌或密钥。" />

<ShotPair topic="ws-recovery-form" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="离线换机时导入原设备的恢复密钥；此操作不要求 GitHub 令牌。" />

<ShotPair topic="ws-migration" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="备份与恢复页面：上方是普通备份，下方工作区迁移是加密整套迁移。" />

## 新版：完整工作区编辑与同步

<ShotPair topic="ws-sources-multiple" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="四个独立来源各自保留数量和最近成功时间；数量不等于在线节点数。" />

<ShotPair topic="ws-source-refresh-menu" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="来源更多菜单中的更新只请求这一家，编辑则修改该来源的设置。" />

<ShotPair topic="ws-combinations" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="组合订阅列表中维护多个组合；每一行都可继续编辑或导入。" />

<ShotPair topic="ws-imported-cards" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="组合导入后是普通自定义配置卡，勾号表示本机当前选择。" />

<ShotPair topic="ws-card-menu" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="Windows 右键、Android 长按卡片打开编辑和运行时配置等操作。" />

<ShotPair topic="ws-custom" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="一张普通配置的编辑入口：规则、外部资源、DNS、更多及策略组。" />

<ShotPair topic="ws-group-form" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="直接编辑 Route A 代理组，成员引用公共手动节点 Demo A。" />

<ShotPair topic="ws-rules" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="规则按顺序匹配，可明确看见域名、目标组和最后的 REJECT。" />

<ShotPair topic="ws-rule-form" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="编辑单条规则的匹配类型、内容和分流目标；保存后回列表核对。" />

<ShotPair topic="ws-manual-list" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="五个手工 SOCKS5 共存在节点库；齿轮进入各自的固定出口设置。" />

<ShotPair topic="ws-fixed-form" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="每个 SOCKS5 独立绑定前置来源和探测参数，未启用的节点仍可普通使用。" />

<ShotPair topic="ws-fixed-health" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="完整链健康状态显示可用数、当前前置和候选延迟；这是合成测试线路。" />

<ShotPair topic="ws-references" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="配置内只显示实际引用的资源：这里有组合代理集和 Demo Rules。" />

<ShotPair topic="ws-provider-options" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="点代理集右侧铅笔，编辑当前卡的筛选及覆盖设置。" />

<ShotPair topic="ws-github-preview" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="同步前预览本机和远端变更，逐项核对后再应用或推送。" />

<ShotPair topic="ws-github-push-confirm" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="推送前再次确认目标仓库、分支和预览提交；示例使用临时私有测试分支。" />

<ShotPair topic="ws-github-published" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="推送成功显示实际提交短号；另一台设备仍需预览并应用。" />

## 新版：组合、覆写、脚本和迁移原文

<ShotPair topic="ws-combination-form" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="组合编辑器明确显示勾选的四家来源、五个节点和合并顺序。" />

<ShotPair topic="ws-switch-alternate" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="在已导入页面点击另一张配置卡，勾号跟随选择；可直接再点回原卡。" />

<ShotPair topic="ws-overrides" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="上方显示当前配置的实际执行顺序，下方保留所有覆写条目。" />

<ShotPair topic="ws-override-form" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="YAML 覆写可编辑名称、地址、正文、启用和全局范围。" />

<ShotPair topic="ws-yaml-body" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="覆写正文在正常编辑器回看；示例用扩展键演示保留与执行顺序。" />

<ShotPair topic="ws-js-override" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="JS 覆写引用已有原生脚本，启用与绑定范围单独管理。" />

<ShotPair topic="ws-js-body" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="在脚本编辑器查看 main 函数；此合成示例把 js 追加到演示顺序。" />

<ShotPair topic="ws-originals" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="查看导入原件保留原材料，不能把这里的只读原文当作日常编辑对象。" />

<ShotPair topic="ws-original-view" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="两端均能查看同步带来的大型 YAML 原件；示例含九 MiB 注释。" />

<ShotPair topic="ws-github-local-edit" androidDevice="小米 10 真机，Android 13" buildLabel="0.10.0-dev.1 开发验证版" caption="手机在原生规则页改为 m.test，推送后电脑接受，也在原生规则页显示 m.test。" />

## 0.9.5／0.9.6 历史图册

以下保留旧版真实界面及旧共享页，仅供识别版本和迁移。旧图 Windows 为独立 SAFE_MODE 演示，Android 为 API35 模拟器；迁移 Windows 页含用户原图。当前操作请按对应新版教程，旧图不代表网络已经连通。

### 仪表盘

<ShotPair topic="dashboard" caption="仪表盘" />

### 添加配置的五个入口

<ShotPair topic="import-menu" caption="添加配置的五个入口" />

### 填写三家原始订阅

<ShotPair topic="source-form" caption="填写三家原始订阅" />

### 填写固定SOCKS5

<ShotPair topic="fixed-form" caption="填写固定SOCKS5" />

### 编辑分流和探测

<ShotPair topic="policy" caption="编辑分流和探测" />

### 绑定GitHub私库

<ShotPair topic="github-bind" caption="绑定GitHub私库" />

### 应用本机与选择池

<ShotPair topic="shared" caption="应用本机与选择池" />

### 迁移与导出

<ShotPair topic="migration" caption="迁移与导出" />

### 普通自定义配置

<ShotPair topic="custom" caption="普通自定义配置" />

### 添加策略组

<ShotPair topic="group-form" caption="添加策略组" />

### 拨号、NTP、嗅探

<ShotPair topic="custom-more" caption="拨号、NTP、嗅探" />

### 域名嗅探

<ShotPair topic="sniffer" caption="域名嗅探" />

### 网络接管

<ShotPair topic="network" caption="网络接管" />

### DNS可覆写字段

<ShotPair topic="dns" caption="DNS可覆写字段" />

### 常规设置

<ShotPair topic="general" caption="常规设置" />

### 主题和外观

<ShotPair topic="theme" caption="主题和外观" />

### 备份与恢复

<ShotPair topic="backup" caption="备份与恢复" />

### 查看请求

<ShotPair topic="requests" caption="查看请求" />

### 资源更新

<ShotPair topic="resources" caption="资源更新" />

### 配置列表

<ShotPair topic="profiles" caption="配置列表" />

### 工具导航

<ShotPair topic="tools" caption="工具导航" />

### 桌面快捷键

<ShotPair topic="hotkeys" caption="桌面快捷键" />

### Android应用分流

<ShotPair topic="access-control" caption="Android应用分流" />

### 版本与关于

<ShotPair topic="about" caption="版本与关于" />
