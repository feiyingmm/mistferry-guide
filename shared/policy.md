# 编辑分流与探测策略

策略编辑器改变共享配置中的规则和各家处理参数。先保存，再应用本机。需要两端共用时，最后再发布。

<ShotPair topic="policy" caption="共享策略的 YAML 编辑窗口。订阅地址和固定出口认证由各自表单维护。" />

## 最小的规则例子

在现有编辑器中只替换 `rules` 段，保留来源及其他参数。

```yaml
rules:
  - DOMAIN-SUFFIX,example.org,统一出口
  - DOMAIN-SUFFIX,ads.example.net,REJECT
  - GEOIP,CN,DIRECT
  - MATCH,统一出口
```

例子把工作域名交给统一出口，把示例广告域名拒绝，国内 GEOIP 直连，剩余走统一出口。把示例域名换成自己的目标。

## 完整编辑流程

1. 打开编辑分流与探测策略。
2. 保留已有的 version 与来源 ID。
3. 改规则、刷新或探测参数，检查缩进。
4. 保存后点应用到本机内核。
5. 用新请求在连接页确认命中。共享页成功提示证明加载完成，连接记录证明请求使用了期望规则。
6. 要让另一台一起变更，再发布并由它拉取。

## 参数默认值

| 字段 | 默认 | 有效范围 |
|---|---:|---|
| refreshTimeoutSeconds | 30 秒 | 1–120 |
| healthIntervalSeconds | 300 秒 | 30–86400 |
| healthTimeoutMs | 4000 毫秒 | 500–60000 |
| toleranceMs | 50 毫秒 | 0–5000 |
| 各来源 refreshHours | 6 小时 | 1–720 |

完整字段和配置例子见[字段速查](../reference/fields.md)。规则集及任意自定义组分别见[规则](../profiles/rules.md)与[策略组](../profiles/groups.md)。

## 共享模式的约束

目标只接受 DIRECT、REJECT、统一出口，最后一条必须是 MATCH。规则自上而下匹配，把具体条目放在宽泛条目前面。引用 RULE-SET 时先定义同名 rule-providers。
