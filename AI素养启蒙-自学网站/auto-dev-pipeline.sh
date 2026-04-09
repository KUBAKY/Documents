#!/bin/bash
set -e

echo "🚀 启动自动开发流水线..."
echo "目标：将AI素养启蒙网站开发为生产级别"
echo ""

# 步骤1: 分析现有代码
echo "📊 步骤1: 分析现有代码结构..."
LINE_COUNT_INDEX=$(wc -l < index.html)
LINE_COUNT_LESSON1=$(wc -l < lesson1.html)
echo "  - index.html: $LINE_COUNT_INDEX 行"
echo "  - lesson1.html: $LINE_COUNT_LESSON1 行"
echo "  - 目标：创建 lesson2-12.html"
echo ""

# 步骤2: 创建必要的目录结构
echo "📁 步骤2: 创建目录结构..."
mkdir -p data
mkdir -p js
mkdir -p css
mkdir -p assets/images
echo "  ✓ 目录结构已创建"
echo ""

# 步骤3: 创建课程数据文件
echo "📋 步骤3: 创建课程数据..."
cat > data/lessons.json << 'JSONEOF'
{
  "lessons": [
    {"id": 1, "title": "AI不只是聊天", "subtitle": "看见更多可能", "phase": 1, "duration": "90分钟", "difficulty": "入门", "keywords": ["AI入门", "AI应用", "AI音乐", "AI画画", "AI编程"]},
    {"id": 2, "title": "Vibe Coding初体验", "subtitle": "让代码为你跳舞", "phase": 1, "duration": "90分钟", "difficulty": "入门", "keywords": ["编程入门", "Trae", "Cursor", "AI编程", "零基础编程"]},
    {"id": 3, "title": "Deep Research", "subtitle": "AI是你的研究搭档", "phase": 1, "duration": "90分钟", "difficulty": "入门", "keywords": ["AI搜索", "Perplexity", "研究技巧", "批判性思维"]},
    {"id": 4, "title": "知识库魔法", "subtitle": "打造你的第二大脑", "phase": 1, "duration": "90分钟", "difficulty": "入门", "keywords": ["知识管理", "笔记", "ima.copilot", "第二大脑"]},
    {"id": 5, "title": "Prompt工程", "subtitle": "与AI对话的艺术", "phase": 2, "duration": "90分钟", "difficulty": "进阶", "keywords": ["提示词", "Prompt技巧", "AI对话"]},
    {"id": 6, "title": "AI Agent", "subtitle": "让AI为你工作", "phase": 2, "duration": "90分钟", "difficulty": "进阶", "keywords": ["Agent", "自动化", "Coze", "扣子"]},
    {"id": 7, "title": "多媒体创作", "subtitle": "AI是创意放大器", "phase": 2, "duration": "120分钟", "difficulty": "进阶", "keywords": ["AI绘画", "AI音乐", "AI视频", "即梦", "可灵", "Suno"]},
    {"id": 8, "title": "AI伦理与安全", "subtitle": "聪明地保护自己", "phase": 2, "duration": "90分钟", "difficulty": "进阶", "keywords": ["AI伦理", "隐私保护", "信息安全", "批判性思维"]},
    {"id": 9, "title": "项目启动", "subtitle": "选题与规划", "phase": 3, "duration": "120分钟", "difficulty": "实战", "keywords": ["项目管理", "团队协作", "选题"]},
    {"id": 10, "title": "项目执行", "subtitle": "开发与迭代", "phase": 3, "duration": "120分钟", "difficulty": "实战", "keywords": ["项目开发", "迭代", "问题解决"]},
    {"id": 11, "title": "项目冲刺", "subtitle": "完善与准备展示", "phase": 3, "duration": "120分钟", "difficulty": "实战", "keywords": ["项目完善", "演示准备"]},
    {"id": 12, "title": "项目展示会", "subtitle": "成果与反思", "phase": 3, "duration": "120分钟", "difficulty": "实战", "keywords": ["项目展示", "成果分享", "反思"], "isFinal": true}
  ],
  "phases": [
    {"id": 1, "name": "破茧", "description": "从'会用'到'会玩'", "weeks": "第1-4周"},
    {"id": 2, "name": "进阶", "description": "从'使用者'到'设计者'", "weeks": "第5-8周"},
    {"id": 3, "name": "实战", "description": "项目制学习", "weeks": "第9-12周"}
  ]
}
JSONEOF
echo "  ✓ 课程数据已创建 (data/lessons.json)"
echo ""

echo "✅ 流水线初始化完成！"
echo "课程总数: 12"
echo "阶段数: 3"
echo ""
echo "接下来将自动创建各课程页面..."
