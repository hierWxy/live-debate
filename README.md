# 直播辩论互动平台

## 📌 基本信息

**项目名称**: 直播辩论互动平台

**项目描述**: 一个支持实时投票、弹幕互动、评委打分的直播辩论平台，包含微信小程序前端和后台管理系统。

## 🚀 演示地址

## 云平台部署

- **前端访问地址**: <https://web-production-1b017.up.railway.app/admin>

## 🧱 技术栈说明

### *后端技术栈*

| 技术      | 说明           |
| ------- | ------------ |
| Node.js | 运行环境         |
| Express | Web 框架       |
| ws      | WebSocket 服务 |

### *Mock 数据生成方案*

- **JSON 文件存储**: 数据持久化到 `data/` 目录
- **运行时内存缓存**: 投票数据、直播状态等实时数据
- **模拟数据生成器**: 定时生成模拟投票和 AI 内容
- **定时任务**: 直播计划定时检查

### *部署平台与方式*

-  Railway 云平台部署

***

## 🔗 项目结构与接口说明

### *后端目录结构*

```
gateway/
├── gateway.js                 # 主服务（包含所有路由
├── config/
│   └── server-mode.node.js # 服务器模式配置
├── admin/                   # 后台管理
│   ├── index.html         # 管理后台首页
│   ├── vote-display.html  # 投票大屏
│   ├── admin.js           # 管理后台主逻辑
│   ├── admin-api.js       # API 调用
│   ├── admin-events.js  # 事件处理
│   └── styles.css       # 样式文件
├── data/                    # 数据文件
│   ├── streams.json       # 直播流数据
│   ├── users.json         # 用户数据
│   ├── debate.json        # 辩论数据
│   ├── judges.json        # 评委数据
│   └── ...
└── static/                  # 静态资源
    ├── animations/       # Lottie 动画
    ├── iconfont/         # 图标资源
    └── home/             # 首页资源
```

### *主要接口列表*

| 功能              | 方法     | 路径                                | 描述         |
| --------------- | ------ | --------------------------------- | ---------- |
| 获取直播流列表         | GET    | /api/v1/admin/streams             | 返回所有直播流    |
| 添加直播流           | POST   | /api/v1/admin/streams             | 创建新的直播流    |
| 删除直播流           | DELETE | /api/v1/admin/streams/:id         | 删除指定直播流    |
| 获取 Dashboard 数据 | GET    | /api/v1/admin/dashboard           | 获取统计概览     |
| 获取指定流 Dashboard | GET    | /api/v1/admin/dashboard/:streamId | 获取指定流的统计   |
| 获取辩论话题          | GET    | /api/debate-topic                 | 获取当前辩论话题   |
| 获取投票数据          | GET    | /api/votes                        | 获取实时投票数据   |
| 更新投票            | POST   | /api/v1/admin/votes               | 更新投票数据     |
| 重置投票            | POST   | /api/v1/admin/votes/reset         | 重置投票数据     |
| 获取辩论流程          | GET    | /api/v1/admin/debate-flow         | 获取辩论流程配置   |
| 保存辩论流程          | POST   | /api/v1/admin/debate-flow         | 保存辩论流程配置   |
| 获取 AI 内容列表      | GET    | /api/v1/admin/ai-content/list     | 获取 AI 内容列表 |
| 删除 AI 内容        | DELETE | /api/v1/admin/ai-content/:id      | 删除指定 AI 内容 |
| 获取用户列表          | GET    | /api/admin/users                  | 获取用户列表     |
| 获取统计摘要          | GET    | /api/admin/statistics/summary     | 获取统计摘要     |
| 获取直播状态          | GET    | /api/admin/live/status            | 获取直播状态     |
| 开始直播            | POST   | /api/v1/admin/live/start          | 开始直播       |
| 停止直播            | POST   | /api/v1/admin/live/stop           | 停止直播       |

### *返回格式示例*

```json
{
  "success": true,
  "data": {
    "id": "xxx",
    "title": "xxx"
  },
  "message": "操作成功",
  "timestamp": 1234567890
}
```

### *未实现功能*

获取评委列表、保存评委信息、启动AI识别、关闭AI识别

## 🧠 项目开发过程笔记

### *项目实现思路*

1. **架构设计**: 采用前后端分离架构，网关层提供 REST API 和 WebSocket 服务
2. **数据持久化**: 使用 JSON 文件存储，简单易用，适合演示和小规模应用
3. **实时通信**: 使用 WebSocket 实现投票和弹幕实时推送
4. **模拟数据**: 内置模拟数据生成器，定时生成模拟数据

### *遇到的问题与解决方案*

| 问题                            | 解决方案                                        |
| ----------------------------- | ------------------------------------------- |
| Railway 部署时代理到 localhost:8080 | 检查 BACKEND\_SERVER\_URL，只有当值以 http 开头时才启用代理 |
| 前端硬编码 localhost:8082，云平台无法访问  | 自动检测 window\.location.origin，适配任何域名         |
| 访问根路径 404                     | 添加默认路由，重定向到 /admin                          |

### *本地联调的经验*

1. 从简到繁 ：先测试最简单的 GET 接口，再测试复杂的 POST
2. 查看日志 ：服务端和浏览器控制台的日志是最好帮手
3. 分段测试 ：不要一次性测试多个功能，一个一个来

### *部署步骤与踩坑记录*

### Railway 部署

### 第一步：创建两个 GitHub 仓库

1. 仓库1 : live-debate-gateway - 上传 gateway/ 文件夹内容
2. 仓库2 : live-debate-frontend - 上传 frontend/ 文件夹内容

### 第二步：Railway 部署 gateway

1. 登录 <https://railway.app>
2. 新建项目 → Deploy from GitHub repo
3. 选择 live-debate-gateway 仓库
4. 添加环境变量：
   - PORT = 8082
   - NODE\_VERSION = 18
5. 部署后获得网关地址： <https://xxx.up.railway.app>

### 第三步：Railway 部署 frontend

1. 新建项目 → Deploy from GitHub repo
2. 选择 live-debate-frontend 仓库
3. 添加环境变量：
   - PORT = 8081
   - NODE\_VERSION = 18
   - BACKEND\_SERVER\_URL = <https://你的gateway地址> （如 <https://xxx.up.railway.app> ）
   - PRIORITIZE\_BACKEND\_SERVER = true

### *踩坑记录*

1. **首次部署失败**: 因为上传了多个项目文件夹，Railway 无法识别
   - **解决方案**: 将gateway和fronted文件夹分开上传
2. **前端 API 请求失败**: 硬编码 localhost
   - **解决方案**: 自动检测当前域名

### *扩展性*

- 支持配置代理到真实后端
- 可接入 MySQL 数据库
- 支持微服务架构演进

## 🧍 个人介绍

### 技术背景

- **主语言**: Java
- **擅长方向**:
  - 后端开发
  - 小程序开发
- **学习目标**: 持续学习全栈开发，提升架构设计能力，争取能够独立开发小程序

