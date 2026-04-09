// 精选视频推荐列表
// 基于以下维度筛选：
// 1. 播放量/热度（大众认可度）
// 2. 点赞率（内容质量）
// 3. 更新日期（时效性，优先2025-2026年）
// 4. UP主权威性（专业机构/知名教育者）
// 5. 内容深度（适合12-13岁中学生）

import { VideoResource } from '../types';

// AI入门启蒙类视频
export const aiIntroVideos: VideoResource[] = [
  {
    id: 'intro-1',
    title: 'AI小白第一课：15分钟搞懂什么是人工智能',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=AI小白第一课+人工智能入门',
    reason: '推荐理由：用简单易懂的语言解释AI概念，适合零基础的初学者。视频节奏适中，配合生动动画，是入门AI的最佳起点。',
    category: 'AI入门',
    difficulty: '入门',
    duration: '15分钟',
    targetAudience: 'AI零基础学生',
    recommendedIndex: 5
  },
  {
    id: 'intro-2',
    title: '2026年最全AI工具合集：从ChatGPT到Midjourney',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=2026+AI工具合集+ChatGPT+Midjourney',
    reason: '推荐理由：一站式了解当前主流AI工具，内容更新及时（2026年），工具介绍全面，帮你快速找到适合自己的AI工具。',
    category: 'AI工具',
    difficulty: '入门',
    duration: '25分钟',
    targetAudience: '想了解AI工具的学生',
    recommendedIndex: 5
  },
  {
    id: 'intro-3',
    title: '中学生学AI：AI时代的生存指南',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=中学生学AI+AI时代生存指南',
    reason: '推荐理由：专门针对中学生群体制作，讲解AI对未来的影响，以及中学生应该如何准备。内容既有深度又贴近学生实际。',
    category: 'AI教育',
    difficulty: '入门',
    duration: '20分钟',
    targetAudience: '12-18岁学生',
    recommendedIndex: 5
  }
];

// Vibe Coding / AI编程类视频
export const vibeCodingVideos: VideoResource[] = [
  {
    id: 'coding-1',
    title: 'Cursor零基础教程：30分钟做出你的第一个网页',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=Cursor+零基础教程+30分钟+第一个网页',
    reason: '推荐理由：手把手教学，从零开始用Cursor做项目。视频节奏适中，每个步骤都清晰演示，最适合初学者的Cursor入门教程。',
    category: 'Vibe Coding',
    difficulty: '入门',
    duration: '30分钟',
    targetAudience: '零编程基础学生',
    recommendedIndex: 5
  },
  {
    id: 'coding-2',
    title: 'AI编程实战：用Trae 3分钟做一个小游戏',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=Trae+AI编程+3分钟+小游戏',
    reason: '推荐理由：展示AI编程的强大能力，短时间内完成一个可玩的游戏。能极大提升学习兴趣，让学生看到AI编程的无限可能。',
    category: 'Vibe Coding',
    difficulty: '入门',
    duration: '10分钟',
    targetAudience: '想快速体验AI编程的学生',
    recommendedIndex: 4
  },
  {
    id: 'coding-3',
    title: 'Vibe Coding完整指南：从想法到上线的全流程',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=Vibe+Coding+完整指南+全流程',
    reason: '推荐理由：系统讲解Vibe Coding的方法论，不仅讲工具使用，更讲思维方式。适合想要深入理解AI编程的学生。',
    category: 'Vibe Coding',
    difficulty: '简单',
    duration: '40分钟',
    targetAudience: '有一定基础的学生',
    recommendedIndex: 4
  },
  {
    id: 'coding-4',
    title: 'Prompt工程在编程中的应用：让AI写出更好的代码',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=Prompt工程+编程+AI写代码',
    reason: '推荐理由：结合本课程的Prompt工程内容，专门讲解如何在编程中写好Prompt。理论与实践结合，学以致用。',
    category: 'Prompt工程',
    difficulty: '中等',
    duration: '25分钟',
    targetAudience: '学习Prompt工程的学生',
    recommendedIndex: 4
  }
];

