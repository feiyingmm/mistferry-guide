# 共享策略字段与有效示例

入口：「工具 → 共享代理配置 → 编辑分流与探测策略」。这是受约束的共享文档模型，不是任意Mihomo YAML全文。先导出/备份，再编辑。

<ShotPair topic="policy" caption="共享策略以YAML编辑；保存会校验，应用本机才生成运行时。" />

## 核心字段

| 字段 | 默认/范围 | 含义 |
| --- | --- | --- |
| version | 1 | 文档模型版本 |
| sources | 列表 | 原始机场定义 |
| refreshTimeoutSeconds | 默认30秒；1—120 | 单个来源下载超时 |
| healthIntervalSeconds | 默认300秒；30—86400 | 健康检查周期 |
| healthTimeoutMs | 默认4000毫秒；500—60000 | 单个健康请求超时 |
| toleranceMs | 默认50；0—5000 | 延迟切换容差 |
| rules | 字符串列表 | 按顺序的分流规则 |
| ruleProviders | 映射 | 规则集定义 |
| staticProxy | 对象 | 一个固定SOCKS5出口 |

来源中维护id、label、url、refreshHours、include、exclude、rename等已支持字段。来源身份与URL变更相关，过滤和重命名要先通过校验。具体例子见[过滤教程](../shared/filters.md)。

## 最小规则示例

```yaml
version: 1
sources: []
refreshTimeoutSeconds: 60
healthIntervalSeconds: 300
healthTimeoutMs: 5000
toleranceMs: 50
rules:
  - DOMAIN-SUFFIX,example.cn,DIRECT
  - MATCH,统一出口
```

上面是空来源的格式示例，**不能直接代理上网**。通过来源表单填写自己的URL后，保留生成的sources再修改参数，不要把真实草稿整个替换成空例子。

## 当前健康URL

当前共享编译器使用 `https://www.google.com/generate_204`，期望HTTP204。它不是策略表单的一个可自由增添URL字段；不要自行写不存在的healthUrl并期待生效。普通配置的延迟测试设置和共享健康探测应分开。

## 文本编辑注意

YAML缩进用空格；列表用短横线；URL或规则中有特殊字符时用引号；布尔是true/false。保留所有实际来源与规则集，先改一项，保存通过再应用。

“未知字段”、“无效引用”、“过滤后无节点”、“名称冲突”等是阻止错误配置进入内核的校验，不应该通过删除整段来源来掩盖。
