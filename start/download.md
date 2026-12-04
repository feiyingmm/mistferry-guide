# 下载 Windows 与 Android 安装包

当前发行版为 **0.10.3**。软件仓库仍为私有，请先在浏览器登录有仓库读取权限的 GitHub 账号，再打开：

**[进入 MistFerry 0.10.3 下载页](https://github.com/feiyingmm/mistferry/releases/tag/v0.10.3)**

本次修订沿用 v0.10.3。已安装此前同版本的用户，请重新下载下方对应安装文件并覆盖安装。可用本页的 SHA-256 清单核对下载内容。

## 选择哪一个文件

| 设备和用途 | 下载文件 | 说明 |
| --- | --- | --- |
| Windows x64，正常安装 | [Windows EXE 安装包](https://github.com/feiyingmm/mistferry/releases/download/v0.10.3/MistFerry-0.10.3-windows-amd64-setup.exe) | 按安装向导选择目录，本机默认使用D盘 |
| Windows x64，便携使用 | [Windows 便携 ZIP](https://github.com/feiyingmm/mistferry/releases/download/v0.10.3/MistFerry-0.10.3-windows-amd64-portable.zip) | 完整解压，运行MistFerry.exe，保留所有DLL和data目录 |
| Android ARM64 手机 | [Android APK](https://github.com/feiyingmm/mistferry/releases/download/v0.10.3/MistFerry-0.10.3-android-arm64.apk) | 用手机文件管理器打开并安装 |
| 核对文件完整性 | [SHA-256 校验清单](https://github.com/feiyingmm/mistferry/releases/download/v0.10.3/MistFerry-0.10.3-SHA256SUMS.txt) | 核对自己下载的文件与发布文件是否一致 |

GitHub页面下方展开 **Assets**，选择上表对应文件。自动附带的 **Source code (zip / tar.gz)** 是源码，不是安装包。Windows ARM64、32位Windows与32位Android不在本次产物范围。

## 为什么会看到404

指南网页公开，但安装包跟随软件私库权限。未登录、账号不正确或没有仓库读取权限时，GitHub可能显示404。先在同一个浏览器登录，再打开上方发行页，不要把GitHub令牌贴到网址或发给别人。

手机可使用手机浏览器登录下载，也可在自己的电脑下载后通过USB传到手机。软件Releases权限与客户端内绑定配置私库的令牌是两件事；下载软件不需要在公开指南填写令牌。

## 覆盖升级

1. 先保存重要配置和恢复密钥，停止代理后退出应用。
2. Windows运行新安装器，或将便携包完整解压到新目录。不要只替换一个EXE。
3. Android使用同签名的新APK覆盖安装。不要为升级随意清除应用数据；遇到签名不匹配时先核对安装包来源与旧包身份。
4. 打开「工具 → 关于」核对0.10.3；应用原配置后用新请求验证。

本次安装包只包含程序，不预装你的订阅、节点快照、GitHub令牌或age恢复密钥。GitHub配置仍按[配对教程](./github.md)自行绑定。

## 校验下载文件

Windows PowerShell可以对照校验清单中的完整SHA-256。下面示例在文件下载目录执行。

```powershell
# 计算下载的Windows安装器哈希，并与SHA-256清单逐字比较。
Get-FileHash -LiteralPath './MistFerry-0.10.3-windows-amd64-setup.exe' -Algorithm SHA256
```

Windows安装器没有商业Authenticode代码签名；Android使用项目原有发布签名。系统安装权限提示需要本人处理。完成下载后按[安装与首次启动](./install.md)继续。
