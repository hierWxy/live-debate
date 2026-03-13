# 直播辩论互动平台

## 📌 基本信息

**项目名称**: 直播辩论互动平台

**项目描述**: 一个支持实时投票、弹幕互动、评委打分的直播辩论平台，包含微信小程序前端和后台管理系统。

## 🚀 演示地址

- **后台管理地址**: http://localhost:8082/admin
- **投票大屏地址**: http://localhost:8082/admin/vote-display.html
- **API 基础地址**: http://localhost:8082/api
- **WebSocket 地址**: ws://localhost:8082/ws

## 🧱 技术栈说明

### 前端技术栈 (Live-main)
| 技术 | 说明 |
|------|------|
| uni-app | 跨平台小程序开发框架 |
| Vue.js | 前端框架 |
| Lottie | 动画效果 |
| WebSocket | 实时通信 |

### 后端技术栈 (live-gateway-main)
| 技术 | 说明 |
|------|------|
| Node.js | 运行环境 |
| Express | Web 框架 |
| ws | WebSocket 服务 |
| JSON File Storage | 数据持久化 |

### Mock 数据生成方案
- **内置 JSON 文件存储**: 数据持久化到 `data/` 目录
- **运行时内存缓存**: 投票数据、直播状态等实时数据
- **UUID 生成**: 唯一标识符生成

### 部署平台与方式
- 本地开发环境运行
- 支持 PM2 进程管理
- 支持 Nginx 反向代理
- 支持 Vercel / Railway 云平台部署

## 🔗 项目结构与接口说明

### 整体项目结构

```
code1/
├── Live-main/                    # 前端项目（微信小程序）
│   ├── pages/                    # 页面目录
│   │   ├── index/               # 首页
│   │   ├── live-select/         # 直播选择页
│   │   └── home/                # 个人中心
│   ├── components/              # 公共组件
│   │   ├── IconFont/           # 图标组件
│   │   ├── LottieAnimation.vue # Lottie动画组件
│   │   └── PopDecoration.vue   # 弹窗装饰组件
│   ├── config/                  # 配置文件
│   │   ├── api-config.js       # API配置
│   │   ├── live-config.js      # 直播配置
│   │   ├── server-mode.js      # 服务器模式配置
│   │   └── performance-config.js # 性能配置
│   ├── utils/                   # 工具函数
│   │   ├── api-service.js      # API服务封装
│   │   ├── api-interceptor.js  # API拦截器
│   │   └── performance-monitor.js # 性能监控
│   ├── static/                  # 静态资源
│   │   ├── animations/         # Lottie动画文件
│   │   ├── iconfont/           # 图标字体
│   │   └── xiangsu/            # 像素风格图片
│   ├── admin/                   # 后台管理前端（备用）
│   ├── App.vue                  # 应用入口
│   ├── main.js                  # 主入口
│   ├── pages.json               # 页面配置
│   └── package.json             # 项目配置
│
└── live-gateway-main/           # 网关+后端合并项目
    ├── admin/                    # 后台管理前端
    │   ├── index.html           # 管理后台主页
    │   ├── vote-display.html    # 投票大屏
    │   ├── admin.js             # 主逻辑
    │   ├── admin-api.js         # API调用封装
    │   ├── admin-events.js      # 事件处理
    │   ├── judges-management.js # 评委管理模块
    │   ├── stream-management.js # 直播流管理
    │   ├── db.js                # 数据操作封装
    │   ├── styles.css           # 样式文件
    │   └── assets/              # 静态资源
    │       └── images/judges/   # 评委头像
    ├── data/                     # 数据存储目录
    │   ├── streams.json         # 直播流数据
    │   ├── debate.json          # 辩论主题数据
    │   ├── users.json           # 用户数据
    │   ├── judges.json          # 评委数据
    │   ├── debate-flow.json     # 辩论流程配置
    │   ├── ai-content.json      # AI内容数据
    │   ├── live-schedule.json   # 直播计划
    │   └── statistics.json      # 统计数据
    ├── static/                   # 静态资源
    │   ├── animations/          # Lottie动画
    │   ├── iconfont/            # 图标字体
    │   └── xiangsu/             # 像素风格图片
    ├── config/                   # 配置文件
    │   └── server-mode.node.js  # 服务器模式配置
    ├── gateway.js               # 主服务入口
    ├── package.json             # 项目配置
    └── README.md                # 项目说明
```

