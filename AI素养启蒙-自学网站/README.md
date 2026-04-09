# AI素养启蒙计划 - 生产级学生自学平台

> 超越"我问你答"，学会用AI创造、研究、管理、自动化。

## 🌟 项目简介

这是一个面向12-13岁中学生的AI素养启蒙自学网站，采用现代化的Next.js技术栈开发。网站提供12周的完整AI学习课程，从AI小白到AI创造者的进阶路径。

### 核心特性

- 🎓 **完整课程体系**：12周课程，从入门到实战
- 🎮 **互动学习**：任务清单、进度追踪、完成标记
- 🎨 **精美设计**：暗色主题，流畅动画
- 📱 **响应式布局**：支持桌面、平板、手机
- ⚡ **高性能**：静态导出，快速加载
- 🔒 **数据持久化**：本地存储学习进度

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Next.js 15 + React 19 |
| 语言 | TypeScript 5 |
| 样式 | Tailwind CSS 3 |
| 动画 | Framer Motion |
| 图标 | Lucide React |
| 状态管理 | Zustand + LocalStorage |

## 📁 项目结构

```
AI素养启蒙-自学网站/
├── my-app/                    # Next.js 生产级项目
│   ├── app/                   # App Router
│   │   ├── layout.tsx         # 根布局
│   │   ├── page.tsx           # 首页
│   │   ├── syllabus/          # 课程目录
│   │   ├── lesson/[id]/       # 课程详情
│   │   ├── tools/             # 工具箱
│   │   └── resources/         # 资源页面
│   ├── components/            # React组件
│   │   ├── layout/            # 布局组件
│   │   └── lesson/            # 课程组件
│   ├── hooks/                 # 自定义Hooks
│   │   └── useProgress.ts     # 学习进度管理
│   ├── lib/                   # 工具函数和数据
│   │   ├── types/             # TypeScript类型
│   │   ├── data/              # 课程/工具数据
│   │   └── utils.ts           # 工具函数
│   ├── package.json           # 依赖配置
│   ├── tsconfig.json          # TS配置
│   ├── next.config.js         # Next配置
│   └── tailwind.config.ts     # Tailwind配置
├── lib/                       # 共享数据（根目录）
│   ├── types/
│   ├── data/
│   │   ├── lessons.ts         # 课程数据（1-4课完整）
│   │   └── tools.ts           # 工具数据
│   └── utils.ts               # 工具函数
├── docs/                      # 文档
│   ├── architecture.md        # 架构文档
│   └── DEVELOPMENT_GUIDE.md   # 开发指南
├── index.html                 # 原版HTML（参考）
├── lesson1.html               # 原版第1课
├── lesson2.html               # 原版第2课
└── production-pipeline.sh     # 自动流水线脚本
```

## 🚀 快速开始

### 1. 安装依赖

```bash
cd my-app
npm install
```

### 2. 开发模式

```bash
npm run dev
# 访问 http://localhost:3000
```

### 3. 构建生产版本

```bash
npm run build
# 输出到 dist/ 目录
```

### 4. 部署

```bash
# 部署到Vercel
vercel --prod

# 或部署到Netlify
netlify deploy --prod --dir=dist
```

## 📚 课程内容

### 第一阶段：破茧（第1-4周）
- ✅ **第1周**：AI不只是聊天——看见更多可能
- ✅ **第2周**：Vibe Coding初体验——让代码为你跳舞
- ✅ **第3周**：Deep Research——AI是你的研究搭档
- ✅ **第4周**：知识库魔法——打造你的第二大脑

### 第二阶段：进阶（第5-8周）
- ⏳ **第5周**：Prompt工程——与AI对话的艺术
- ⏳ **第6周**：AI Agent——让AI为你工作
- ⏳ **第7周**：多媒体创作——AI是创意放大器
- ⏳ **第8周**：AI伦理与安全——聪明地保护自己

### 第三阶段：实战（第9-12周）
- ⏳ **第9周**：项目启动——选题与组队
- ⏳ **第10周**：项目执行——开发与迭代
- ⏳ **第11周**：项目冲刺——完善与准备展示
- ⏳ **第12周**：项目展示会——成果与反思

## 🎯 功能清单

### 已实现
- [x] 响应式导航栏（桌面+移动端）
- [x] 首页Hero区块和特性展示
- [x] 三阶段学习路径展示
- [x] 课程列表页（筛选+进度）
- [x] 课程详情页（动态路由）
- [x] 学习进度追踪（localStorage）
- [x] 任务清单勾选
- [x] 完成状态标记
- [x] 工具箱页面
- [x] 资源页面

### 待实现
- [ ] 测验系统
- [ ] 代码演练场
- [ ] AI对话模拟器
- [ ] 笔记功能
- [ ] PWA支持
- [ ] 离线访问
- [ ] 深色/浅色主题切换

## 🎨 设计系统

### 颜色
- Primary: `#6366f1` (Indigo)
- Secondary: `#ec4899` (Pink)
- Accent: `#06b6d4` (Cyan)
- Success: `#22c55e` (Green)
- Background: `#0f172a` (Dark Slate)

### 字体
- 主字体: Noto Sans SC

### 响应式断点
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px

## 📖 使用说明

### 学生使用
1. 打开网站首页
2. 浏览课程目录，选择感兴趣的课程
3. 进入课程详情页，按步骤学习
4. 完成任务后勾选任务清单
5. 学习完成后点击"标记为已完成"
6. 进度会自动保存到本地

### 进度管理
- 学习进度自动保存到浏览器本地存储
- 支持导出进度备份
- 支持导入进度恢复

## 🔧 开发指南

### 添加新课程
1. 在 `lib/data/lessons.ts` 中添加课程数据
2. 按照 `Lesson` 类型定义填写课程信息
3. 课程页面会自动渲染

### 修改样式
- 全局样式：`my-app/app/globals.css`
- Tailwind配置：`my-app/tailwind.config.ts`
- 组件样式：各组件文件内

## 📄 许可证

MIT License

## 🙏 致谢

- 课程内容参考：AI素养启蒙计划教案
- UI设计：基于原HTML版本升级
- 图标：Lucide Icons
- 字体：Google Fonts (Noto Sans SC)

---

**创建日期**：2026年4月8日  
**版本**：v1.0.0  
**适用对象**：12-13岁中学生  
**学习目标**：AI素养启蒙
