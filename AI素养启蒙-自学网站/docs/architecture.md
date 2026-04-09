# AI素养启蒙网站 - 技术架构文档

## 1. 技术栈选择

### 核心框架
- **Next.js 15** - React全栈框架，支持App Router
- **React 19** - 最新React版本，支持Suspense和Transitions
- **TypeScript** - 类型安全，提升开发体验

### UI/样式
- **Tailwind CSS 4** - 原子化CSS，快速开发
- **shadcn/ui** - 高质量React组件库
- **Framer Motion** - 流畅动画效果
- **Lucide React** - 现代化图标库

### 状态管理
- **Zustand** - 轻量级状态管理
- **LocalStorage** - 本地数据持久化

### 开发工具
- **ESLint** - 代码质量检查
- **Prettier** - 代码格式化
- **TypeScript** - 类型检查

## 2. 项目结构

```
my-app/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # 根布局
│   ├── page.tsx             # 首页
│   ├── globals.css          # 全局样式
│   ├── syllabus/            # 课程目录页
│   │   └── page.tsx
│   ├── lesson/[id]/         # 课程详情页（动态路由）
│   │   └── page.tsx
│   ├── tools/               # 工具箱页面
│   │   └── page.tsx
│   └── resources/           # 资源页面
│       └── page.tsx
├── components/              # React组件
│   ├── ui/                  # 基础UI组件
│   ├── layout/              # 布局组件
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── lesson/              # 课程相关组件
│   │   ├── LessonCard.tsx
│   │   ├── LessonList.tsx
│   │   ├── PhaseSection.tsx
│   │   ├── VideoEmbed.tsx
│   │   ├── TaskBox.tsx
│   │   ├── TipBox.tsx
│   │   └── CodeBlock.tsx
│   └── interactive/         # 互动组件
│       ├── QuizComponent.tsx
│       ├── Checklist.tsx
│       ├── ProgressTracker.tsx
│       └── CompleteButton.tsx
├── hooks/                   # 自定义Hooks
│   ├── useProgress.ts       # 学习进度管理
│   └── useLocalStorage.ts   # 本地存储封装
├── lib/                     # 工具函数和数据
│   ├── utils.ts             # 通用工具函数
│   ├── data/
│   │   ├── lessons.ts       # 课程数据
│   │   ├── tools.ts         # 工具数据
│   │   └── resources.ts     # 资源数据
│   └── types/
│       └── index.ts         # TypeScript类型定义
├── public/                  # 静态资源
│   └── images/
├── next.config.js           # Next.js配置
├── tailwind.config.ts       # Tailwind配置
├── tsconfig.json            # TypeScript配置
└── package.json             # 项目依赖
```

## 3. 数据流设计

### 学习进度状态流
```
User Action → Zustand Store → LocalStorage → UI Update
     ↑                                               ↓
     └────────────── Persistence ────────────────────┘
```

### 课程数据流
```
lessons.ts (Static Data) → Components → Render
                                ↓
                         User Interaction
                                ↓
                    Progress Update (Zustand)
```

## 4. 核心功能模块

### 4.1 学习进度系统
- **进度追踪**: 记录每节课完成状态
- **数据统计**: 完成率、连续学习天数
- **持久化**: localStorage自动保存
- **导出导入**: 支持进度备份

### 4.2 课程内容系统
- **动态路由**: /lesson/[id] 访问不同课程
- **Markdown渲染**: 支持富文本内容
- **多媒体嵌入**: 视频、代码块、交互组件
- **任务清单**: 可勾选的任务列表

### 4.3 互动学习组件
- **测验系统**: 单选、多选、填空题
- **代码演练**: 嵌入式代码编辑器
- **AI对话模拟**: 模拟与AI对话的场景
- **笔记功能**: 课程笔记本地保存

## 5. 部署架构

### 静态导出
- 使用 `output: 'export'` 生成静态文件
- 部署到 Vercel / Netlify / GitHub Pages
- CDN加速，全球访问

### SEO优化
- Next.js Metadata API
- 自动生成sitemap
- robots.txt配置
- 结构化数据标记

## 6. 性能优化策略

### 构建优化
- 代码分割（Code Splitting）
- Tree Shaking
- 图片优化（next/image）
- 字体优化（next/font）

### 运行时优化
- 组件懒加载
- 图片懒加载
- 缓存策略
- 预加载关键资源

## 7. 无障碍访问

### WCAG 2.1 AA标准
- 语义化HTML
- ARIA标签
- 键盘导航
- 高对比度支持
- 屏幕阅读器友好

## 8. 安全考虑

- XSS防护（React自动转义）
- CSRF防护（静态站点天然免疫）
- 内容安全策略（CSP）
- 依赖安全审计
