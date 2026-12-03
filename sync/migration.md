# 从 Clash Party 或文件迁移

## 自动读取本机 Party

<AppShot src="/shots/shared-bottom-user.png" caption="迁移入口位于共享页下方，Windows 会显示从本机 Clash Party 导入。" />

1. Windows 打开共享页 → 从本机 Clash Party 导入。
2. 客户端读取当前用户 APPDATA 下的 mihomo-party 数据目录。
3. 看预览中的来源、固定出口、规则条数和警告。
4. 确认进入草稿后检查各表单。
5. 刷新并应用，再用新请求与 IP 核验。
6. 跑通后可发布到配置私库。

## 当前能识别的材料

| 材料 | 迁入内容 |
|---|---|
| Sub-Store JSON，含 subs | 已适配三家原始远程订阅与可迁移的正则操作 |
| 固定出口 S1 JavaScript | 适配写法中的 SOCKS5 字面量字段 |
| 分流 S4 YAML | 规则与规则集 |
| 岚渡加密迁移包 | 完整共享草稿，使用匹配的恢复身份解密 |

自动识别来源 ID 为 zhuiyun、dawang、crosswall，也识别 upstream- 前缀。指定本机覆写名称和文件结构由适配器查找。

## 自动定位不到

点导入迁移包或 Party 来源、覆写文件，分次选择 JSON、S1 JS、S4 YAML。每次确认后累积到同一草稿，再统一检查和应用。

未知脚本中的 DNS、执行顺序与个性化逻辑可能不能按原语义迁移。看警告并手工处理，不能只凭成功提示认为任意脚本都已运行。

## 只有通用成品 YAML

普通文件导入可以使用当时节点和规则。要继续逐家刷新，需要原始来源定义，按[来源表单](../shared/sources.md)补齐。

<ShotPair topic="shared" caption="Windows与Android对应入口；详细步骤见上文，界面按设备宽度调整。" />

<ShotPair topic="migration" caption="Windows用户提供的迁移界面与Android模拟器对应入口。" />
