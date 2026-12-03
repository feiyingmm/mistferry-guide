# 岚渡使用指南

面向 Windows 和 Android 用户的中文图文操作手册，覆盖原生配置、任意数量来源和手动节点、组合订阅、代理组与规则、多个固定 SOCKS5、GitHub 同步、迁移、网络接管和排错。配置工作区新版正在开发，尚未发布；本分支教程会随实际实现与双端验证更新，线上正式指南及下载版本仍为 0.9.6。

在线指南：[岚渡使用指南](https://feiyingmm.github.io/mistferry-guide/)。软件仓库为 https://github.com/feiyingmm/mistferry ，本仓库为独立静态站。当前发行版为 0.9.6（发布源码 347c38b6），操作截图来自 0.9.5，相关功能核对至 1e086ff。[下载安装包](https://feiyingmm.github.io/mistferry-guide/start/download.html)，私有软件仓库需登录有权限的 GitHub 账号。

## 本地启动

```powershell
# 将 npm 缓存放到自己的 D 盘开发目录。
$env:npm_config_cache = 'D:/dev/npm-cache'
# 在本仓库根目录安装已锁定依赖并启动站点。
npm ci
npm run dev
```

## 构建静态文件

```powershell
# 生成可部署的 HTML、脚本、样式和截图资源。
npm run build
# 本机预览构建结果。
npm run preview
```

输出在 .vitepress/dist。支持静态文件服务器，可配置 base 后部署到子路径。站点有本地全文搜索、移动导航、目录、上一页和下一页、图片放大和代码复制。仓库截图来自实际客户端，示例表单与真实观测在图注说明。

## 维护

新增页面时同时维护 .vitepress/config.mts 的导航。更新截图前检查地址、账号、密钥和其他应用浮层。软件功能以源码与实测为准，尚未启用的功能在页面标注。保留源码和上游项目的 GPL-3.0 归属，参考资料列在 reference/evidence.md。

## GitHub Pages 与本地仓库布局

指南仓库独立于软件仓库检出，两个目录应并列，例如 app/mistferry 与 app/mistferry-guide；不再把指南克隆到软件的 docs 目录。

Pages使用GitHub Actions构建，仅上传 .vitepress/dist。工作流在当前发布分支或main收到推送时自动部署，也可在Actions手动运行。构建以 /mistferry-guide/ 作为SITE_BASE，保证手机和电脑打开同一网址时图片、搜索与导航地址正确。

当前GitHub套餐不支持私库Pages，因此仅指南源码仓库公开；软件与配置仓库保持私有。工作流只读取本仓库，不需要配置仓库token，也不下载私人订阅或密钥。

本地手工复现Pages构建：

```powershell
# 缓存仍放D盘，构建GitHub Pages的子路径版本。
$env:npm_config_cache = 'D:/dev/npm-cache'
$env:SITE_BASE = '/mistferry-guide/'
npm run build
# 预览时使用同样的SITE_BASE，访问输出的子路径地址。
npm run preview
```
