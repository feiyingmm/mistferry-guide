# 安装 Windows 与 Android

::: info 先看对应版本
下方文件名是当前正式 0.9.6。配置工作区新版尚未发布，新增来源／组合／完整 GitHub 同步按相应页面的版本提示理解。安装正式旧包不会自动出现新版入口。
:::

## 普通使用最少准备什么

| 项目 | 是否必需 | 从哪里取得、为什么需要 |
| --- | --- | --- |
| 适合平台的岚渡安装包 | 必需 | [下载页](./download.md)；程序包含客户端和本地内核组件，Windows 保留整套随包文件 |
| 一条可用代理输入 | 必需 | 服务商订阅，或自己已有的手动代理服务器资料；两种路径任选，见[从零配置](./manual.md) |
| 本机网络 | 必需 | 本设备分别连接订阅站／代理服务器，手机和电脑各自运行 |
| 固定末端 SOCKS5 | 需要固定出口时才准备 | 服务商提供服务器、端口和认证；公网 IP 是否固定由该服务决定 |
| GitHub 账号、配置私库、PAT 和恢复身份 | 使用同步时才准备 | [第一台建库](../sync/create.md)或[新设备拉取](./github.md) |
| Flutter／Go／Rust／Android SDK 等工具 | 从源码开发构建时才需要 | 本机位置和构建方法见[开发环境](../reference/development.md)；普通安装包使用不要求先搭开发环境 |

先导入一条自己的有效输入并验证新请求，再按需要添加组合、固定出口和同步；不需要第一天把所有进阶选项填满。

### 账号与费用分别属于谁

岚渡源码采用 GPL-3.0 许可。代理节点和固定出口来自你选择的服务商，已有订阅／服务器可以复用；购买、续费、流量、连接数和固定 IP 条件按相应服务商约定。本客户端不会凭配置生成一台真实代理服务器。

GitHub 同步是可选路径。个人 GitHub Free 支持私有仓库，普通配置同步不需要为了“私库”先升级为 Pro；组织策略、账号权限和平台限制仍按实际账号执行。[GitHub 套餐官方说明，核对于 2026-12-03](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)。

公开指南用独立公开仓库托管，私人配置继续保存在自己的私库。GitHub Free 可在公开仓库使用 Pages，这与配置库的访问权限不是同一回事。[GitHub Pages 官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)。

维护主要是保管恢复私钥、按设备维护 PAT、检查来源更新和配置冲突，以及在升级前保留可恢复备份。服务价格未知时向实际提供方核对，本指南不编造套餐报价。

## 选择适合设备的包

| 平台 | 文件 | 使用方法 |
|---|---|---|
| Windows x64 | `MistFerry-0.9.6-windows-amd64-setup.exe` | 安装器安装，当前本机默认 D:/dev/MistFerry |
| Windows x64 便携 | `MistFerry-0.9.6-windows-amd64-portable.zip` | 完整解压，运行 MistFerry.exe |
| Android ARM64 | `MistFerry-0.9.6-android-arm64.apk` | 在手机文件管理器打开安装 |

先打开[下载安装页](./download.md)取得正式文件。本机产物同时保留在 `D:/dev/releases/MistFerry`。软件Releases为私有，需登录有仓库读取权限的GitHub账号。

## Windows 安装

1. 运行安装器，核对安装路径和磁盘。
2. 完成后打开岚渡，阅读免责声明，点一次同意。
3. 首页没有配置时点添加配置。第一次只需[手动订阅](manual.md)或[GitHub 配对](github.md)其中一条路径。
4. 便携版保留 EXE 旁边的 DLL、内核和 data 目录，整个目录一起移动。
5. 使用系统代理前，核对其他代理客户端的监听端口，见[系统代理](../network/system.md)。

Windows 当前安装器没有商业代码签名。按照你取得的可信交付文件和校验值判断来源，系统安全提示由本人处理。

## Android 安装

1. 复制 ARM64 APK 到手机，用文件管理器打开。
2. 系统询问时给这个安装来源所需权限，再完成安装。
3. 打开岚渡，点同意；导入并应用后再点启动。
4. 第一次连接时系统弹 VPN 请求，在手机确认。
5. 可以只用 Wi-Fi，日常使用无需 SIM 卡。

应用 ID 为 `net.mistferry.client`。升级覆盖要求签名一致，签名不匹配需使用同签名安装包，或在保全必要资料后卸载重装。

## 安装完成的标准

看到界面只代表软件已安装。之后还要完成“配置已应用 → 本机代理或 VPN 启动 → 新请求走预期链路”。[第一次手动配置](manual.md)给出完整步骤。

<ShotPair topic="about" caption="Windows与Android对应入口；详细步骤见上文，界面按设备宽度调整。" />
