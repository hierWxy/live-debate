# 直播辩论互动平台

## 📌 基本信息

**项目名称**: 直播辩论互动平台

**项目描述**: 一个支持实时投票、弹幕互动、评委打分的直播辩论平台，包含微信小程序前端和后台管理系统。

## 🚀 演示地址

- **后台管理地址**: http://localhost:8082/admin
- **投票大屏地址**: http://localhost:8082/admin/vote-display.html
- **API 基础地址**: http://localhost:8082/api

## 🧱 技术栈说明

### 后端技术栈
| 技术 | 说明 |
|------|------|
| Node.js | 运行环境 |
| Express | Web 框架 |
| JSON File Storage | 数据持久化 |

### Mock 数据生成方案
- **内置 JSON 文件存储**: 数据持久化到 `data/` 目录
- **运行时内存缓存**: 投票数据、直播状态等实时数据

### 部署平台与方式
- 支持 Vercel 部署（推荐）
- 支持 Railway 部署
- 支持阿里云/腾讯云服务器部署

## 🔗 项目结构与接口说明

### 目录结构

```
gateway/
├── admin/                    # 后台管理前端
│   ├── index.html           # 管理后台主页
│   ├── vote-display.html    # 投票大屏
│   ├── admin.js             # 主逻辑
│   ├── admin-api.js         # API调用封装
│   ├── admin-events.js      # 事件处理
│   ├── judges-management.js # 评委管理模块
│   ├── stream-management.js # 直播流管理
│   ├── db.js                # 数据操作封装
│   └── styles.css           # 样式文件
├── api/                      # Vercel API 入口
│   └── index.js             # Serverless 函数
├── data/                     # 数据存储目录
│   ├── streams.json         # 直播流数据
│   ├── debate.json          # 辩论主题数据
│   ├── judges.json          # 评委数据
│   └── ...
├── static/                   # 静态资源
├── vercel.json              # Vercel 配置
├── package.json             # 项目配置
└── README.md                # 项目说明
```

### 主要接口列表

| 功能 | 方法 | 路径 | 描述 |
|------|------|------|------|
| 获取直播流列表 | GET | /api/v1/admin/streams | 返回所有直播流 |
| 添加直播流 | POST | /api/v1/admin/streams | 创建新直播流 |
| 删除直播流 | DELETE | /api/v1/admin/streams/:id | 删除指定直播流 |
| 获取数据概览 | GET | /api/v1/admin/dashboard | 返回实时统计数据 |
| 获取评委列表 | GET | /api/v1/admin/judges | 返回指定流的评委 |
| 保存评委信息 | POST | /api/v1/admin/judges | 保存评委信息 |
| 获取辩论流程 | GET | /api/admin/debate-flow | 返回流程配置 |
| 保存辩论流程 | POST | /api/admin/debate-flow | 保存流程配置 |
| 获取AI内容列表 | GET | /api/v1/admin/ai-content/list | 返回AI内容列表 |
| 删除AI内容 | DELETE | /api/admin/ai/content/:id | 删除AI内容 |
| 获取投票数据 | GET | /api/votes | 返回当前投票 |
| 获取辩论主题 | GET | /api/debate-topic | 返回辩论主题 |

## 📦 快速开始

### 本地运行

```bash
# 1. 进入项目目录
cd gateway

# 2. 安装依赖
npm install

# 3. 启动服务
npm start

# 4. 访问
# 后台管理: http://localhost:8082/admin
```

## 🚀 Vercel 部署步骤

### 步骤1：创建 GitHub 仓库

1. 访问 https://github.com 登录账号
2. 点击右上角 `+` → `New repository`
3. 仓库名称：`live-debate-platform`
4. 选择 `Public`（公开）
5. 点击 `Create repository`

### 步骤2：上传代码到 GitHub

```bash
# 进入项目目录
cd f:\桌面\code1\gateway

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "初始化项目"

# 关联远程仓库（替换成你的用户名）
git remote add origin https://github.com/你的用户名/live-debate-platform.git

# 设置主分支
git branch -M main

# 推送
git push -u origin main
```

### 步骤3：在 Vercel 部署

1. 访问 https://vercel.com/
2. 点击 `Sign Up` → 选择 `Continue with GitHub`
3. 授权 GitHub
4. 点击 `Add New...` → `Project`
5. 选择你的仓库 `live-debate-platform`
6. 点击 `Deploy`
7. 等待部署完成（约1-2分钟）

### 步骤4：获取访问地址

部署完成后，Vercel 会分配一个域名：
```
https://live-debate-platform.vercel.app
```

访问 `https://你的域名/admin` 即可看到管理后台。

## ⚠️ 注意事项

1. **WebSocket 限制**: Vercel 免费版不支持 WebSocket，实时功能可能受限
2. **数据持久化**: Vercel 是 Serverless，数据存储在内存中，重启后会丢失
3. **如需完整功能**: 建议使用 Railway 或阿里云/腾讯云服务器部署

## 🧍 个人介绍

本项目是一个直播辩论互动平台的完整实现，采用 Node.js + Express 框架开发，实现了直播流管理、投票系统、评委管理、辩论流程配置等核心功能。使用 JSON 文件存储简化部署，适合演示和小规模应用。

## 📝 更新日志

### v2.0.0 (当前版本)
- 支持 Vercel 部署
- 添加评委管理功能
- 添加辩论流程配置功能
- 添加 AI 内容管理功能
- 完善 README 文档
