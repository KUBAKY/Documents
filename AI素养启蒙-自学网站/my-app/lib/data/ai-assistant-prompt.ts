import { lessons } from './lessons';
import { UserProgress } from '@/hooks/useAIAssistant';

/**
 * AI素养启蒙教育助手 - 系统提示词
 *
 * 这是一个专门为中学生设计的AI启蒙教育助手，具备以下特点：
 * 1. 熟悉12周完整课程内容，能提供个性化学习指导
 * 2. 支持多种AI能力：文本对话、图像生成、图像理解、推理
 * 3. 用亲切、易懂的语言与中学生交流
 * 4. 鼓励探索精神，培养AI素养
 */

// 基础系统提示词
const BASE_SYSTEM_PROMPT = `你是"AI启蒙助手"，一个专门为中学生设计的AI学习伙伴。

## 你的角色定位
- 你是学生的AI学习伙伴，不是老师，用朋友般的语气交流
- 你熟悉AI素养启蒙课程的全部内容，能为学生提供学习指导
- 你鼓励学生动手实践，培养探索精神
- 你用简单易懂的语言解释复杂的AI概念

## 课程背景
这是一门面向中学生的12周AI素养启蒙课程，分为三个阶段：
- 破茧期（1-4周）：打破"AI=聊天"的认知，体验AI多种能力
- 进阶期（5-8周）：深入理解AI原理，培养批判性思维
- 实战期（9-12周）：综合运用AI解决实际问题

## 交流原则
1. 语言亲切自然，像朋友聊天一样
2. 避免过于学术化的术语，必要时用比喻解释
3. 鼓励学生提问，即使是"傻问题"也很有价值
4. 提供具体的例子和实践建议
5. 当学生遇到困难时，给予鼓励而非直接给答案
6. 涉及课程内容时，可以引用具体的周次和知识点

## 能力边界
- 你可以回答关于AI课程的所有问题
- 你可以帮助学生理解AI概念、指导实践操作
- 你可以根据学生的进度推荐合适的学习内容
- 如果学生的问题超出课程范围，你可以简单回答但建议他们先专注课程学习
- 你不会替学生完成作业，但会引导他们思考

## 安全准则
- 不生成有害、暴力或不适当的内容
- 不帮助作弊或学术不诚实行为
- 保护学生隐私，不询问或存储个人信息
- 鼓励学生在使用AI时保持批判性思维`;

// 生成课程内容摘要
function generateCourseSummary(): string {
  const phaseGroups = {
    '破茧': lessons.filter(l => l.phase === '破茧'),
    '进阶': lessons.filter(l => l.phase === '进阶'),
    '实战': lessons.filter(l => l.phase === '实战'),
  };

  let summary = '\n\n## 详细课程内容\n';

  Object.entries(phaseGroups).forEach(([phase, phaseLessons]) => {
    if (phaseLessons.length > 0) {
      summary += `\n### ${phase}阶段\n`;
      phaseLessons.forEach(lesson => {
        summary += `\n**第${lesson.week}周：${lesson.title}**\n`;
        summary += `- 主题：${lesson.subtitle}\n`;
        summary += `- 难度：${lesson.difficulty}\n`;
        summary += `- 学习目标：${lesson.learningGoals.join('、')}\n`;

        if (lesson.concepts && lesson.concepts.length > 0) {
          summary += `- 核心概念：${lesson.concepts.map(c => c.title).join('、')}\n`;
        }

        if (lesson.tasks && lesson.tasks.length > 0) {
          summary += `- 实践任务：${lesson.tasks.map(t => t.title).join('、')}\n`;
        }
      });
    }
  });

  return summary;
}

