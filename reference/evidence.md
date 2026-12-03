# 截图来源、验证范围与资料出处

## 截图来源

Windows截图来自独立D盘演示数据目录的SAFE_MODE实例；Android截图来自Android15（API35）模拟器中的真实客户端。双端使用空白或演示资料，不录入真实机场URL、GitHub token或固定出口密码。

用户提供的四张原图在“看懂四张图”中注明来源。它们记录当时的界面和计数，不作为后来每个节点都可用的证明。

同一操作双图并排；窄屏上下排列；点击任一图可放大。Windows专属入口会显示Android不适用说明，不用一张无关手机截图充数。

## 源码与验证边界

功能主体对照源码 `1e086ffc0f20a52ab5163b0f61a0b414475e0353`。此前全仓结果：415个测试文件、5457通过、19按真实平台/渲染条件跳过、0失败、0超时，耗时4分20秒。Windows/Android发布编译此前通过。

这些是已有验证记录；本轮指南修改还会单独执行静态站构建、路由/图片检查和浏览器交互验证。不能将单元测试通过说成149节点全量联网验证。

历史正式配置测试只代表当时选中路径的连通结果。节点数、套餐量、网页IP分类和某个目标延迟均不是所有节点长期可用证明。

## 一手资料与归属

- [FlClash上游源码](https://github.com/concord-net/FlClash)：基础客户端与GPL-3.0许可来源。
- [Mihomo官方文档](https://wiki.metacubex.one/)：代理、策略组、DNS、规则与内核字段。
- [GitHub fine-grained PAT官方说明](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)：令牌申请和仓库权限。
- [age官方项目](https://github.com/FiloSottile/age)：加密格式与身份密钥概念。
- [VitePress官方指南](https://vitepress.dev/guide/getting-started)：本站静态构建框架。
- [Clash Party文档](https://clashparty.org/docs/handson)、[Clash Verge文档](https://www.clashverge.dev/guide/quickstart.html)：参考其完整目录的教学覆盖，不照抄正文。

界面名称以实际岚渡构建为准；功能开关、平台差异与尚未启用的能力分别标明。作者：马红更；维护代码：mahonggeng。

## 本轮网站验收

已完成静态构建；62个HTML输出、4879处本地引用检查无缺失；54张真实截图资源，24类双端操作图册。浏览器实测中文搜索、图片放大与Escape关闭、390像素窄屏单列、移动目录和代码复制通过。Android包由当前源码成功编译x64版本，截图不代表正式网络与后台连通验收。

## 0.9.6 发行包验证（2026-12-03）

发行源码固定为 `347c38b68a52cff69df19ffb69720bb66a428317`，版本为 0.9.6+2026120301。本次改动为版本与下载说明，现有代理和共享配置功能延续上述功能基线。

- Windows x64正式构建通过，EXE文件版本为0.9.6+2026120301；安装器生成成功，便携ZIP的60个文件与发布构建逐文件比对一致。
- Android ARM64正式构建通过，包名为net.mistferry.client、versionName为0.9.6。Flutter按ABI分包自动将基础构建号加2000，APK实际versionCode为2026122301；APK不可调试，v2签名校验通过，与0.9.5原正式包的证书一致。
- Flutter静态检查为No issues found。全仓测试首轮5452通过、23跳过、1项连接列表性能阈值失败；项目工具自动隔离重跑test/features/connection_rows_test.dart，16项全部通过，最终退出码0，无超时。23项跳过包括19项平台/渲染条件和4项本机缺少make的检查，不作为通过项统计。
- 发布三个安装产物及SHA-256清单；仓库资产的大小和SHA-256须与本地文件一致后才正式发布。软件仓库与配置仓库保持私有，公开指南只提供下载链接。
- 本轮未覆盖电脑或手机现有安装，未修改代理接管和私人配置；构建、签名和文件校验不能代替所有机场节点的实际联网验证。

本轮下载页沿用原站的双端布局，静态构建为63页、5080处本地引用无缺失。原有截图和真机验证仍按上方注明的来源与日期理解。
