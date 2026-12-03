# 岚渡本机开发环境与真机调试

> 项目：岚渡（MistFerry）｜类型：本机构建与测试说明｜初始盘点：2026-12-03；补充盘点：2026-12-04，北京时间｜作者：马红更（Codex 协助整理）
>
> 软件清单、大小和手机连接为本轮只读实测。文中的安装、编译和清理命令用于后续操作，执行前按所处阶段选择。普通用户使用安装包即可，配置入口见从零配置指南。

## 最新盘点（2026-12-04 04:38）

本轮复用已安装的 D 盘 Flutter、Android SDK、Go、Rust、便携 MSVC 和 Windows SDK，没有新增 C 盘软件。以下是本轮构建期间的只读盘点，按普通文件长度累加，不跟随目录链接；缓存和临时产物会随后续构建变化，既有 12 月 3 日数字保留在下文作历史基线。

| 路径 | 文件逻辑体积 | 说明 |
| --- | ---: | --- |
| D:/dev/mihomo-client-toolchain | 45.155 GiB | 工具、缓存及阶段验证材料总量，下面各子项已计入，勿重复相加 |
| D:/dev/MistFerry | 162.4 MiB；62 文件 | 程序／交付材料或构建输出，依原路径职责区分 |
| D:/dev/releases/MistFerry | 331.3 MiB；7 文件 | 程序／交付材料或构建输出，依原路径职责区分 |
| D:/workspance/app/mistferry/build | 2270.2 MiB；13883 文件 | 程序／交付材料或构建输出，依原路径职责区分 |
| D:/workspance/app/mistferry/.dart_tool | 1630.7 MiB；2359 文件 | 程序／交付材料或构建输出，依原路径职责区分 |

| 主要工具链子目录 | 文件逻辑体积 |
| --- | ---: |
| temp | 8.787 GiB |
| android-sdk | 7.472 GiB |
| gocache | 6.749 GiB |
| android-user | 4.962 GiB |
| gradle | 4.139 GiB |
| rustup | 3.572 GiB |
| flutter | 1.793 GiB |
| user | 1.107 GiB |
| pub | 0.734 GiB |
| previous-session | 0.725 GiB |

盘点未遇到不可读或扫描中消失的文件。上表只说明测量时点，不代表这些目录可以一起删除。验证快照、旧包、用户缓存分别核对归属；临时任务材料由本轮收尾按精确清单处理。正式 Windows 配置和 Party 系统代理不纳入缓存清理。

Windows 构建使用完整 Flutter AOT 与 Go／Rust 原生组件，普通用户无需安装这些 SDK。Android 使用 ARM64 发行 APK；普通 USB 调试可安装和读日志。本轮小米 10／Android 13 使用 UHID 物理输入完成表单操作，无需 SIM、Root 或开启 MIUI 的“USB 调试（安全设置）”。测试辅助文件、端口反向映射和测试凭据在验收结束后按清单清理；是否已执行以交付记录为准。

## 一、原环境基线与目录说明（2026-12-03）

岚渡源码在 `D:/workspance/app/mistferry`。本项目开发工具、依赖和构建缓存统一放在 `D:/dev/mihomo-client-toolchain`，安装好的软件、交付包和当前用户数据都放在 `D:/dev` 下的对应目录。

| 目录 | 具体内容 | 实测文件体积 |
|---|---|---:|
| `D:/dev/mihomo-client-toolchain` | 本项目工具链、缓存、模拟器、构建辅助脚本、日志及临时验证材料 | **35.413 GiB** |
| `D:/dev/MistFerry` | 正式安装的 Windows 岚渡，共 60 个文件 | **158.2 MiB** |
| `D:/dev/releases/MistFerry` | 已交付安装器、便携包、Android APK，共 3 个文件 | **165.7 MiB** |
| `D:/dev/MistFerryData-<Windows SID>/data` | 当前 Windows 用户的岚渡配置、数据库、安全存储、规则与缓存 | **43.5 MiB** |
| `D:/workspance/app/mistferry/build` | 源码目录内 Windows / Android 构建中间文件及成品 | **1.947 GiB** |
| `D:/workspance/app/mistferry/.dart_tool` | Dart 构建与测试元数据、生成入口和缓存 | **597.8 MiB** |

