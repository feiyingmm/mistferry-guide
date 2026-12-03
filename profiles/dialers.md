# 链式代理与拨号代理

## 链路怎样走

`本地应用 → 岚渡本机内核 → 机场前置 → 固定 SOCKS5 → 目标网站`

网站一般看到最后一跳的公网 IP。机场前置解决到达固定出口的问题；固定出口仍必须有有效地址、端口、账号和可达性。

## 推荐的固定出口配置方法

需要三机场自动选前置时，直接使用 [固定 SOCKS5 教程](../shared/fixed.md)，无需逐个写普通代理的 dialer-proxy。

<ShotPair topic="fixed-form" caption="共享配置只维护一套固定出口参数，再为不同机场节点生成静态候选。" />

## 普通配置的拨号代理

在自定义配置里，打开拨号代理设置，给目标出口指定可用的前置节点或组。若手写 Mihomo YAML，核心关联形式如下。例子仅说明引用关系，不是可直接连接的服务。

```yaml
proxies:
  - name: 固定出口示例
    type: socks5
    server: exit.example.org
    port: 1080
    username: demo-user
    password: replace-with-your-password
    dialer-proxy: 前置选择
    udp: false
```

必须另行定义「前置选择」及实际前置，确保名字完全一致、没有循环引用。若前置组又引用固定出口自身，无法正常建立连接。

## 如何排查

先确认前置单独能访问网络，再确认通过该前置能连接 SOCKS5。最后测试整个链路的 HTTP 请求和公网 IP。前置延迟正常、固定链路全部超时，常见原因包括 SOCKS5 失效、认证错误、目标阻断或探测 URL 不合适。

当前共享固定链路按 TCP 设计，不承诺 UDP、QUIC 和已有 TCP 会话无缝迁移；浏览器可能重试，但不是内核把会话直接搬走。

<ShotPair topic="custom-more" caption="普通自定义配置的更多入口包含拨号代理。" />
