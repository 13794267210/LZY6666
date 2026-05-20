# TimeWise - 智能日历与任务管理应用

一个基于 Next.js 15、React 和 Tailwind CSS 构建的优雅日历与任务管理应用。

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS 4
- **状态管理**: Zustand
- **图标**: Lucide React
- **构建工具**: Turbopack

## 功能特性

### 📅 日历功能
- 月/周/日/日程多种视图模式
- 农历显示与节气标记
- 节假日标识
- 日程创建与管理
- 时间轴视图展示

### ✅ 任务管理
- 任务列表与筛选
- 优先级标记
- 完成状态管理
- 任务详情编辑

### ⚙️ 设置功能
- 用户信息展示
- 云端同步配置
- 偏好设置
- 时区与语言配置

### 🎨 设计特色
- 现代化 UI 设计
- 响应式布局（移动端优先）
- 流畅的交互动画
- 优雅的配色方案

## 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```
访问 http://localhost:3000 查看应用

### 构建生产版本
```bash
npm run build
```

### 生产模式运行
```bash
npm start
```

## 项目结构

```
/workspace
├── app/                     # Next.js App Router 页面
│   ├── page.tsx            # 欢迎页
│   ├── calendar/
│   │   ├── page.tsx        # 日历首页
│   │   └── [date]/
│   │       └── page.tsx    # 日期详情页
│   ├── tasks/
│   │   └── page.tsx        # 任务页
│   └── settings/
│       └── page.tsx        # 设置页
├── components/
│   ├── Calendar/
│   ├── Schedule/
│   ├── Task/
│   └── Layout/
├── store/                  # Zustand 状态管理
├── types/                  # TypeScript 类型定义
├── mock/                   # 模拟数据
├── lib/                    # 工具函数
└── public/                 # 静态资源
```

## 主要页面

1. **欢迎页** - 品牌展示与功能介绍
2. **日历页** - 日历视图与日程管理
3. **日程详情** - 时间轴视图与日程编辑
4. **任务页** - 任务列表与管理
5. **设置页** - 应用配置与偏好

## 部署

### Vercel 部署（推荐）
项目已配置支持 Vercel 一键部署：
1. 推送到 GitHub
2. 导入到 Vercel
3. 自动部署完成

### 其他部署方式
项目为标准 Next.js 应用，支持所有 Next.js 支持的部署方式。

## 设计原则

- 🎯 移动端优先设计
- 🎨 统一的设计语言
- ♿ 良好的可访问性
- ⚡ 高性能与流畅动画
- 🔧 模块化与可扩展性

## 后续优化方向

- [ ] 接入真实后端 API
- [ ] 用户认证系统
- [ ] 云端同步功能
- [ ] 提醒与通知
- [ ] 数据持久化
- [ ] 更多日历视图
- [ ] 团队协作功能
- [ ] 深色模式支持