表中使用文件长度之和，1 MiB = 1024² 字节、1 GiB = 1024³ 字节。遍历不跟随目录链接，避免把链接目标重复计入，35.413 GiB 包含表二以下的工具链子目录，不能再把它们和总计重复相加。它描述盘点时的文件逻辑体积，NTFS 压缩、硬链接、簇大小和稀疏磁盘会让资源管理器的“占用空间”存在差异。

源码树中另有 Rust 原生编译输出，例如 `services` 362.8 MiB、`windows` 248.0 MiB、`libclash` 68.6 MiB。工具链和项目内输出属于不同目录。

## 二、具体安装和复用了哪些工具

### 1. 编译与打包软件

下表路径以前缀 `D:/dev/mihomo-client-toolchain/` 为根，写出子目录。它们都已在磁盘存在，并按版本文件或可执行文件核实。

| 软件 | 本机版本／用途 | 根下位置 | 文件体积 |
|---|---|---|---:|
| Flutter SDK，含 Dart | Flutter 3.50.1，框架提交 `ae9b586f`，Dart 3.14.0。负责 UI、分析和 AOT 编译 | `flutter` | 1.793 GiB |
| Android SDK | ADB、构建工具、平台、NDK、模拟器与镜像总目录 | `android-sdk` | 7.472 GiB |
| Android Platform Tools | 37.0.3，包含 ADB | `android-sdk/platform-tools` | 已计 SDK |
| Android Command-line Tools | 23.0，管理 SDK 组件 | `android-sdk/cmdline-tools/latest` | 已计 SDK |
| Android Build Tools | 36.0.0、37.0.0，打包与签名工具 | `android-sdk/build-tools` | 约 0.269 GiB，已计 SDK |
| Android 平台 | android-35、android-36、android-37.0，项目 compile/target SDK 为 37 | `android-sdk/platforms` | 约 0.311 GiB，已计 SDK |
| Android NDK | 28.2.13676358，r28c，Android 原生交叉编译，带 GNU Make | `android-sdk/ndk/28.2.13676358` | 约 2.122 GiB，已计 SDK |
| CMake / Ninja | CMake 3.22.1，Windows Ninja 构建也复用这里的工具 | `android-sdk/cmake/3.22.1/bin` | 已计 SDK |
| Android Emulator | 37.3.10 | `android-sdk/emulator` | 约 1.052 GiB，已计 SDK |
| Android 35 Google APIs 镜像 | x86_64，revision 9，供模拟器 | `android-sdk/system-images` | 约 3.497 GiB，已计 SDK |
| Go | 1.27.1，编译 Mihomo 包装层和 Android 库 | `go` | 235.5 MiB |
| Rust 工具链 | 有 stable 1.100.1 和项目原生插件固定的 1.99.0，含跨编译支持 | `rustup` | 3.572 GiB |
| Cargo / Rustup 入口 | Rust 工具命令入口 | `cargo` | 171.8 MiB |
| MSVC 编译器与运行库 | 14.44.35207，Windows x64 原生编译 | `msvc` | 597.8 MiB |
| Windows SDK | 10.0.26100.0，Windows 头文件与链接库 | `windows-sdk` | 583.4 MiB |
| 主机 libclang | Rust 绑定生成所需 DLL | `host-llvm` | 105.4 MiB |
| Inno Setup | 下载来源为 6.7.4 安装包，当前 ISCC 可执行并报告 Inno Setup 6，用于 EXE 安装器 | `inno` | 27.6 MiB |
| 便携 Flutter 构建适配 | 本机辅助脚本副本，向构建流程传递 D 盘 MSVC / SDK | `portable-flutter-tools` | 5.9 MiB |

Go、Rust 和 MSVC 都服务于这个 Flutter 项目的原生组件。Windows 构建使用 D 盘便携 MSVC、Windows SDK、CMake/Ninja，本次只读核验未找到常规 Visual Studio Installer 安装目录。单看 Flutter doctor 的 Visual Studio 检测，不能代替本机这套便携构建的实际结果。

### 2. 缓存、模拟器数据与下载材料

