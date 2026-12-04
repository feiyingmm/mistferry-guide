# 开发环境与构建

## 具体安装和复用了哪些工具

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

所以当前准确状态是“本项目新工具链与缓存归 D:/dev，构建仍引用 C 盘已有 JDK 和基础工具”。若以后要求这几项也迁入 D 盘，需要相应迁移软件、修正环境脚本并复验。

## D 盘缓存怎样设置，每次开终端怎样加载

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

## 构建与全仓验证的实际入口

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
