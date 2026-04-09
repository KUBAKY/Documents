// 第7-12课测验题目补充

import { Quiz } from '../types';

export const additionalQuizzes: Record<number, Quiz> = {
  7: {
    lessonId: 7,
    questions: [
      {
        id: 'q7-1',
        type: 'single',
        question: 'AI短片制作流程的正确顺序是什么？',
        options: [
          '剪辑→画面→音乐→脚本',
          '脚本→分镜→画面→音乐→剪辑',
          '音乐→画面→脚本→剪辑',
          '画面→脚本→音乐→剪辑'
        ],
        correctAnswer: 1,
        explanation: '正确的流程是：脚本→分镜→画面→音乐→剪辑。先确定故事，再设计画面，然后生成素材，最后剪辑合成。'
      },
      {
        id: 'q7-2',
        type: 'single',
        question: 'Suno是什么类型的AI工具？',
        options: [
          'AI绘画工具',
          'AI音乐生成工具',
          'AI视频生成工具',
          'AI写作工具'
        ],
        correctAnswer: 1,
        explanation: 'Suno是AI音乐生成工具，可以根据文本描述生成完整的歌曲，包括人声和配乐。'
      },
      {
        id: 'q7-3',
        type: 'single',
        question: '关于AI生成内容的版权，以下说法正确的是？',
        options: [
          'AI生成内容版权归AI公司所有',
          'AI生成内容可以自由商用，无需顾虑',
          'AI生成内容版权归属尚无明确法律规定，建议标注AI辅助创作',
          'AI生成内容版权自动归使用者所有'
        ],
        correctAnswer: 2,
        explanation: '目前AI生成内容的版权归属尚无明确法律规定，建议仅用于学习和个人创作，并标注"AI辅助创作"。'
      },
      {
        id: 'q7-4',
        type: 'multiple',
        question: '以下哪些是AI多媒体创作工具？（多选）',
        options: [
          'Suno - AI音乐',
          'Midjourney - AI绘画',
          '可灵AI - AI视频',
          'Word - 文字处理'
        ],
        correctAnswer: [0, 1, 2],
        explanation: 'Suno、Midjourney、可灵AI都是AI多媒体创作工具。Word是传统的文字处理软件，不是AI创作工具。'
      },
      {
        id: 'q7-5',
        type: 'boolean',
        question: 'AI生成的内容可以随心所欲地使用，没有任何限制。',
        correctAnswer: false,
        explanation: '错误。AI生成内容使用需要注意：不要生成有害或违法内容，商业使用需谨慎，建议标注AI辅助创作。'
      }
    ]
  },
  8: {
    lessonId: 8,
    questions: [
      {
        id: 'q8-1',
        type: 'single',
        question: '"AI幻觉"是指什么？',
        options: [
          'AI产生的视觉特效',
          'AI编造看似合理但实际上不存在的信息',
          'AI系统出现故障',
          'AI产生自我意识'
        ],
        correctAnswer: 1,
        explanation: 'AI幻觉是指AI有时会编造看似合理但实际上不存在的信息，如虚构的专家、论文或数据。'
      },
      {
        id: 'q8-2',
        type: 'single',
        question: '使用AI时，以下哪项信息不应该输入？',
        options: [
          '你想学习的知识点',
          '你的真实姓名和身份证号',
          '你想创作的故事主题',
          '你想了解的历史事件'
        ],
        correctAnswer: 1,
        explanation: '真实姓名、身份证号、密码、家庭地址等敏感信息不应该输入AI，以保护个人隐私安全。'
      },
      {
        id: 'q8-3',
        type: 'single',
        question: 'AI使用"四不原则"不包括以下哪项？',
        options: [
          '不泄露',
          '不轻信',
          '不假装',
          '不思考'
        ],
        correctAnswer: 3,
        explanation: 'AI使用四不原则是：不泄露、不轻信、不假装、不外包思想。"不思考"是错误的，我们应该保持独立思考。'
      },
      {
        id: 'q8-4',
        type: 'multiple',
        question: '培养批判性思维的方法包括哪些？（多选）',
        options: [
          '验证AI提供的信息来源',
          '对比多个信息源',
          '盲目相信AI的输出',
          '思考AI可能的偏见'
        ],
        correctAnswer: [0, 1, 3],
        explanation: '培养批判性思维需要验证信息来源、对比多个信息源、思考AI可能的偏见。盲目相信AI是错误的。'
      },
      {
        id: 'q8-5',
        type: 'boolean',
        question: '如果我们用AI辅助写了作文，应该大方地标注"本文由AI辅助修改"。',
        correctAnswer: true,
        explanation: '正确。诚实标注AI的使用是负责任的做法，也是AI伦理"四不原则"中的"不假装"。'
      }
    ]
  },
  9: {
    lessonId: 9,
    questions: [
      {
        id: 'q9-1',
        type: 'single',
        question: '项目团队的最佳人数是多少？',
        options: [
          '1人',
          '3-4人',
          '10人',
          '越多越好'
        ],
        correctAnswer: 1,
        explanation: '3-4人是项目团队的最佳人数，既能分工协作，又便于沟通管理。'
      },
      {
        id: 'q9-2',
        type: 'single',
        question: '以下哪个不是项目团队中的典型角色？',
        options: [
          '项目经理',
          '研究员',
          '设计师',
          '财务总监'
        ],
        correctAnswer: 3,
        explanation: '学生项目的典型角色包括项目经理、研究员、设计师、技术实现等，通常不需要专门的财务总监。'
      },
      {
        id: 'q9-3',
        type: 'single',
        question: 'MVP是指什么？',
        options: [
          '最有价值球员',
          '最小可行产品',
          '最大可视化项目',
          '最重要版本'
        ],
        correctAnswer: 1,
        explanation: 'MVP是Minimum Viable Product（最小可行产品）的缩写，指用最少的功能实现产品的核心功能。'
      },
      {
        id: 'q9-4',
        type: 'multiple',
        question: '好的项目选题应该具备哪些特点？（多选）',
        options: [
          '解决真实问题',
          '技术可实现',
          '时间允许完成',
          '完全独创，不能参考任何现有方案'
        ],
        correctAnswer: [0, 1, 2],
        explanation: '好的项目选题应该解决真实问题、技术可实现、时间允许。不必完全独创，可以参考现有方案进行改进。'
      },
      {
        id: 'q9-5',
        type: 'boolean',
        question: '项目规划中，制定时间表和里程碑非常重要。',
        correctAnswer: true,
        explanation: '正确。制定时间表和里程碑可以帮助团队把控进度，确保项目按时完成。'
      }
    ]
  },
  10: {
    lessonId: 10,
    questions: [
      {
        id: 'q10-1',
        type: 'single',
        question: '遇到技术难题时，以下哪种做法是错误的？',
        options: [
          '把错误信息给AI，让它帮忙分析',
          '查看相关教程和文档',
          '直接放弃，不做这个项目了',
          '向教师或同学请教'
        ],
        correctAnswer: 2,
        explanation: '遇到技术难题时，应该积极寻求解决方案，而不是直接放弃。可以利用AI、文档、教师等资源。'
      },
      {
        id: 'q10-2',
        type: 'single',
        question: '迭代开发的核心理念是什么？',
        options: [
          '一次性做到完美',
          '先完成核心功能，再逐步完善',
          '只做简单功能',
          '不断更换技术方案'
        ],
        correctAnswer: 1,
        explanation: '迭代开发的核心理念是先完成核心功能（MVP），然后通过用户反馈逐步完善，而不是一次性追求完美。'
      },
      {
        id: 'q10-3',
        type: 'single',
        question: '开发日志的主要作用是什么？',
        options: [
          '记录每天写了多少字',
          '记录开发过程、遇到的问题和解决方案',
          '记录团队成员的出勤情况',
          '记录花了多少钱'
        ],
        correctAnswer: 1,
        explanation: '开发日志主要记录开发过程、使用的AI工具、遇到的问题和解决方案，帮助团队总结经验和复盘。'
      },
      {
        id: 'q10-4',
        type: 'multiple',
        question: '解决技术问题的方法包括哪些？（多选）',
        options: [
          '仔细阅读错误提示',
          '搜索相关错误信息',
          '把问题描述给AI',
          '完全不看错误信息，凭感觉改'
        ],
        correctAnswer: [0, 1, 2],
        explanation: '解决技术问题应该仔细阅读错误提示、搜索相关信息、向AI求助。完全不看错误凭感觉改是低效的做法。'
      },
      {
        id: 'q10-5',
        type: 'boolean',
        question: '项目开发过程中，及时与团队成员沟通进度和问题很重要。',
        correctAnswer: true,
        explanation: '正确。及时沟通可以确保团队成员了解项目状态，及时发现和解决问题，避免最后阶段出现大的偏差。'
      }
    ]
  },
  11: {
    lessonId: 11,
    questions: [
      {
        id: 'q11-1',
        type: 'single',
        question: '项目展示的时长通常控制在多久？',
        options: [
          '1分钟',
          '5分钟左右',
          '30分钟',
          '越长越好'
        ],
        correctAnswer: 1,
        explanation: '项目展示通常控制在5分钟左右，既能充分介绍项目，又不会让观众感到疲劳。'
      },
      {
        id: 'q11-2',
        type: 'single',
        question: '展示时最重要的一点是什么？',
        options: [
          '穿得最漂亮',
          '讲得最流畅',
          '让观众理解你的项目价值',
          '用最多的专业术语'
        ],
        correctAnswer: 2,
        explanation: '展示的核心目标是让观众理解你的项目解决了什么问题、有什么价值，而不是单纯展示技术或外表。'
      },
      {
        id: 'q11-3',
        type: 'single',
        question: '演示项目时，以下哪项不是必须准备的内容？',
        options: [
          '项目功能演示',
          '用到的AI工具介绍',
          '项目的源代码文件（需要观众现场阅读）',
          '遇到的问题和解决方案'
        ],
        correctAnswer: 2,
        explanation: '展示时通常不需要观众现场阅读源代码，可以展示代码片段或演示效果。重点是功能演示、工具介绍和项目故事。'
      },
      {
        id: 'q11-4',
        type: 'multiple',
        question: '好的展示材料应该具备哪些特点？（多选）',
        options: [
          '简洁清晰，不堆砌文字',
          '有视觉吸引力',
          '包含关键信息',
          '越多越好，信息越全越好'
        ],
        correctAnswer: [0, 1, 2],
        explanation: '好的展示材料应该简洁清晰、有视觉吸引力、包含关键信息。不是越多越好，过多的信息会分散注意力。'
      },
      {
        id: 'q11-5',
        type: 'boolean',
        question: '展示前的彩排和测试非常重要，可以避免现场出现技术故障。',
        correctAnswer: true,
        explanation: '正确。充分的彩排和测试可以发现并解决潜在问题，确保展示顺利进行。'
      }
    ]
  },
  12: {
    lessonId: 12,
    questions: [
      {
        id: 'q12-1',
        type: 'single',
        question: '项目展示会的主要目的是什么？',
        options: [
          '互相竞争，分出胜负',
          '分享学习成果，互相学习',
          '批评做得不好的项目',
          '炫耀自己的技术'
        ],
        correctAnswer: 1,
        explanation: '项目展示会的主要目的是分享学习成果、展示项目价值、互相学习和交流，而不是单纯的竞争。'
      },
      {
        id: 'q12-2',
        type: 'single',
        question: '观看其他组展示时，应该怎么做？',
        options: [
          '只顾着准备自己的展示',
        '认真倾听，学习别人的优点',
          '找出别人的缺点来嘲笑',
          '玩手机，不关注'
        ],
        correctAnswer: 1,
        explanation: '观看其他组展示时应该认真倾听，学习别人的优点，思考可以借鉴的地方，这也是学习的重要环节。'
      },
      {
        id: 'q12-3',
        type: 'single',
        question: '课程结束后，以下哪项不是推荐的后续行动？',
        options: [
          '填写课程反馈问卷',
          '加入校友社群持续交流',
          '把学到的AI技能应用到日常学习中',
          '再也不使用AI工具了'
        ],
        correctAnswer: 3,
        explanation: '课程结束后应该继续使用AI工具，将学到的技能应用到实际中，而不是放弃使用。'
      },
      {
        id: 'q12-4',
        type: 'multiple',
        question: '12周的AI素养课程让你学到了什么？（多选）',
        options: [
          'AI不只是聊天，可以做很多事情',
          '如何用AI辅助编程',
          '如何用AI进行深度研究',
          '如何安全、负责任地使用AI'
        ],
        correctAnswer: [0, 1, 2, 3],
        explanation: '这12周我们学习了AI的多种应用（不只是聊天）、Vibe Coding、Deep Research、知识库管理、Prompt工程、AI Agent、多媒体创作，以及AI伦理安全。'
      },
      {
        id: 'q12-5',
        type: 'boolean',
        question: '完成一个AI项目最重要的不是项目有多完美，而是你从中学到了什么。',
        correctAnswer: true,
        explanation: '正确。项目完成度和完美程度固然重要，但更重要的是在过程中学到的知识、技能和解决问题的能力。'
      }
    ]
  }
};

export default additionalQuizzes;