### 主要接口列表

#### 直播流管理 API
| 功能 | 方法 | 路径 | 描述 |
|------|------|------|------|
| 获取直播流列表 | GET | /api/v1/admin/streams | 返回所有直播流 |
| 添加直播流 | POST | /api/v1/admin/streams | 创建新直播流 |
| 删除直播流 | DELETE | /api/v1/admin/streams/:id | 删除指定直播流 |
| 启用直播流 | POST | /api/v1/admin/streams/:id/enable | 启用指定直播流 |

#### 直播控制 API
| 功能 | 方法 | 路径 | 描述 |
|------|------|------|------|
| 开始直播 | POST | /api/v1/admin/live/start | 开始指定直播流 |
| 停止直播 | POST | /api/v1/admin/live/stop | 停止当前直播 |
| 获取观众列表 | GET | /api/v1/admin/live/viewers | 返回在线观众 |
| 更新投票数据 | POST | /api/v1/admin/live/update-votes | 更新投票数 |
| 重置投票数据 | POST | /api/v1/admin/live/reset-votes | 重置投票 |

#### 数据概览 API
| 功能 | 方法 | 路径 | 描述 |
|------|------|------|------|
| 获取数据概览 | GET | /api/v1/admin/dashboard | 返回实时统计数据 |

#### 评委管理 API
| 功能 | 方法 | 路径 | 描述 |
|------|------|------|------|
| 获取评委列表 | GET | /api/v1/admin/judges | 返回指定流的评委 |
| 保存评委信息 | POST | /api/v1/admin/judges | 保存评委信息 |

#### 辩论流程 API
| 功能 | 方法 | 路径 | 描述 |
|------|------|------|------|
| 获取辩论流程 | GET | /api/admin/debate-flow | 返回流程配置 |
| 保存辩论流程 | POST | /api/admin/debate-flow | 保存流程配置 |

#### AI内容管理 API
| 功能 | 方法 | 路径 | 描述 |
|------|------|------|------|
| 获取AI内容列表 | GET | /api/v1/admin/ai-content/list | 返回AI内容列表 |
| 删除AI内容 | DELETE | /api/admin/ai/content/:id | 删除AI内容 |
| 删除AI评论 | DELETE | /api/v1/admin/ai-content/:contentId/comments/:commentId | 删除评论 |

#### 公开 API（小程序使用）
| 功能 | 方法 | 路径 | 描述 |
|------|------|------|------|
| 获取投票数据 | GET | /api/votes | 返回当前投票 |
| 获取辩论主题 | GET | /api/debate-topic | 返回辩论主题 |
| 用户投票 | POST | /api/user-vote | 用户投票 |
| 获取AI内容 | GET | /api/ai-content | 获取AI生成内容 |
| 微信登录 | POST | /api/wechat-login | 微信小程序登录 |

### WebSocket 事件

| 事件类型 | 方向 | 描述 |
|----------|------|------|
| connected | 服务端→客户端 | 连接成功确认 |
| votes-updated | 服务端→客户端 | 投票数据更新 |
| live_started | 服务端→客户端 | 直播开始 |
| live_stopped | 服务端→客户端 | 直播结束 |
| debate_flow_updated | 服务端→客户端 | 辩论流程更新 |
| judges_updated | 服务端→客户端 | 评委信息更新 |
| ping | 客户端→服务端 | 心跳检测 |
| pong | 服务端→客户端 | 心跳响应 |

### 数据结构示例