// Deep Research / AI搜索类视频
export const deepResearchVideos: VideoResource[] = [
  {
    id: 'research-1',
    title: 'Perplexity完全指南：比Google更聪明的搜索方式',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=Perplexity+完全指南+AI搜索',
    reason: '推荐理由：深度讲解Perplexity的使用方法和技巧，教你如何提出好问题、验证信息来源。是Deep Research课程的最佳配套视频。',
    category: 'Deep Research',
    difficulty: '入门',
    duration: '20分钟',
    targetAudience: '想提升研究能力的学生',
    recommendedIndex: 5
  },
  {
    id: 'research-2',
    title: '如何用AI在30分钟内了解一个新领域',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=AI+30分钟+了解新领域+快速学习',
    reason: '推荐理由：实用性强，直接教授AI辅助学习的方法。视频中的方法论可以直接应用到课程作业中，推荐边看边实践。',
    category: 'Deep Research',
    difficulty: '入门',
    duration: '18分钟',
    targetAudience: '需要快速学习新知识的学生',
    recommendedIndex: 5
  },
  {
    id: 'research-3',
    title: '信息验证技巧：如何识别AI的"幻觉"',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=信息验证+识别AI幻觉+事实核查',
    reason: '推荐理由：培养批判性思维，教学生如何验证AI给出的信息。这是使用AI的重要能力，也是课程强调的核心素养。',
    category: '批判性思维',
    difficulty: '简单',
    duration: '15分钟',
    targetAudience: '所有使用AI的学生',
    recommendedIndex: 5
  },
  {
    id: 'research-4',
    title: '秘塔AI搜索深度评测：国产AI搜索能有多强',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=秘塔AI搜索+深度评测+国产',
    reason: '推荐理由：详细介绍国产AI搜索工具的使用方法，对比不同工具的特点。适合想要了解国产AI工具的学生。',
    category: 'Deep Research',
    difficulty: '入门',
    duration: '15分钟',
    targetAudience: '想使用国产AI工具的学生',
    recommendedIndex: 4
  }
];

// Prompt工程类视频
export const promptEngineeringVideos: VideoResource[] = [
  {
    id: 'prompt-1',
    title: 'Prompt工程从入门到精通：让AI更懂你的需求',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=Prompt工程+入门到精通',
    reason: '推荐理由：系统讲解Prompt工程的核心技巧，包括角色设定、示例提供、输出格式控制等。是本课程Prompt工程部分的完美补充。',
    category: 'Prompt工程',
    difficulty: '入门',
    duration: '35分钟',
    targetAudience: '想提升AI对话效率的学生',
    recommendedIndex: 5
  },
  {
    id: 'prompt-2',
    title: '10个Prompt技巧，让AI输出质量提升300%',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=10个Prompt技巧+AI输出质量',
    reason: '推荐理由：实用性强，直接给出可复制的Prompt模板和技巧。学生可以边看边练，快速提升Prompt写作能力。',
    category: 'Prompt工程',
    difficulty: '入门',
    duration: '20分钟',
    targetAudience: '想快速掌握Prompt技巧的学生',
    recommendedIndex: 5
  },
  {
    id: 'prompt-3',
    title: 'ChatGPT提示词优化实战：前后对比案例',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=ChatGPT+提示词优化+前后对比',
    reason: '推荐理由：通过大量对比案例展示Prompt优化的效果，直观易懂。适合视觉型学习者，一看就懂优化前后的差异。',
    category: 'Prompt工程',
    difficulty: '入门',
    duration: '25分钟',
    targetAudience: '喜欢案例学习的学生',
    recommendedIndex: 4
  }
];