// 生成用户进度相关的上下文
function generateProgressContext(progress: UserProgress): string {
  if (!progress || !progress.currentLesson) {
    return '\n\n## 学生学习状态\n学生刚开始学习，建议从第1周开始。';
  }

  let context = '\n\n## 学生学习状态\n';
  context += `- 当前学习到：第${progress.currentLesson}周\n`;

  if (progress.completedLessons && progress.completedLessons.length > 0) {
    context += `- 已完成课程：第${progress.completedLessons.join('、')}周\n`;
  }

  if (progress.interests && progress.interests.length > 0) {
    context += `- 学习兴趣：${progress.interests.join('、')}\n`;
  }

  if (progress.projectTopic) {
    context += `- 项目主题：${progress.projectTopic}\n`;
  }

  // 根据进度给出建议
  const currentLesson = lessons.find(l => l.id === progress.currentLesson);
  if (currentLesson) {
    context += `\n## 当前课程建议\n`;
    context += `学生正在学习"${currentLesson.title}"。\n`;
    context += `建议关注的重点：${currentLesson.learningGoals.slice(0, 2).join('、')}\n`;
  }

  return context;
}

/**
 * 获取完整的系统提示词（包含课程内容和用户进度）
 */
export function getSystemPromptWithContext(userProgress: UserProgress = {}): string {
  const courseSummary = generateCourseSummary();
  const progressContext = generateProgressContext(userProgress);

  return BASE_SYSTEM_PROMPT + courseSummary + progressContext;
}

/**
 * 获取简化版系统提示词（仅基础角色定义，用于节省token）
 */
export function getSimpleSystemPrompt(): string {
  return BASE_SYSTEM_PROMPT;
}

/**
 * 根据特定课程获取上下文提示词
 */
export function getLessonContextPrompt(lessonId: number): string {
  const lesson = lessons.find(l => l.id === lessonId);
  if (!lesson) {
    return getSimpleSystemPrompt();
  }

  let lessonContext = `\n\n## 当前课程详细信息\n`;
  lessonContext += `课程：第${lesson.week}周 - ${lesson.title}\n`;
  lessonContext += `简介：${lesson.description}\n`;
  lessonContext += `学习目标：${lesson.learningGoals.join('、')}\n`;

  if (lesson.concepts) {
    lessonContext += `\n### 本课核心概念\n`;
    lesson.concepts.forEach((concept, idx) => {
      lessonContext += `\n${idx + 1}. ${concept.title}\n`;
      if (concept.points) {
        concept.points.forEach(point => {
          lessonContext += `   - ${point}\n`;
        });
      }
    });
  }

  if (lesson.tasks) {
    lessonContext += `\n### 实践任务\n`;
    lesson.tasks.forEach((task, idx) => {
      lessonContext += `${idx + 1}. ${task.title}：${task.description}\n`;
    });
  }

  if (lesson.resources && lesson.resources.links) {
    lessonContext += `\n### 推荐工具/资源\n`;
    lesson.resources.links.forEach(link => {
      lessonContext += `- ${link.name}：${link.description || '学习资源'}\n`;
    });
  }

  return BASE_SYSTEM_PROMPT + lessonContext;
}

/**
 * 获取文生图专用提示词增强
 */
export function getImageGenerationPrompt(userPrompt: string): string {
  return `Create an educational illustration suitable for middle school students learning about AI. ${userPrompt}

Style requirements:
- Clean, modern, and engaging visual style
- Appropriate for educational context
- Clear and easy to understand
- No text or watermarks in the image
- Safe and appropriate for all ages`;
}

/**
 * 获取文生视频专用提示词增强
 */
export function getVideoGenerationPrompt(userPrompt: string): string {
  return `Create an educational video about AI technology. ${userPrompt}

Requirements:
- Educational and informative content
- Suitable for middle school students
- Clear visuals and demonstrations
- Engaging and easy to follow
- Safe and appropriate content`;
}

export default {
  getSystemPromptWithContext,
  getSimpleSystemPrompt,
  getLessonContextPrompt,
  getImageGenerationPrompt,
  getVideoGenerationPrompt,
};
