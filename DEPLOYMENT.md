# BEIJING · 2027 上线手册

**公开发布版**。GitHub 仓库和网站均按公开访问准备。车次、酒店、日期、行程、预算及攻略素材可以被查阅和复制。具体车厢、座位、订单编号、旅客身份、个人联系方式及凭据不得进入源码和上传目录。腾讯云 EdgeOne Pages 当前官方文档使用 EdgeOne Makers 名称。

## 1. 项目与运行方式

React 19.2.8、TypeScript 5.9.3、Vite 7.3.7、lucide-react，npm 和 package-lock.json（v3）。静态单页应用，无业务服务器、数据库或第三方登录依赖。使用相对资源路径和 # 路由。浏览器刷新 /#itinerary/day-02/universal 时服务器只收到 /，无需改写或重定向。不要去掉 #。

在项目根目录打开终端。Node 选 22.21.1，符合 Vite 的 ^20.19 或 >=22.12 要求。本次本机实测 Node 24.16.0、npm 11.13.0。安装时保留开发依赖。

```sh
npm ci
npm run dev
```

开发地址通常为 http://localhost:5173 。仅在本人电脑使用，开发模式可能显示私人票务。不要向公网开放开发服务器。

## 2. 构建与本机预览

```sh
npm run build
npm run preview
```

构建先用 tsc 检查类型，再调用 Vite。打开终端显示的地址（通常为 http://localhost:4173 ）。预览和线上都无需密码。npm run build:private 生成含本机座位和离线缓存能力的 dist/，禁止上传。已有本机 dist/ 保留。

云端的字体随 CSS 内联，55 张 WebP 照片、图标和授权文件本地提供。首屏有移动版主图，云端不注册整站预缓存。地图、购票、参考资料等仅点击后访问第三方，部分历史资料链接仍为 HTTP，勿在这些页面提交私人信息。未增加海外字体或运行时 CDN。

## 3. GitHub 公开仓库与首次发布

