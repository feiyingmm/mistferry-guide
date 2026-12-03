import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '岚渡使用指南',
  description: 'Windows 与 Android 代理客户端的完整图文教程',
  base: process.env.SITE_BASE || '/',
  cleanUrls: false,
  lastUpdated: true,
  appearance: true,
  head: [['link', { rel: 'icon', href: (process.env.SITE_BASE || '/') + 'favicon.png' }], ['meta', { name: 'theme-color', content: '#175e50' }]],
  themeConfig: {
    siteTitle: '岚渡 · 使用指南',
    nav: [
      { text: '下载安装', link: '/start/download' },
      { text: '第一次使用', link: '/start/manual' },
      { text: '全部功能', link: '/reference/features' },
      { text: 'GitHub 同步', link: '/start/github' },
      { text: '软件仓库', link: 'https://github.com/feiyingmm/mistferry' }
    ],
    sidebar: [{"text":"开始使用","collapsed":false,"items":[{"text":"下载最新版安装包","link":"/start/download"},{"text":"旧版四张截图解释","link":"/start/screens"},{"text":"安装 Windows 与 Android","link":"/start/install"},{"text":"第一次手填订阅","link":"/start/manual"},{"text":"空白设备从 GitHub 配置","link":"/start/github"},{"text":"常用名词先看懂","link":"/reference/glossary"}]},{"text":"来源、组合与同步","collapsed":false,"items":[{"text":"组合订阅完整流程","link":"/shared/overview"},{"text":"任意数量的单条来源","link":"/shared/sources"},{"text":"独立刷新与失败恢复","link":"/shared/refresh"},{"text":"多份组合配置来回切换","link":"/shared/switch"},{"text":"来源与组合处理顺序","link":"/shared/filters"},{"text":"分流与探测去哪里配置","link":"/shared/policy"},{"text":"多个固定 SOCKS5 出口","link":"/shared/fixed"},{"text":"完整链探测与自动换前置","link":"/shared/health"},{"text":"GitHub 建库与首次发布","link":"/sync/create"},{"text":"双端日常同步","link":"/sync/daily"},{"text":"令牌与恢复密钥","link":"/sync/credentials"},{"text":"冲突与历史恢复","link":"/sync/recovery"},{"text":"Party 与文件迁移","link":"/sync/migration"},{"text":"两种导出与换机","link":"/sync/export"}]},{"text":"普通配置与自定义","collapsed":true,"items":[{"text":"链接、文件、二维码导入","link":"/profiles/import"},{"text":"配置管理与更新","link":"/profiles/manage"},{"text":"手动节点与自定义配置","link":"/profiles/custom"},{"text":"策略组和节点选择","link":"/profiles/groups"},{"text":"手工链式拨号","link":"/profiles/dialers"},{"text":"分流规则与规则集","link":"/profiles/rules"},{"text":"YAML／JS 覆写与顺序","link":"/profiles/overrides"},{"text":"JavaScript 扩展","link":"/profiles/scripts"},{"text":"代理集与过滤资源","link":"/profiles/providers"}]},{"text":"网络接管","collapsed":true,"items":[{"text":"规则、全局、直连","link":"/network/modes"},{"text":"Windows 系统代理","link":"/network/system"},{"text":"虚拟网卡 TUN","link":"/network/tun"},{"text":"局域网与认证","link":"/network/lan"},{"text":"端口与外部控制器","link":"/network/ports"},{"text":"DNS 解析与 Fake-IP","link":"/network/dns"},{"text":"域名嗅探","link":"/network/sniffer"},{"text":"出站网卡与连接选项","link":"/network/options"}]},{"text":"观察与排错","collapsed":true,"items":[{"text":"仪表盘全部卡片","link":"/observe/dashboard"},{"text":"请求、连接、DNS 查询","link":"/observe/requests"},{"text":"节点测速与服务检测","link":"/observe/delay"},{"text":"流量与内存","link":"/observe/traffic"},{"text":"日志与诊断","link":"/observe/logs"},{"text":"Geo、规则集、图标资源","link":"/observe/resources"},{"text":"常见故障按步骤排查","link":"/reference/troubleshooting"}]},{"text":"设置与维护","collapsed":true,"items":[{"text":"常规设置逐项说明","link":"/settings/general"},{"text":"主题、语言、字体与布局","link":"/settings/appearance"},{"text":"Windows 快捷键","link":"/settings/hotkeys"},{"text":"Android 应用分流与后台","link":"/settings/android"},{"text":"本地与 WebDAV 备份","link":"/settings/backup"},{"text":"版本、签名与更新","link":"/settings/update"},{"text":"数据位置与隐私清理","link":"/settings/privacy"},{"text":"未启用的 HTTPS 解密功能","link":"/settings/conditional"}]},{"text":"功能与开发参考","collapsed":true,"items":[{"text":"双端操作截图总览","link":"/reference/screenshots"},{"text":"所有功能与入口索引","link":"/reference/features"},{"text":"相对 FlClash 增加了什么","link":"/reference/changes"},{"text":"架构与数据流","link":"/reference/architecture"},{"text":"本机构建与真机调试","link":"/reference/development"},{"text":"配置字段与单位速查","link":"/reference/fields"},{"text":"与其他客户端对比","link":"/reference/comparison"},{"text":"截图与资料来源","link":"/reference/evidence"}]}],
    search: { provider: 'local', options: { locales: { root: { translations: { button: { buttonText: '搜索指南', buttonAriaLabel: '搜索指南' }, modal: { noResultsText: '没有找到，试试按钮名称', resetButtonTitle: '清空', backButtonTitle: '返回', footer: { selectText: '打开', navigateText: '切换', closeText: '关闭' } } } } } } },
    outline: { level: [2,3], label: '本页内容' },
    docFooter: { prev: '上一页', next: '下一页' },
    darkModeSwitchLabel: '深色模式',
    sidebarMenuLabel: '功能目录',
    returnToTopLabel: '回到顶部',
    lastUpdated: { text: '最近更新' },
    footer: { message: '按真实客户端截图与源码编写 · 适用 Windows 和 Android', copyright: '岚渡 MistFerry · GPL-3.0' }
  },
  markdown: { lineNumbers: true },
  vite: { server: { fs: { strict: true } } }
})
