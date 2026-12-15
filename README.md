# 我的个人网站（纯静态精简版）

参考 `idoubi.ai` 的极简结构，融合动漫卡通视觉风格，专为 AI 学习者打造的纯静态个人主页。无需安装 Node.js 或构建工具，改一个文件即可自定义全站内容。

## 文件结构

```text
personal-site/
├── index.html        # 网站主页面（双击可直接用浏览器打开）
├── css/style.css     # 视觉样式（深浅双色主题、响应式布局）
├── js/data.js        # ★ 核心内容配置文件（平时只需改这个文件）
├── js/main.js        # 交互逻辑（主题切换、双语、筛选、文章与联系弹窗）
└── assets/avatar.svg # 默认头像（可替换为你自己的照片）
```

## 1. 如何修改成你自己的信息？

几乎所有文字、链接、笔记都在 `js/data.js` 里：

1. **换头像**：把你的照片放进 `assets/` 文件夹（例如 `assets/avatar.jpg`），然后在 `js/data.js` 中将：
   ```js
   avatar: './assets/avatar.svg',
   ```
   改成：
   ```js
   avatar: './assets/avatar.jpg',
   ```
2. **改名字与个人介绍**：在 `js/data.js` 中搜索 `杰哥` 或 `jiege`，替换为你需要调整的昵称、年级、座右铭与个人简介。
3. **改联系方式与社交链接**：修改 `contact` 里的 `email`、`wechatId` 和 `socials` 链接；不想展示的平台把 `url` 改成 `''` 即可自动隐藏。
4. **添加微信二维码**：把二维码图片放进 `assets/wechat-qr.png`，在 `contact.wechatQr` 中填 `'./assets/wechat-qr.png'`。
5. **未来新增 AI 作品或学习笔记**：
   - 在 `i18n.zh.projects.items` 中复制一段对象即可新增作品卡片；上线后把 `statusKey` 改成 `'done'` 并填上 `url`。
   - 在 `i18n.zh.notes.items` 顶部插入一篇新笔记，首页就会自动按顺序展示。

## 2. 如何免费部署上线？（任选一种）

### 方式 A：Cloudflare Pages / EdgeOne Pages（最简单，拖拽即可）
1. 注册并登录 Cloudflare Pages 或腾讯云 EdgeOne Pages。
2. 选择「直接上传 / Direct Upload」，把整个 `personal-site` 文件夹拖进去。
3. 几十秒后会获得一个免费的 HTTPS 网址，随时可以发给朋友或放进简历里。

### 方式 B：GitHub Pages（最经典，方便长期更新）
1. 在 GitHub 新建一个公开仓库，命名为 `<你的GitHub用户名>.github.io`。
2. 把本文件夹里的所有文件上传到仓库根目录。
3. 打开仓库的 **Settings → Pages**，在 Branch 下选择 `main` 分支并保存。
4. 等待 1～2 分钟，访问 `https://<你的GitHub用户名>.github.io` 即可看到你的个人网站。

### 方式 C：Vercel
1. 将代码上传到任意 GitHub 仓库。
2. 登录 [vercel.com](https://vercel.com)，点击 **Add New Project** 导入该仓库，保持默认设置直接点击 **Deploy** 即可。