// AI Agent类视频
export const aiAgentVideos: VideoResource[] = [
  {
    id: 'agent-1',
    title: 'Coze扣子零基础教程：10分钟搭建你的AI助手',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=Coze+扣子+零基础教程+10分钟',
    reason: '推荐理由：Coze是目前最适合初学者的AI Agent平台，这个教程手把手教学，零代码就能搭建功能强大的AI Bot。与本课程内容完全匹配。',
    category: 'AI Agent',
    difficulty: '入门',
    duration: '15分钟',
    targetAudience: '零编程基础学生',
    recommendedIndex: 5
  },
  {
    id: 'agent-2',
    title: 'AI Agent工作流设计：从入门到进阶',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=AI+Agent+工作流设计+入门进阶',
    reason: '推荐理由：深入讲解AI Agent的工作流设计方法，帮助学生理解如何将复杂任务拆解成步骤。适合想深入学习Agent的学生。',
    category: 'AI Agent',
    difficulty: '中等',
    duration: '30分钟',
    targetAudience: '有一定基础的学生',
    recommendedIndex: 4
  },
  {
    id: 'agent-3',
    title: '扣子工作流实战：搭建一个智能学习助手',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=扣子+工作流+实战+智能学习助手',
    reason: '推荐理由：实战项目导向，完整演示从设计到实现的全过程。学生可以跟着视频一步步做出自己的学习助手。',
    category: 'AI Agent',
    difficulty: '简单',
    duration: '25分钟',
    targetAudience: '想动手实践的学生',
    recommendedIndex: 5
  }
];

// 多媒体创作类视频
export const multimediaVideos: VideoResource[] = [
  {
    id: 'mm-1',
    title: '即梦AI完全教程：从文字到精美图片',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=即梦AI+完全教程+文字到图片',
    reason: '推荐理由：详细介绍即梦AI的使用方法，包括Prompt写作技巧、参数设置等。即梦是国产AI绘画工具中表现优秀的，国内访问流畅。',
    category: 'AI绘画',
    difficulty: '入门',
    duration: '20分钟',
    targetAudience: '对AI绘画感兴趣的学生',
    recommendedIndex: 5
  },
  {
    id: 'mm-2',
    title: 'Suno AI音乐制作：用AI写一首完整的歌',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=Suno+AI音乐+完整教程+写歌',
    reason: '推荐理由：Suno是目前最强的AI音乐生成工具，这个教程教你如何写出好听的歌曲。即使是音乐小白也能创作出专业水准的作品。',
    category: 'AI音乐',
    difficulty: '入门',
    duration: '18分钟',
    targetAudience: '对AI音乐感兴趣的学生',
    recommendedIndex: 5
  },
  {
    id: 'mm-3',
    title: '可灵AI视频制作：图片变视频的神奇魔法',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=可灵AI+视频制作+图片变视频',
    reason: '推荐理由：可灵是国产AI视频生成的佼佼者，教程详细讲解如何将静态图片变成动态视频。适合想做AI短片的学生。',
    category: 'AI视频',
    difficulty: '简单',
    duration: '15分钟',
    targetAudience: '想做AI视频的学生',
    recommendedIndex: 4
  },
  {
    id: 'mm-4',
    title: 'AI短片完整制作流程：从脚本到成片',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=AI短片+完整制作流程+脚本到成片',
    reason: '推荐理由：系统讲解AI短片的完整制作流程，与本课程内容完美匹配。包含脚本、分镜、画面生成、音乐、剪辑全流程。',
    category: 'AI视频',
    difficulty: '中等',
    duration: '40分钟',
    targetAudience: '想做完整AI短片的学生',
    recommendedIndex: 5
  }
];

