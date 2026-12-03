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
