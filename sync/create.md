# 从零创建私库并首次发布

适合你已经在第一台设备手填好共享来源，准备让第二台共用。先完成[本机手动配置](../start/manual.md)，确保真实新请求成功。

## 第一步，创建配置仓库

1. 登录 GitHub，打开新建仓库页面。
2. Owner 选择自己的账号，Repository name 可填 `mistferry-config`。
3. Visibility 选 Private。
4. 勾选创建 README，让仓库有首个提交和真实分支，再创建。
5. 在 Code 页记下 owner/repo 与分支，通常为 main。

客户端要求目标私库已有分支与首个提交。软件源码仓库和配置仓库各自独立，绑定时填写配置仓库。

## 第二步，申请发布设备的令牌

进入 GitHub 头像 → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token。

给令牌取设备名，选择有效期，Resource owner 选仓库所有者，Repository access 选 Only select repositories 并勾选配置仓库，Contents 选 Read and write。生成后取得完整令牌。[令牌图文步骤与区别](credentials.md)

## 第三步，在第一台绑定

<ShotPair topic="github-bind" caption="第一台绑定自己的新配置私库。已有加密配置时要填原恢复密钥，全新配置首次可以由客户端建立身份。" />

1. 共享页向下找到绑定私有仓库。
2. 填自己的 owner/repo、实际分支和读写令牌。
3. 全新仓库首次配置可以留空恢复密钥，使用客户端生成的身份；已有配置要填写其原密钥。
4. 保存，点配对恢复密钥，保管完整值供第二台使用。

## 第四步，发布与核对

1. 点发布草稿到 GitHub。
2. 核对对话框目标仓库、分支和 profile.yaml。
3. 客户端校验草稿、节点生成和远端版本后写入。
4. 看到已发布到配置仓库。
5. 到 GitHub Code 页确认 profile.yaml 与提交存在。
6. 第二台按[空白设备配对](../start/github.md)先拉取。

文件含公开策略与 age 加密凭据。不要把导出的普通节点 YAML 当成这个共享文件上传。新设备需要与第一台相同的恢复身份。

## 首次发布失败

没有节点快照先刷新来源；没有写权限检查 Contents；空分支先初始化；远端已有别人修改按[冲突处理](recovery.md)操作。页面草稿与内核运行版本可能不同，验证过要发布的内容再确认。