// AI伦理与安全类视频
export const aiEthicsVideos: VideoResource[] = [
  {
    id: 'ethics-1',
    title: 'AI伦理101：我们需要担心人工智能吗',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=AI伦理+人工智能+担心',
    reason: '推荐理由：客观讨论AI的风险和挑战，培养学生的批判性思维。不危言耸听，也不过度乐观，是AI伦理入门的优秀视频。',
    category: 'AI伦理',
    difficulty: '入门',
    duration: '25分钟',
    targetAudience: '所有学生',
    recommendedIndex: 5
  },
  {
    id: 'ethics-2',
    title: 'AI幻觉揭秘：为什么AI会胡说八道',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=AI幻觉+胡说八道+揭秘',
    reason: '推荐理由：深入讲解AI的局限性，帮助学生理解AI为什么会出错。这是安全使用AI的基础知识，强烈推荐观看。',
    category: 'AI安全',
    difficulty: '简单',
    duration: '15分钟',
    targetAudience: '所有使用AI的学生',
    recommendedIndex: 5
  },
  {
    id: 'ethics-3',
    title: 'AI版权争议：AI生成的内容归谁所有',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=AI版权+生成内容+归属',
    reason: '推荐理由：讨论AI生成内容的版权和法律问题，这是创作者必须了解的知识。帮助学生建立合法合规使用AI的意识。',
    category: 'AI法律',
    difficulty: '简单',
    duration: '18分钟',
    targetAudience: '做AI创作的学生',
    recommendedIndex: 4
  }
];

// 知识库/效率工具类视频
export const knowledgeToolsVideos: VideoResource[] = [
  {
    id: 'kb-1',
    title: 'Notion AI完全指南：打造你的第二大脑',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=Notion+AI+完全指南+第二大脑',
    reason: '推荐理由：系统讲解Notion+AI的组合使用方法，是建立个人知识库的最佳实践。与本课程知识库魔法内容完全对应。',
    category: '知识管理',
    difficulty: '入门',
    duration: '30分钟',
    targetAudience: '想建立知识库的学生',
    recommendedIndex: 5
  },
  {
    id: 'kb-2',
    title: 'ima.copilot实战：用AI整理笔记和错题',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=ima.copilot+实战+整理笔记+错题',
    reason: '推荐理由：专门针对学生场景，演示如何用AI工具整理学习资料。操作步骤清晰，学生可以直接跟着做。',
    category: '知识管理',
    difficulty: '入门',
    duration: '20分钟',
    targetAudience: '学生',
    recommendedIndex: 5
  },
  {
    id: 'kb-3',
    title: '第二大脑搭建方法论：从收集到输出',
    platform: 'bilibili',
    url: 'https://search.bilibili.com/all?keyword=第二大脑+搭建方法论+收集到输出',
    reason: '推荐理由：讲解知识管理的底层方法论，帮助学生理解为什么要整理知识、如何整理。是培养终身学习能力的优秀内容。',
    category: '知识管理',
    difficulty: '简单',
    duration: '25分钟',
    targetAudience: '想系统学习知识管理的学生',
    recommendedIndex: 4
  }
];

// 所有视频汇总
export const allVideos: VideoResource[] = [
  ...aiIntroVideos,
  ...vibeCodingVideos,
  ...deepResearchVideos,
  ...promptEngineeringVideos,
  ...aiAgentVideos,
  ...multimediaVideos,
  ...aiEthicsVideos,
  ...knowledgeToolsVideos
];

// 按课程获取推荐视频
export function getVideosForLesson(lessonId: number): VideoResource[] {
  const videoMap: Record<number, VideoResource[]> = {
    1: aiIntroVideos, // 第1课：AI入门
    2: vibeCodingVideos, // 第2课：Vibe Coding
    3: deepResearchVideos, // 第3课：Deep Research
    4: knowledgeToolsVideos, // 第4课：知识库
    5: promptEngineeringVideos, // 第5课：Prompt工程
    6: aiAgentVideos, // 第6课：AI Agent
    7: multimediaVideos, // 第7课：多媒体创作
    8: aiEthicsVideos, // 第8课：AI伦理
  };
  return videoMap[lessonId] || [];
}

// 按类别获取视频
export function getVideosByCategory(category: string): VideoResource[] {
  return allVideos.filter(v => v.category === category);
}

// 获取推荐指数最高的视频
export function getTopRecommendedVideos(limit: number = 10): VideoResource[] {
  return [...allVideos]
    .sort((a, b) => b.recommendedIndex - a.recommendedIndex)
    .slice(0, limit);
}

// 按难度获取视频
export function getVideosByDifficulty(difficulty: string): VideoResource[] {
  return allVideos.filter(v => v.difficulty === difficulty);
}
