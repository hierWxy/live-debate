# 直播辩论互动平台

## 📌 基本信息

**项目名称**: 直播辩论互动平台

**项目描述**: 一个支持实时投票、弹幕互动、评委打分的直播辩论平台。

## 🚀 演示地址

部署后可访问：
- **后台管理地址**: `/admin`
- **投票大屏地址**: `/admin/vote-display.html`

## 🧱 技术栈说明

### 后端技术栈
| 技术 | 说明 |
|------|------|
| Node.js | 运行环境 |
| Express | Web 框架 |
| ws | WebSocket 服务 |
| JSON File Storage | 数据持久化 |

### 部署平台
- 支持 Railway 部署（推荐）
- 支持 Vercel 部署
- 支持阿里云/腾讯云服务器部署

## 📦 本地运行

```bash
cd gateway
npm install
npm start
```

访问 http://localhost:8080/admin

## 🚀 Railway 部署步骤

### 第一步：注册 Railway

1. 访问 https://railway.app/
2. 点击 **Sign Up** → 选择 **Continue with GitHub**
3. 授权 GitHub 账号

### 第二步：创建 GitHub 仓库

1. 访问 https://github.com/new
2. Repository name: `live-debate-platform`
3. 选择 **Public**
4. 点击 **Create repository**

### 第三步：上传代码

```bash
cd f:\桌面\code1\gateway
git init
git add .
git commit -m "初始化项目"
git remote add origin https://github.com/你的用户名/live-debate-platform.git
git branch -M main
git push -u origin main
```

### 第四步：部署到 Railway

1. 访问 https://railway.app/dashboard
2. 点击 **New Project**
3. 选择 **Deploy from GitHub repo**
4. 选择 `live-debate-platform` 仓库
5. 点击 **Deploy Now**
6. 等待 2-3 分钟

### 第五步：获取访问地址

1. 部署成功后，点击项目
2. 在 **Domains** 区域查看域名
3. 访问 `https://你的域名.live-peer.com/admin`

## 📋 API 接口列表

| 功能 | 方法 | 路径 |
|------|------|------|
| 获取直播流列表 | GET | /api/v1/admin/streams |
| 添加直播流 | POST | /api/v1/admin/streams |
| 获取数据概览 | GET | /api/v1/admin/dashboard |
| 获取投票数据 | GET | /api/votes |
| 获取评委列表 | GET | /api/v1/admin/judges |
| 保存评委信息 | POST | /api/v1/admin/judges |
| 获取辩论流程 | GET | /api/admin/debate-flow |
| 保存辩论流程 | POST | /api/admin/debate-flow |
| 获取AI内容列表 | GET | /api/v1/admin/ai-content/list |

## ⚠️ 注意事项

1. **Railway 部署**: 免费额度 $5/月，够用
2. **数据存储**: 部署后数据会持久化到 Railway 提供的存储中
3. **WebSocket**: Railway 支持 WebSocket，实时功能可用
4. **如果 Railway 失败**: 可以尝试 Vercel 或阿里云部署

## 📝 更新日志

### v2.0.0
- 支持 Railway 部署
- 支持 Vercel 部署
- 添加评委管理功能
- 添加辩论流程配置功能
- 添加 AI 内容管理功能