| 类别 | 工具链根下位置 | 实测体积 | 内容与维护影响 |
|---|---|---:|---|
| Gradle 缓存与 wrapper | `gradle` | 4.135 GiB | Android 依赖和 Gradle 9.8.0。重建时复用，删除后可能重新下载。 |
| Go 编译缓存 | `gocache` | 3.705 GiB | 加快 Go 内核重复编译。 |
| Go 工作区与模块 | `gopath` | 485.9 MiB | Go 模块缓存和 gomobile 等工具。 |
| Dart / Flutter 第三方包 | `pub` | 751.6 MiB | 本机离线依赖解析使用的缓存。 |
| Rust crate 展开副本 | `cargo-vendor` | 486.0 MiB | 原生依赖的本机源码副本。 |
| Dart 分析器状态 | `analyzer-state` | 146.1 MiB | 静态分析状态。 |
| Android 用户数据 | `android-user` | 4.725 GiB | 包含 AVD、设备工具状态和 CLI 数据。 |
| AVD 实例数据 | `android-user/avd` | 4.405 GiB，包含于上行 | `MistFerry35` 的虚拟磁盘、配置和快照。 |
| 临时构建及测试目录 | `temp` | 3.154 GiB | Rust 本机资产、验证副本和其他阶段临时文件。按所属任务核实后才清理。 |
| 隔离用户目录 | `user` | 1.028 GiB | 构建子进程的 AppData 等资料。 |
| 上一阶段保留材料 | `previous-session` | 742.7 MiB | 历史阶段目录，盘点时仍在。 |
| Windows 测试输出 | `win-verify-target` | 336.9 MiB | 编译验证产物。 |
| 代理恢复测试产物 | `proxy-recovery-smoke-target` | 59.5 MiB | 受控验证输出。 |
| 来源测试辅助程序 | `sources-smoke` | 75.2 MiB | 历史验证脚本和辅助内核。 |
| Rust 下载与分发材料 | `rust-repository`、`rust-official`、`crate-bundles` | 分别 135.3、0.9、64.2 MiB | 本机下载／离线材料。 |
| MSVC / SDK 下载材料 | `msvc-official`、`sdk-official` | 分别 159.9、225.4 MiB | 原安装材料，并非另一套在运行的编译器。 |
| 命令行工具展开中间目录 | `cmdline-tools-stage` | 170.8 MiB | 安装阶段展开副本。 |
| 其他小目录 | `cache`、`download-chunks`、`handle`、`signing`、`sync-smoke-*`、`proxy-recovery-smoke` | 单目录小于 6 MiB | 缓存、诊断、签名和验证资料，签名目录包含发布身份资料。 |
| 空目录或链接入口 | `config`、`dart-data`、`dart-local`、`dart-roaming`、`dotnet-home`、`tmp` | 本次不跟随链接计量为零 | 保留各工具环境入口。 |
| 根目录文件 | 日志、ZIP、安装器、脚本、清单等共 91 个文件 | 392.5 MiB | 已计入 35.413 GiB 总量。 |

这次盘点只记录实际内容，历史验证目录与缓存均保留原位。源仓的 Git 工作树只登记正式目录，没有临时 worktree。

### 3. 当前脚本使用的 C 盘已有软件

| 软件 | 版本与实际路径 | 在岚渡中的用途 |
|---|---|---|
| JDK | 21.0.10，`C:/software/Java/jdk-21.0.10`，文件体积 316.6 MiB | `env.ps1` 当前的 JAVA_HOME 指向此目录，Android Gradle 构建会使用它。 |
| Git | 2.45.1.windows.1，`C:/software/Git/cmd/git.exe` | 仓库与子模块操作，Git Bash 也被部分工具复用。 |
| Python | 3.11.7，`C:/software/Python/Python311/python.exe` | 本机验证和辅助脚本。 |
| Node.js | 24.14.0，`C:/Program Files/nodejs/node.exe` | 本机已有的文档／辅助工具，可用于解析和可视化，普通岚渡运行无需它。 |

所以当前准确状态是“本项目新工具链与缓存归 D:/dev，构建仍引用 C 盘已有 JDK 和基础工具”。若以后要求这几项也迁入 D 盘，需要相应迁移软件、修正环境脚本并复验，本轮任务是核对和写教程，未执行迁移。

## 三、D 盘缓存怎样设置，每次开终端怎样加载

本机有两份启动文件。`env.ps1` 指定通用工具、用户目录和缓存，`windows-env.ps1` 在此基础上补充便携 MSVC / SDK。