#### 直播流数据
```json
{
  "id": "stream-xxx",
  "name": "辩论直播间1",
  "url": "rtmp://xxx/live/stream1",
  "enabled": true,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### 投票数据
```json
{
  "leftVotes": 100,
  "rightVotes": 80,
  "leftPercentage": 56,
  "rightPercentage": 44
}
```

#### 辩论主题数据
```json
{
  "title": "如果有一个能一键消除痛苦的按钮，你会按吗？",
  "description": "这是一个关于痛苦、成长与人性选择的深度辩论",
  "leftPosition": "会按",
  "rightPosition": "不会按"
}
```

## 🧠 项目开发过程笔记

### 项目实现思路

1. **网关与后端合并**: 将后端服务完全集成到网关项目中，简化部署和维护
2. **文件存储方案**: 使用 JSON 文件存储数据，无需数据库依赖，便于演示和快速部署
3. **实时通信**: WebSocket 支持投票、弹幕等实时功能，实现即时数据同步
4. **模块化设计**: 前后端模块分离，便于维护和扩展
5. **跨平台支持**: 前端使用 uni-app 开发，可同时支持微信小程序和 H5

### 遇到的问题与解决方案

#### 问题1: 404 处理器位置错误
- **现象**: 所有 API 返回 404
- **原因**: 404 处理器定义在路由之前
- **解决**: 将 404 处理器移至文件末尾

#### 问题2: 代理配置拦截本地路由
- **现象**: 管理 API 被代理到后端
- **原因**: 代理配置未排除本地路由
- **解决**: 添加排除规则，优先匹配本地路由

#### 问题3: 重复路由定义
- **现象**: 辩论流程保存后无法获取
- **原因**: 存在两个同名路由，第一个被优先匹配
- **解决**: 删除重复的路由定义

#### 问题4: 前端函数未导出为全局
- **现象**: 删除后列表不刷新
- **原因**: `loadAIContentList` 未挂载到 window
- **解决**: 使用 `window.loadAIContentList` 导出

#### 问题5: API 路径不一致
- **现象**: 前端调用 API 返回 404
- **原因**: 前端调用的路径与后端定义不匹配
- **解决**: 统一 API 路径规范，前端使用 `/api/v1/admin/*` 格式

### 本地联调的经验

1. **启动顺序**: 直接启动网关服务(8082)即可
2. **端口配置**: 确保前端 `API_BASE_URL` 指向网关地址
3. **数据同步**: 修改数据后检查 `data/` 目录下的 JSON 文件
4. **WebSocket 测试**: 使用浏览器开发者工具的 Network 标签查看 WebSocket 连接

### 部署步骤与踩坑记录

#### 本地运行

```bash
# 1. 进入网关目录
cd live-gateway-main

# 2. 安装依赖
npm install

# 3. 启动服务
npm run dev

# 4. 访问后台管理
# http://localhost:8082/admin
```

#### 云服务器部署

```bash
# 1. 安装 PM2
npm install -g pm2

# 2. 启动服务
pm2 start gateway.js --name live-gateway

# 3. 查看日志
pm2 logs live-gateway

# 4. 配置 Nginx 反向代理
# 将 80 端口代理到 8082
```

#### Nginx 配置示例

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:8082;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 🧍 个人介绍

本项目是一个直播辩论互动平台的完整实现，包含：

- **前端**: 基于 uni-app 的微信小程序，支持跨平台
- **后端**: Node.js + Express，网关与后端合并运行
- **实时通信**: WebSocket 支持投票、弹幕等实时功能
- **后台管理**: 完整的管理后台，支持直播流管理、评委管理、辩论流程配置等

技术特点：
- 使用 JSON 文件存储，无需数据库依赖
- 模块化设计，易于扩展
- 支持实时数据同步
- 完整的 API 文档和接口规范

## ⚠️ 未实现功能说明

1. **微信登录**: 需要真实的微信 AppID 和 Secret，当前使用模拟登录
2. **字体文件**: 部分图标字体文件(.woff2, .ttf)缺失，不影响核心功能
3. **数据库**: 使用文件存储代替数据库，适合演示和小规模应用
4. **用户认证**: 后台管理未实现登录认证，生产环境需要添加

## 📦 快速开始

### 环境要求

- Node.js >= 14.0.0
- npm >= 6.0.0

### 安装运行

```bash
# 1. 进入网关目录
cd live-gateway-main

# 2. 安装依赖
npm install

# 3. 启动服务
npm run dev

# 4. 访问
# 后台管理: http://localhost:8082/admin
# 投票大屏: http://localhost:8082/admin/vote-display.html
```

### 前端开发

```bash
# 1. 进入前端目录
cd Live-main

# 2. 安装依赖
npm install

# 3. 开发模式（H5）
npm run dev:h5

# 4. 开发模式（微信小程序）
npm run dev:mp-weixin

# 5. 构建
npm run build:h5
npm run build:mp-weixin
```

## 📝 更新日志

### v2.0.0 (当前版本)
- 网关与后端合并运行
- 添加评委管理功能
- 添加辩论流程配置功能
- 添加 AI 内容管理功能
- 修复多个 API 路由问题
- 完善 README 文档

### v1.0.0
- 初始版本
- 基础直播流管理
- 投票功能
- WebSocket 实时通信
