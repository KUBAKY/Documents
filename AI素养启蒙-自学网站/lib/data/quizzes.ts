// 课程测验题目数据
// 每节课包含：单选题、多选题、判断题

import { Quiz } from '../types';

export const quizzes: Record<number, Quiz> = {
  1: {
    lessonId: 1,
    questions: [
      {
        id: 'q1-1',
        type: 'single',
        question: '大模型的核心架构是什么？',
        options: [
          '输入层 - 思考层 - 输出层',
          '编码器 - 解码器',
          '卷积层 - 池化层 - 全连接层',
          '数据库 - 服务器 - 前端'
        ],
        correctAnswer: 0,
        explanation: '大模型由输入层（将人类语言转为数字）、思考层（Transformer神经网络）、输出层（根据概率生成答案）三层组成。'
      },
      {
        id: 'q1-2',
        type: 'single',
        question: '以下哪项不是AI的"五大感官"？',
        options: [
          'ASR（自动语音识别）',
          'TTS（文本转语音）',
          'GPS（全球定位系统）',
          'VLM（视觉语言模型）'
        ],
        correctAnswer: 2,
        explanation: 'AI的五大感官是ASR、TTS、VLM、OCR和Music Gen。GPS是定位技术，不是AI感知能力。'
      },
      {
        id: 'q1-3',
        type: 'single',
        question: '大模型中的"涌现"是指什么？',
        options: [
          '模型突然出现故障',
          '模型看过足够多的数据后，突然学会原本没教过的能力',
          '模型生成答案时随机出现错误',
          '模型突然停止工作'
        ],
        correctAnswer: 1,
        explanation: '涌现是指当模型训练数据足够多时，会突然表现出训练时没有被明确教授的能力，如逻辑推理。'
      },
      {
        id: 'q1-4',
        type: 'multiple',
        question: '以下哪些是AI可以做的事情？（多选）',
        options: [
          '写歌',
          '画画',
          '写代码',
          '帮写作业'
        ],
        correctAnswer: [0, 1, 2, 3],
        explanation: 'AI可以写歌（如Suno）、画画（如即梦）、写代码（如GitHub Copilot），也可以辅助完成作业，但最终学习效果需要学生自己掌握。'
      },
      {
        id: 'q1-5',
        type: 'boolean',
        question: '大模型本质上就是一个搜索引擎。',
        correctAnswer: false,
        explanation: '错误。大模型不是搜索引擎，而是一个"文字接龙游戏大师"，它根据概率一个字一个字生成答案，而不是搜索已有内容。'
      }
    ]
  },
  2: {
    lessonId: 2,
    questions: [
      {
        id: 'q2-1',
        type: 'single',
        question: 'Vibe Coding的核心理念是什么？',
        options: [
          '学习所有编程语言的语法',
          '你负责想象力和逻辑框架，AI负责敲代码',
          '只使用一种编程工具',
          '完全不需要思考，让AI全权负责'
        ],
        correctAnswer: 1,
        explanation: 'Vibe Coding的核心理念是：人负责想象力和逻辑框架，AI负责具体的代码实现。'
      },
      {
        id: 'q2-2',
        type: 'single',
        question: 'Trae是什么工具？',
        options: [
          '一个游戏平台',
          '字节跳动推出的AI编程工具',
          '一个视频剪辑软件',
          '一个音乐播放器'
        ],
        correctAnswer: 1,
        explanation: 'Trae是字节跳动推出的AI编程工具，支持代码生成、补全、解释等功能，国内访问流畅。'
      },
      {
        id: 'q2-3',
        type: 'single',
        question: '前端（Frontend）在软件架构中相当于什么？',
        options: [
          '房子的地基',
          '房子的装修',
          '房子的水电管线',
          '房子的储物间'
        ],
        correctAnswer: 1,
        explanation: '前端相当于房子的装修，是用户看到的界面部分。后端是水电管线，数据库是储物间。'
      },
      {
        id: 'q2-4',
        type: 'multiple',
        question: '遇到代码报错时，正确的做法有哪些？（多选）',
        options: [
          '把错误信息复制给AI，让它自己修',
          '慌张地删除所有代码',
          '仔细阅读错误提示',
          '尝试理解错误原因'
        ],
        correctAnswer: [0, 2, 3],
        explanation: '遇到错误时，可以把错误信息给AI让它帮忙修复，同时自己也要学会阅读错误提示、理解错误原因。不要慌张删除代码。'
      },
      {
        id: 'q2-5',
        type: 'boolean',
        question: 'Vibe Coding意味着完全不需要学习编程知识。',
        correctAnswer: false,
        explanation: '错误。Vibe Coding降低了编程门槛，但要成为优秀的创造者，仍然需要学习编程思维和逻辑，只是不需要死记硬背语法。'
      }
    ]
  },
  3: {
    lessonId: 3,
    questions: [
      {
        id: 'q3-1',
        type: 'single',
        question: 'Deep Research与传统搜索的主要区别是什么？',
        options: [
          'Deep Research更慢',
          'Deep Research能直接给出答案并带有来源引用',
          'Deep Research只能搜索图片',
          'Deep Research需要付费'
        ],
        correctAnswer: 1,
        explanation: 'Deep Research（如Perplexity）能直接给出整合后的答案，并带有信息来源链接，而传统搜索只是列出网页链接。'
      },
      {
        id: 'q3-2',
        type: 'single',
        question: '使用AI进行研究时，以下哪项是正确的做法？',
        options: [
          '完全相信AI给出的所有信息',
          '验证AI提供的信息来源',
          '从不点击AI提供的链接',
          '把AI当作绝对权威'
        ],
        correctAnswer: 1,
        explanation: '正确做法是验证AI提供的信息来源，点击链接查看原始内容，判断来源是否可靠。'
      },
      {
        id: 'q3-3',
        type: 'single',
        question: '"AI幻觉"是指什么？',
        options: [
          'AI产生的视觉幻觉效果',
          'AI为了给出看似合理的答案而编造虚假信息',
          'AI过热导致的故障',
          'AI的自我意识觉醒'
        ],
        correctAnswer: 1,
        explanation: 'AI幻觉是指AI有时会编造看似合理但实际上不存在的信息，如虚构的专家、论文或数据。'
      },
      {
        id: 'q3-4',
        type: 'multiple',
        question: '信息验证清单包括哪些？（多选）',
        options: [
          'AI提供的数据有来源链接吗？',
          '点开链接，原始文章真的这么说了吗？',
          '这个来源靠谱吗？',
          '只要AI说得通就行'
        ],
        correctAnswer: [0, 1, 2],
        explanation: '信息验证需要检查：是否有来源链接、原始内容是否匹配、来源是否可靠（官方网站vs个人博客）。不能只听AI说得通就相信。'
      },
      {
        id: 'q3-5',
        type: 'boolean',
        question: 'AI给出的所有信息都是准确无误的。',
        correctAnswer: false,
        explanation: '错误。AI可能会产生幻觉，编造虚假信息。所有重要信息都需要人工验证来源。'
      }
    ]
  },
  4: {
    lessonId: 4,
    questions: [
      {
        id: 'q4-1',
        type: 'single',
        question: '"第二大脑"的核心概念是什么？',
        options: [
          '用AI替换人脑',
          '将知识外化存储，让大脑专注思考',
          '每天背诵大量知识',
          '购买更多电子设备'
        ],
        correctAnswer: 1,
        explanation: '第二大脑是指将知识外化存储到工具中（如Notion、飞书），让大脑从记忆负担中解放出来，专注于思考和创造。'
      },
      {
        id: 'q4-2',
        type: 'single',
        question: 'RAG是什么的缩写？',
        options: [
          '随机访问生成器',
          '检索增强生成（Retrieval-Augmented Generation）',
          '快速自动化组',
          '实时分析图表'
        ],
        correctAnswer: 1,
        explanation: 'RAG是Retrieval-Augmented Generation（检索增强生成）的缩写，指AI结合外部知识库来生成更准确的回答。'
      },
      {
        id: 'q4-3',
        type: 'single',
        question: '以下哪个不是推荐的知识库工具？',
        options: [
          'Notion',
          '飞书文档',
          '微信聊天',
          'ima.copilot'
        ],
        correctAnswer: 2,
        explanation: '微信聊天不是专门的知识库工具。Notion、飞书文档、ima.copilot都是专门用于知识管理的工具。'
      },
      {
        id: 'q4-4',
        type: 'multiple',
        question: '一个好的知识库应该包含哪些特点？（多选）',
        options: [
          '结构清晰，便于查找',
          '定期回顾和更新',
          '只收集不整理',
          '能够关联相关知识'
        ],
        correctAnswer: [0, 1, 3],
        explanation: '好的知识库需要结构清晰、定期回顾更新、能够关联相关知识。只收集不整理会导致知识库变成"数字垃圾堆"。'
      },
      {
        id: 'q4-5',
        type: 'boolean',
        question: '知识管理就是把所有信息都收藏起来。',
        correctAnswer: false,
        explanation: '错误。知识管理不是收藏，而是整理、内化、建立连接。单纯收藏而不整理回顾，知识无法真正被掌握。'
      }
    ]
  },
  5: {
    lessonId: 5,
    questions: [
      {
        id: 'q5-1',
        type: 'single',
        question: '以下哪个不是有效的Prompt优化技巧？',
        options: [
          '角色设定',
          '具体描述',
          '故意写得模糊不清',
          '提供示例'
        ],
        correctAnswer: 2,
        explanation: '故意写得模糊不清会降低AI输出质量。有效的技巧包括角色设定、具体描述、输出格式指定、分步骤、提供示例等。'
      },
      {
        id: 'q5-2',
        type: 'single',
        question: '在Prompt中指定"输出格式"有什么好处？',
        options: [
          '让AI更快响应',
          '让AI按照你需要的格式输出，如列表、表格等',
          '让AI减少字数',
          '没有特别的好处'
        ],
        correctAnswer: 1,
        explanation: '指定输出格式可以让AI按照你需要的形式输出，如列表、表格、Markdown等，方便后续使用。'
      },
      {
        id: 'q5-3',
        type: 'single',
        question: '"Few-shot prompting"是指什么？',
        options: [
          '使用很少的提示词',
          '在Prompt中提供几个示例，让AI模仿',
          '快速完成Prompt',
          '只问简单的问题'
        ],
        correctAnswer: 1,
        explanation: 'Few-shot prompting是指在Prompt中提供几个输入-输出的示例，让AI理解你想要的模式并模仿。'
      },
      {
        id: 'q5-4',
        type: 'multiple',
        question: '好的Prompt应该包含哪些要素？（多选）',
        options: [
          '明确的角色设定',
          '具体的任务描述',
          '期望的输出格式',
          '越短越好'
        ],
        correctAnswer: [0, 1, 2],
        explanation: '好的Prompt通常包含角色设定、具体任务描述、期望输出格式。不是越短越好，而是要清晰完整。'
      },
      {
        id: 'q5-5',
        type: 'boolean',
        question: 'Prompt工程就是使用越复杂的词汇越好。',
        correctAnswer: false,
        explanation: '错误。Prompt工程的关键是清晰、具体、结构合理，而不是使用复杂词汇。简单直白的描述往往效果更好。'
      }
    ]
  },
  6: {
    lessonId: 6,
    questions: [
      {
        id: 'q6-1',
        type: 'single',
        question: 'AI Agent与Chatbot的主要区别是什么？',
        options: [
          'Agent更便宜',
          'Agent可以主动执行任务，不只是回答问题',
          'Agent只能聊天',
          '没有区别'
        ],
        correctAnswer: 1,
        explanation: 'AI Agent与Chatbot的主要区别在于Agent可以主动执行任务（如定时提醒、自动化流程），而Chatbot只能被动回答问题。'
      },
      {
        id: 'q6-2',
        type: 'single',
        question: 'Coze（扣子）是什么平台？',
        options: [
          '一个游戏平台',
          '字节跳动推出的AI Agent开发平台',
          '一个电商网站',
          '一个视频播放器'
        ],
        correctAnswer: 1,
        explanation: 'Coze（扣子）是字节跳动推出的AI Agent开发平台，用户可以通过可视化界面搭建自己的AI Bot。'
      },
      {
        id: 'q6-3',
        type: 'single',
        question: 'Agent的三个核心能力是什么？',
        options: [
          '思考、工具、记忆',
          '跑步、跳跃、游泳',
          '唱歌、跳舞、绘画',
          '阅读、写作、算术'
        ],
        correctAnswer: 0,
        explanation: 'Agent的三个核心能力是：思考（大模型的大脑）、工具（如搜网页、发邮件）、记忆（记住用户偏好和历史）。'
      },
      {
        id: 'q6-4',
        type: 'multiple',
        question: '以下哪些是Agent可以做的事情？（多选）',
        options: [
          '每天早上自动发送天气提醒',
          '根据设定条件自动执行任务',
          '记住用户的偏好',
          '只能回答固定的问题'
        ],
        correctAnswer: [0, 1, 2],
        explanation: 'Agent可以定时发送提醒、根据条件自动执行、记住用户偏好等。不只是回答固定问题，而是可以根据环境变化采取行动。'
      },
      {
        id: 'q6-5',
        type: 'boolean',
        question: '搭建AI Agent必须会写代码。',
        correctAnswer: false,
        explanation: '错误。使用Coze等平台搭建Agent不需要写代码，通过可视化界面就可以完成。但深入定制可能需要一些技术知识。'
      }
    ]
  }
};

// 获取某节课的测验
export function getQuizByLessonId(lessonId: number): Quiz | undefined {
  return quizzes[lessonId];
}

// 计算测验得分
export function calculateScore(lessonId: number, answers: Record<string, number | number[] | boolean>): number {
  const quiz = quizzes[lessonId];
  if (!quiz) return 0;

  let correct = 0;
  let total = quiz.questions.length;

  for (const question of quiz.questions) {
    const userAnswer = answers[question.id];
    if (userAnswer === undefined) continue;

    if (question.type === 'single' || question.type === 'boolean') {
      if (userAnswer === question.correctAnswer) correct++;
    } else if (question.type === 'multiple') {
      const correctSet = new Set(question.correctAnswer as number[]);
      const userSet = new Set(userAnswer as number[]);
      if (correctSet.size === userSet.size &&
          [...correctSet].every(x => userSet.has(x))) {
        correct++;
      }
    }
  }

  return Math.round((correct / total) * 100);
}