| 变量或用途 | 本机目标 |
|---|---|
| USERPROFILE / APPDATA / LOCALAPPDATA | 工具链根下 `user` 及其 AppData |
| TEMP / TMP / GOTMPDIR | `temp` |
| PUB_CACHE | `pub` |
| FLUTTER_ROOT | `flutter` |
| ANDROID_HOME / ANDROID_SDK_ROOT | `android-sdk` |
| ANDROID_USER_HOME | `android-user` |
| ANDROID_AVD_HOME | `android-user/avd` |
| GRADLE_USER_HOME | `gradle` |
| CARGO_HOME / RUSTUP_HOME | `cargo` / `rustup` |
| GOPATH / GOCACHE / GOMODCACHE | `gopath` / `gocache` / `gopath/pkg/mod` |
| 分析器及 Dart 状态 | `analyzer-state`、`dart-data` 等 D 盘入口 |

在新开的 PowerShell 中加载。脚本只影响当前进程及其子进程的环境。

```powershell
# 加载本机 D 盘工具链、缓存及 Windows 编译器环境，再进入源码。
. 'D:/dev/mihomo-client-toolchain/windows-env.ps1'
Set-Location -LiteralPath 'D:/workspance/app/mistferry'
# 核对当前终端实际找到的工具，以及项目分支。
Get-Command flutter,dart,go,cargo,adb,cl.exe
git branch --show-current
```

现有脚本也包含本机单进程代理和下载源设置，默认引用 `127.0.0.1:7890`。构建联网失败时，先核对该端口是否由当前可用客户端监听。端口变化后，应调整当前构建进程所用参数。这个环境不应原样套用到其他项目。

## 四、构建与全仓验证的实际入口

### 1. 依赖、分析与测试

在上节同一个 PowerShell 和源码目录执行。

```powershell
# 使用本机已有包缓存解析依赖；离线缺包时会给出实际缺项。
flutter pub get --offline
# 对实际源码做静态分析。
flutter analyze --no-fatal-infos
# 执行仓库测试入口，自动组织根包的测试文件。
dart run tool/test.dart
```

Rust 代码编辑器与 IPC 测试会加载本机原生库，Go 构建钩子也需要可用工具链。上述测试在本机已有原生构建与缓存的环境完成，首次在另一台空白机器执行时还需先准备组件。项目测试入口实际调度 Flutter test。

最新一次完整记录为源码 `1e086ff`，415 个测试文件、5,457 项通过、19 项按实际平台或渲染条件跳过、0 失败、0 超时，耗时 4 分 20 秒。19 项包括系统权限与 macOS 授权 6 项、macOS/POSIX 更新器 12 项、shader 渲染能力 1 项。Windows 上能执行的 4 项 GNU Make 测试已实跑。

### 2. Windows 发布模式编译

```powershell
# 使用已核验的便携 MSVC、SDK 与 CMake/Ninja 编译，输出到源码 build 目录。
& 'D:/dev/mihomo-client-toolchain/build-mistferry-windows.ps1'
```

输出目录为 `D:/workspance/app/mistferry/build/windows/x64/runner/Release`。本机脚本会在 `build/windows/mistferry-final-ninja` 配置 Ninja，并映射便携 Flutter 构建后端。直接安装常规 VS 是另一套工具链方案，本文的已验证入口使用这份本机脚本。

### 3. Android ARM64 发布模式编译

```powershell
# 用当前签名资料和项目默认配置仓库提示值构建 Android ARM64。
& 'D:/dev/mihomo-client-toolchain/build-mistferry-android.ps1'
```

脚本会载入 D 盘环境、设置 libclang、读取当前用户保护的签名密码，再调用 Flutter 发布构建。签名文件在 `signing/mistferry-android.p12`，密码保护文件为同目录的 `android-password.dpapi`。这两项属于发布身份，文档只记录位置与用途。

输出为 `build/app/outputs/flutter-apk/app-arm64-v8a-release.apk`。在其他 Windows 用户或新电脑上，原用户保护的密码文件可能不能直接解开，需要由发布身份持有人安排签名恢复。

### 4. 已交付包与后来编译验证包

| 材料 | 状态 |
|---|---|
| `D:/dev/releases/MistFerry` 的三份 0.9.5 包 | 已交付文件，哈希在上线配置。 |
| Windows 项目 build 目录的新编译结果 | `1e086ff` 的发布模式编译成功，作为本机验证输出。 |
| Android 项目 build 目录的新 APK | `1e086ff` 编译成功、签名校验成功，应用 ID 为 `net.mistferry.client`。SHA-256 为 `74bd215dd14331c9b9ca4865855db42c8a48df968044b6f343675365f60176b0`。 |
| 手机正式配置实测 | 使用当时交付的正式 APK 完成，后已清空测试资料。后续这份编译验证 APK 尚未以新一轮真实私库流程验收。 |

