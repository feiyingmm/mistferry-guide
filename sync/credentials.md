# GitHub 令牌与配对恢复密钥

令牌允许设备访问 GitHub，恢复密钥允许设备解开共享文件。两者填在不同字段，各自承担不同职责。

<ShotPair topic="github-bind" caption="绑定表单包含两个独立的凭据字段，分别是 GitHub token 与配对恢复密钥。" />

## 逐步申请设备令牌

1. 浏览器登录 GitHub，头像 → Settings。
2. Developer settings → Personal access tokens → Fine-grained tokens。
3. 点 Generate new token，按页面完成身份验证。
4. Token name 用易识别的设备名，如 MistFerry-Android。
5. Expiration 选合适期限。
6. Resource owner 选配置仓库所有者。
7. Repository access 选 Only select repositories，只勾选自己的配置仓库。
8. Repository permissions 的 Contents，手机只接收时选 Read-only，发布端选 Read and write。Metadata 保留系统要求的读取权限。
9. 点 Generate token，在结果页取完整值填客户端。之后无法再次取得原值时，为设备新建一份并撤销旧令牌。

组织仓库可能有额外审批或账号策略，以 GitHub 实际提示为准。令牌的能力还受到账号自身仓库权限限制。[GitHub 官方说明](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)

## 恢复密钥怎样取得

在已经能解密那份配置的设备，共享页 → 配对恢复密钥。完整身份通常以 `AGE-SECRET-KEY-` 开头。把原值交给自己的新设备，不增加引号或空格。

全新配置的第一台可以建立自己的身份。接已有仓库的第二台必须使用对应的原身份，随意生成另一把无法解密旧文件。

## 密钥丢失和令牌过期

令牌过期可以重新申请并在绑定表单更换。恢复密钥只要有一台仍能解密，就从那台取得。所有解密副本都丢失时，需要从原始订阅资料或可恢复备份重建配置。

仓库 token 留在各设备，配置共享文件不包含它。两台可以使用不同令牌，但共享配置需要对应的解密身份。
