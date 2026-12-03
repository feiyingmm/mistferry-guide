# 安装 Windows 与 Android

## 选择适合设备的包

| 平台 | 文件 | 使用方法 |
|---|---|---|
| Windows x64 | `MistFerry-0.9.5-windows-amd64-setup.exe` | 安装器安装，当前本机默认 D:/dev/MistFerry |
| Windows x64 便携 | `MistFerry-0.9.5-windows-amd64-portable.zip` | 完整解压，运行 MistFerry.exe |
| Android ARM64 | `MistFerry-0.9.5-android-arm64.apk` | 在手机文件管理器打开安装 |

本机交付包位于 `D:/dev/releases/MistFerry`。软件仓库保存源码，仓库存在并不代表已有 GitHub Release 安装包。当前源码后续编译结果与已交付包见[版本与更新](../settings/update.md)。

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