版本显示同为 0.9.5 时，用文件哈希和源码提交区分阶段。通过编译与通过真机业务验证对应不同证据。

## 五、真机调试先准备什么

### 1. 当前设备与此前结论

2026-12-03 本轮只读查询，电脑仍能通过 ADB 看到一台 USB 小米 10，状态为 device。手机 Android 13、API 33，MIUI 兼容属性返回 `V816`，`adb_enabled` 为 1，已安装 `net.mistferry.client`。

此前实际遇到的是 MIUI 额外的「USB 调试（安全设置）」要求 SIM 卡，并拒绝电脑直接注入点击。普通 USB 调试仍可用于 ADB 设备查询、安装、启动、取日志和系统状态核对。VPN 授权可以由本人直接在手机上点。

墨阅原有流程同样要求普通 USB 调试，但它采用 Tauri 开发入口。岚渡采用 Flutter 加 Go 内核，因此可以复用 USB 连接、ADB 与日志的方法，构建命令按本项目使用。墨阅的对应方法在原始环境记录「三之一、Android 真机调试」保留。墨阅原始环境记录

### 2. 手机初次允许普通 USB 调试

1. 在手机设置找到系统版本信息，按手机当前界面开启开发者选项。
2. 在开发者选项打开普通「USB 调试」。
3. 用支持数据传输的 USB 线连接电脑，按手机弹窗允许这台电脑的调试授权。
4. 电脑用下节命令查看状态。device 可继续，unauthorized 回手机处理授权，offline 先检查线、连接方式和当前 ADB 状态。
5. 安装 APK 时若 MIUI 另弹「USB 安装」提示，按手机实际提示处理。无法用 ADB 安装时，也可传 APK 到手机文件管理器手工安装，再用 ADB 做只读验证。

