## 1. Architecture Design
```mermaid
graph TB
    subgraph Frontend["Frontend (Next.js 15)"]
        Pages["Pages (App Router)"]
        Components["Reusable Components"]
        State["State Management (Zustand)"]
        UI["UI Components (shadcn/ui)"]
    end
    
    subgraph Data["Data Layer"]
        Mock["Mock Data"]
        API["API Service Wrappers"]
    end
    
    subgraph External["External Services (Future)"]
        Backend["Backend API"]
        Auth["Authentication"]
    end
    
    Pages --> Components
    Components --> UI
    Pages --> State
    State --> API
    API --> Mock
    API -.-> Backend
```

## 2. Technology Description
- **Frontend**: Next.js 15 + React 19 + TypeScript 5 + Tailwind CSS 4
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Icons**: lucide-react
- **Build Tool**: Next.js Built-in
- **Deployment**: Vercel / GitHub Pages

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 欢迎页 |
| /calendar | 日历首页 |
| /calendar/[date] | 日程详情页 |
| /tasks | 任务页 |
| /settings | 设置页 |

## 4. Data Model

### 4.1 Data Types
```typescript
interface Schedule {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  location?: string;
  description?: string;
  tag: 'work' | 'personal' | 'social' | 'custom';
  isAllDay: boolean;
  repeatRule?: string;
  reminder?: string;
}

interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  completed: boolean;
  linkedScheduleId?: string;
  notes?: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isPro: boolean;
}

interface Settings {
  showLunar: boolean;
  reminderEnabled: boolean;
  timezone: string;
  language: string;
}
```

### 4.2 Mock Data Structure
- mock/schedules.ts: 日程数据
- mock/tasks.ts: 任务数据
- mock/holidays.ts: 节假日数据

## 5. Project Structure
```
/workspace
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx           # 欢迎页
│   │   ├── calendar/
│   │   │   ├── page.tsx       # 日历页
│   │   │   └── [date]/
│   │   │       └── page.tsx   # 日程详情页
│   │   ├── tasks/
│   │   │   └── page.tsx       # 任务页
│   │   └── settings/
│   │       └── page.tsx       # 设置页
│   ├── components/            # 可复用组件
│   │   ├── ui/               # shadcn/ui 组件
│   │   ├── Calendar/
│   │   ├── Schedule/
│   │   ├── Task/
│   │   └── Layout/
│   ├── hooks/                 # 自定义 Hooks
│   ├── store/                 # Zustand Store
│   ├── utils/                 # 工具函数
│   ├── types/                 # TypeScript 类型
│   └── mock/                  # Mock 数据
├── public/                    # 静态资源
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 6. Key Implementation Points

### 6.1 Calendar Logic
- 月份生成算法
- 日期选择与高亮
- 多种视图切换 (月/周/日/日程)
- 农历显示逻辑

### 6.2 State Management
- 使用 Zustand 管理全局状态
- 日程、任务、设置状态分离
- 本地持久化存储

### 6.3 Responsive Design
- 移动端优先
- 使用 Tailwind 响应式断点
- 底部导航适配

### 6.4 Performance
- 组件懒加载
- 虚拟滚动 (长列表)
- 动画优化
