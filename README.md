# 岚渡使用指南

面向 Windows 和 Android 用户的中文图文操作手册，覆盖普通配置、岚渡共享配置、三机场独立刷新、固定 SOCKS5、GitHub 配对、迁移、网络接管和排错。

软件仓库为 https://github.com/feiyingmm/mistferry ，本仓库为独立静态站。当前指南按软件 0.9.5 与核验源码 1e086ff 编写。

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