Android 官方文档将 ADB 的设备连接、安装与 shell 操作作为标准调试能力，具体 USB 授权由设备系统处理。[Android ADB 文档](https://developer.android.com/tools/adb)

## 六、不依赖安全设置自动点击的验证流程

以下命令在已加载 D 盘环境的 PowerShell 运行。`-d` 选择唯一 USB 实体设备，同时有多台实体机时改用 `-s` 和实际设备 ID。

### 1. 确认连接与应用身份

```powershell
# 查看已授权设备；设备 ID 取本机实际输出。
adb devices -l
# 查询 USB 手机的型号和系统版本。
adb -d shell getprop ro.product.model
adb -d shell getprop ro.build.version.release
# 核对正式应用是否安装。
adb -d shell pm list packages net.mistferry.client
```

### 2. 安装、启动和人工完成系统授权

覆盖安装要求新旧 APK 签名一致。`INSTALL_FAILED_UPDATE_INCOMPATIBLE` 表示签名不匹配，应使用同签名包，或在保全需要的资料后完整卸载再安装。卸载会影响本机配置和密钥。

```powershell
# 选择已交付的签名包覆盖安装到 USB 手机，等待手机的安装提示。
adb -d install -r 'D:/dev/releases/MistFerry/MistFerry-0.9.5-android-arm64.apk'
# 通过应用的正常启动入口打开界面。
adb -d shell monkey -p net.mistferry.client -c android.intent.category.LAUNCHER 1
```

打开后本人在手机上完成“同意 → 添加配置 → 配置并应用 → 启动”，需要 GitHub 时按配对教程填好。Android VPN 连接确认在手机上点。

开发期也可以连接 Flutter 调试器。准备可覆盖安装的签名环境或空测试设备后，按设备 ID 选择真机。

```powershell
# 查看 Flutter 识别到的设备 ID。
flutter devices
# 将占位设备 ID 换成真实手机 ID后，以 Flutter 调试模式运行。
flutter run -d '<手机设备ID>'
```

Flutter 控件内部测试或受控调试入口可在应用内部触发操作，不依赖 ADB shell 的屏幕输入注入。正式配对仍使用客户端已有流程。此前特殊联测入口是阶段性验证方式，当前正式包按正常表单配对。

### 3. 读取当前进程日志与 VPN 状态

```powershell
# 获取岚渡进程 ID，方便只看这个应用的日志。
$appPid = (adb -d shell pidof net.mistferry.client).Trim()
# 有进程时，输出当前进程的近期日志。
if ($appPid) { adb -d logcat -d "--pid=$appPid" -t 200 }
# 列出网络接口，启动 VPN 后结合系统状态查隧道。
adb -d shell ip link
# 在系统网络服务中查 VPN；输出需结合应用归属和实际网络状态判断。
adb -d shell dumpsys connectivity | Select-String -Pattern 'VPN|CONNECTED|tun'
```

`tun0` 存在、VPN 已连接、HTTP 请求成功分别验证不同环节。随后在手机应用或浏览器发起新请求，在岚渡连接页核对规则和出口。固定模式再查完整链可用数和公网 IP。

### 4. 手机截图和交互受限时怎样继续

普通调试可以尝试读取 UI 树或截图，是否允许取决于 ROM。当系统拒绝电脑点击时，保留手机手点与电脑取证的配合方式。无需为了普通安装与日志验证先解决 SIM 卡限制。

此前小米 10 的正式配置联测已独立刷新到 44、89、16 个节点，系统 VPN 为 CONNECTED、接口为 tun0，两次新 HTTPS 请求返回 204。这些是历史验收值，实时线路以当时探测为准。

## 七、模拟器能验证什么

本机已有 `MistFerry35`，Android 35、x86_64、4 个虚拟 CPU、2 GiB RAM，数据分区配置 10 GiB。其镜像和 AVD 数据分别计入前面的 SDK 与 android-user。

```powershell
# 列出本机已配置的虚拟设备。
& 'D:/dev/mihomo-client-toolchain/android-sdk/emulator/emulator.exe' -list-avds
# 需要模拟器调试时启动已存在的 AVD。
& 'D:/dev/mihomo-client-toolchain/android-sdk/emulator/emulator.exe' -avd MistFerry35
```

模拟器可验证导入菜单、表单、节点池切换、下载计数与 VPN 流程。此前用受控来源完成过 6 → 1 → 6 节点池切换，单刷 DaWang 时三个端点请求数从 2/2/2 变成 2/3/2。小米 ROM 的安全提示、真实机场可达性和手机休眠限制仍需真机验证。

## 八、测试收尾和个人信息清理

测试完需要清空手机时，先停止 VPN，再在系统设置清除岚渡全部数据。MIUI 拒绝 ADB 清除时，本人操作系统设置，或完整卸载并重新安装。下面是完整卸载重装的具名命令，执行前应已接受本机配置与密钥删除的影响。

```powershell
# 完整卸载岚渡，删除这次测试在手机应用内保存的资料。
adb -d uninstall net.mistferry.client
# 重新安装交付包，恢复为空白客户端。
adb -d install 'D:/dev/releases/MistFerry/MistFerry-0.9.5-android-arm64.apk'
```

重新打开核对首页回到「添加配置」，共享页没有来源和仓库绑定，手工导出的文件另行处理，测试令牌到 GitHub 撤销。此前真机已完成这项清理，本轮只查询设备与包状态，没有重新填入私有资料。

构建或测试进程由启动方按具体 PID 收尾。缓存目录、签名资料和历史验证材料按各自用途保留，避免把大体积目录直接当成可丢弃文件。

## 九、证据与维护入口

| 需要核对什么 | 真实位置 |
|---|---|
| D 盘环境变量 | `D:/dev/mihomo-client-toolchain/env.ps1`、`windows-env.ps1` |
| Windows / Android 构建 | 同根 `build-mistferry-windows.ps1`、`build-mistferry-android.ps1` |
| 全仓测试、分析 | 同根 `regression-full-final.log`、`regression-analyze-final.log` |
| 双端最新编译记录 | 同根 `regression-windows-build.log`、`regression-android-build.log` |
| 签名身份位置 | 同根 `signing`，按发布身份管理 |
| 正式包、真机及代理对照的历史结果 | 上线配置、设计文档 |

本次补文档核验了版本文件、工具执行版本、实际目录大小、现有构建日志和 ADB 设备状态。此前的编译和代理业务结果按各自阶段引用，教程中的重新安装、重配密钥和清理命令本轮没有再次执行。


## 本站截图演示环境

Windows演示副本位于D盘工具链临时目录，与正式用户目录隔离；使用SAFE_MODE禁用代理接管。Android使用已有API35模拟器，并按当前源码重新编译x64包。演示不向真机写入任何真实订阅或令牌。站点依赖使用已有Node.js，npm缓存设为D:/dev/mihomo-client-toolchain/npm-cache；安装和编译方法见指南仓库README。