本地 main 已关联 [OogieBoogie-66/beijing-2027](https://github.com/OogieBoogie-66/beijing-2027)。公开仓库会公开所有提交历史、作者名及邮箱。建议使用 GitHub 设置中提供的 noreply 邮箱。不要提交 .private、截图、导出、备份、密钥、环境文件、node_modules 或构建目录。不要把私密数据写入提交说明。

推送前核对 git remote -v、git status --short 和 git diff --cached --stat，确认目标为 origin/main。首次提交后经授权执行 git push -u origin main。若远程已有历史先核对差异，禁止强推。GitHub 写入需要账号权限。

登录腾讯云 Pages / Makers，选择导入 Git 仓库，授权该仓库并选择 main。关闭不需要的预览自动部署，不要给来自外部的拉取请求分配秘密变量。

## 4. 控制台参数

|配置项|填写值|
|---|---|
|项目名称|beijing-2027（建议，若被占用需改名）|
|Git 仓库|https://github.com/OogieBoogie-66/beijing-2027.git（公开）|
|生产分支|main，开启自动部署|
|框架预设|Vite|
|根目录|留空，使用仓库根目录|
|Node.js|22.21.1|
|安装命令|npm ci|
|构建命令|npm run build|
|输出目录|dist-edgeone|
|环境变量|无|
|路由|Hash，无 SPA 重写|
|加速区域|中国大陆可用区，备选全球可用区（含中国大陆）|

根目录 edgeone.json 的构建配置优先于控制台。它还设置禁止共享缓存、禁止嵌入、限制来源信息与搜索索引的响应头。请勿把输出改为 dist。项目使用已备案域名，按控制台要求完成备案归属或接入检查。

## 5. 绑定域名、CNAME 与 HTTPS

1. 首次部署成功后，进入项目域名管理，添加独立子域名并关联生产环境。以 bj.example.com 为例，实际请用自己的已备案域名。不要动主域名。
2. 按弹窗添加所有权验证记录。在腾讯云 DNSPod 选择主域名，添加 CNAME，主机记录填 bj，记录值完整复制平台分配的目标，不含 https:// 或路径。线路和 TTL 可用默认值。同名已有 A、AAAA 或 CNAME 时先核实用途，优先改选空闲名称。
3. 等待域名管理显示验证、解析均成功。终端可用 dig +short CNAME bj.example.com 比对。不要把示例域名写入真实解析。
4. 在 HTTPS 配置申请免费证书或选择已托管且覆盖子域名的证书。完成验证，等证书部署成功，开启强制 HTTPS。首次直接打开 https:// 开头的地址，核对证书、域名和有效期。检查 HTTP 是否跳转到 HTTPS，若未跳转请核对平台强制 HTTPS 设置。

## 6. 公开范围与隐私检查

生产站和直接上传包均无需登录。项目域名和部署域名在中国大陆可能需要限时预览链接，固定访问请使用已备案的自定义域名。noindex 仅请求搜索引擎不收录，无法防止他人下载或转发。

npm run build 会检查产物中的常见票务、凭据及本机路径特征。在原电脑上还会逐项比对本机私人票务明细。云端没有这些私人文件，推送前仍需在本机核对暂存源码和素材。公开版显示车次及 12306 查座提示。Git 历史中的敏感信息无法通过一次普通删除彻底撤回。

## 7. 直接上传备用包

在 macOS 本机运行 npm run package:upload（需要系统 zip）。它会重新构建，生成 dist-edgeone/ 和 beijing-2027-upload.zip。此时目录比 Git 构建多一份仅含 headers 的 edgeone.json。再次运行普通 build 会重建目录，更新 ZIP 请重新打包。

本次目录 64 个文件，8,387,178 字节，ZIP 7,994,667 字节。根层有 index.html，静态站点可独立运行，平台无需安装依赖或构建。选择“创建项目 → 直接上传”，上传整个目录或单个 ZIP，选大陆区域。不要上传源码目录。

直接上传项目不能切换到 Git 集成，将来需另建 Git 项目并重新关联域名。

## 8. 持续更新与回滚

日常告诉 Codex 要改什么，并要求保留存储键、跑生产构建和隐私检查、列出变更与推送目标。确认后提交并推送 main。平台自动安装、构建并部署，成功后生产域名指向最新成功版本。检查部署日志、版本提交号和手机实机结果。不要将不可信分支合入 main。

有问题先在部署列表找到上次验证通过的安全版本，使用重新部署，复核域名指向与公开内容。若旧产物已清理，使用 git revert 撤销导致问题的提交，复测后推送新提交。不要强制覆盖历史。直接上传项目可重新上传上一个安全包。

## 9. 数据与上线验收

浏览器 localStorage 使用 beijing-winter-guide-v1。相同协议、域名、端口、浏览器配置下刷新和正常更新保留记录。不同设备、浏览器、file、本地预览、临时域名和正式域名各自独立，不自动迁移或同步。清除站点数据、结束无痕会话会丢失对应记录。保留原浏览器及原文件，先导出重要消费记录，CSV 不能恢复全部清单。不要把真实存档提交到仓库。

上线后用独立测试浏览器通过 HTTPS 核对四日行程、环球影城、故宫、Citywalk、餐厅、地点、预算、清单。刷新深链接，勾选后刷新，测试记账 12.34 元并核对余额，检查手机窄屏、字体、照片、控制台及网络请求。复查匿名访问及票务脱敏。现有包保留日期、车次、酒店、行程和预算，仍涉及个人隐私。未包含本机车厢座号，实际出票明细请查 12306。

## 10. 常见问题

|现象|处理|
|---|---|
|构建报 Node 版本或找不到 tsc|核对 22.21.1、npm ci、锁文件和开发依赖，不设置仅安装生产依赖|
|首页 404、白屏|确认输出为 dist-edgeone，ZIP 根层有 index.html，脚本返回 JS 而非登录 HTML|
|构建检查提示私人信息|按报错文件定位对应源码和素材，移除敏感内容后重新构建，不要上传失败的产物|
|域名不可用或证书告警|核对 CNAME、生产环境关联、备案状态、证书覆盖范围和部署进度|
|预览链接突然 401|更新控制台预览链接，日常访问使用自定义域名|
|记录像是丢了|回原设备、原浏览器和原地址查看，不清站点数据|
|页面仍是旧版|核对生产分支和成功部署编号，检查缓存与旧 Service Worker，勿清 localStorage|

## 官方依据

[导入 Git](https://pages.edgeone.ai/zh/document/importing-a-git-repository) · [构建指南](https://pages.edgeone.ai/zh/document/build-guide) · [edgeone.json](https://pages.edgeone.ai/zh/document/edgeone-json) · [中间件](https://pages.edgeone.ai/zh/document/middleware) · [访问权限](https://pages.edgeone.ai/zh/document/access-permission) · [区域与域名](https://pages.edgeone.ai/zh/document/domain-overview) · [自定义域名](https://pages.edgeone.ai/zh/document/custom-domain) · [HTTPS](https://pages.edgeone.ai/zh/document/configuring-an-https-certificate) · [部署管理](https://pages.edgeone.ai/zh/document/manage-deploys) · [直接上传](https://pages.edgeone.ai/zh/document/direct-upload)
