// 第5-8课完整课程内容补充

import { Lesson } from '../types';

export const extendedLessons: Lesson[] = [
  {
    id: 5,
    title: "Prompt Engineering——与AI对话的艺术",
    subtitle: "学会与AI高效沟通，让AI更懂你的需求",
    phase: "进阶",
    week: 5,
    duration: "90分钟",
    difficulty: "中等",
    description: "掌握Prompt工程的核心技巧，学会用更好的提问方式获得更优质的AI输出。",
    learningGoals: [
      "理解Prompt的重要性",
      "掌握5大Prompt优化技巧",
      "学会使用角色设定和示例",
      "建立自己的Prompt模板库"
    ],
    preparation: {
      teacher: [
        "准备'Prompt优化前后对比'案例（3-4个）",
        "打印'Prompt优化评分表'",
        "准备相同的任务描述，供学生优化Prompt竞赛",
        "准备奖品（小贴纸/徽章）"
      ],
      student: [
        "回顾自己过去几周使用AI的经历",
        "思考：什么时候AI表现好？什么时候表现差？"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "引入", content: "展示一组'失败AI输出'vs'成功AI输出'；讨论差异原因", method: "对比讨论" },
      { time: "10-30min", segment: "技巧讲解", content: "5大Prompt技巧：角色设定、具体描述、输出格式、分步骤、示例", method: "讲解+示例" },
      { time: "30-50min", segment: "优化实践", content: "分组活动：每组拿到一个'基础Prompt'，优化后测试效果", method: "小组竞赛" },
      { time: "50-70min", segment: "挑战赛", content: "Prompt优化PK赛：同一个任务，谁的Prompt效果最好", method: "竞赛+投票" },
      { time: "70-85min", segment: "性别视角", content: "讨论：男生和女生的提问方式有什么不同？都有效吗？", method: "讨论" },
      { time: "85-90min", segment: "武器库", content: "每个人创建自己的'Prompt模板库'（3-5个常用模板）", method: "个人整理" }
    ],
    concepts: [
      {
        title: "Prompt优化前后对比",
        points: [
          "优化前：'写一篇作文'",
          "优化后：'你是一位初中语文老师，请写一篇800字记叙文，主题是'难忘的第一次'，要求有细节描写和情感升华'",
          "优化前：'解释这个公式'",
          "优化后：'你是一位耐心的数学老师，请用初中生的语言解释勾股定理，举一个生活中的例子，并用emoji让解释更生动'"
        ]
      },
      {
        title: "5大Prompt技巧",
        points: [
          "角色设定：告诉AI它是什么专家/角色",
          "具体描述：越详细的要求，越好的输出",
          "输出格式：指定想要的格式（列表、表格、段落等）",
          "分步骤：复杂任务拆解成步骤",
          "提供示例：给AI一个参考样本"
        ]
      }
    ],
    tasks: [
      {
        id: "task5-1",
        title: "Prompt优化练习",
        description: "优化5个基础Prompt，对比效果",
        steps: ["拿到基础Prompt", "运用5大技巧优化", "测试对比效果", "记录优化心得"]
      },
      {
        id: "task5-2",
        title: "Prompt挑战赛",
        description: "小组PK：同一个任务，谁的Prompt效果最好",
        steps: ["理解任务需求", "小组讨论优化策略", "测试各自Prompt", "投票选出最佳"]
      },
      {
        id: "task5-3",
        title: "创建Prompt模板库",
        description: "整理3-5个常用场景的Prompt模板",
        steps: ["思考常用场景", "为每个场景写模板", "添加使用说明", "保存备用"]
      }
    ],
    homework: [
      "整理自己的'Prompt武器库'（至少5个场景模板）",
      "用优化的Prompt重做第2周的编程项目，对比效果",
      "观看B站：搜索'Prompt工程'，学习进阶技巧"
    ],
    resources: {
      bilibili: ["Prompt工程教程", "提示词优化", "Claude Prompt技巧"],
      links: [
        { name: "Prompt优化指南", url: "https://www.doubao.com", description: "用豆包实践Prompt技巧" }
      ]
    },
    tacitKnowledge: [
      "感受'提问质量'与'回答质量'的正相关",
      "培养'先思考需求，再提问'的习惯",
      "理解AI没有读心术——你说得越清楚，它做得越好"
    ],
    genderNote: "讨论不同沟通风格的优劣：男生的直接 vs 女生的细致，强调没有'更好'的风格，只有'更适合任务'的风格"
  },
  {
    id: 6,
    title: "AI Agent——让AI为你工作",
    subtitle: "搭建智能助手，让AI自动帮你完成重复任务",
    phase: "进阶",
    week: 6,
    duration: "90分钟",
    difficulty: "中等",
    description: "了解AI Agent的概念，学会在Coze平台上搭建自己的智能助手。",
    learningGoals: [
      "理解AI Agent与Chatbot的区别",
      "了解常见的Agent平台（Coze、Dify等）",
      "学会搭建简单的Agent工作流",
      "掌握Agent + 知识库的组合使用"
    ],
    preparation: {
      teacher: [
        "注册Coze（扣子）账号并熟悉基础操作",
        "准备3个简单Agent示例（天气查询、学习提醒、信息收集）",
        "打印'Agent设计画布'模板",
        "测试学生账号注册流程"
      ],
      student: [
        "提前注册Coze账号",
        "思考：我每天/每周有什么重复性的事情想让AI帮我做？"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "概念引入", content: "什么是Agent？对比：Chatbot（一问一答）vs Agent（自动执行）", method: "对比讲解" },
      { time: "10-25min", segment: "演示", content: "教师现场搭建一个简单的'作业提醒Agent'（10分钟完成）", method: "现场演示" },
      { time: "25-40min", segment: "工具教学", content: "Coze界面介绍：Bot商店、工作流、知识库、触发器", method: "界面导览" },
      { time: "40-70min", segment: "设计实践", content: "学生设计自己的Agent（用'Agent设计画布'），教师辅导", method: "设计+辅导" },
      { time: "70-85min", segment: "搭建尝试", content: "开始搭建Agent（完成基础框架即可）", method: "实践" },
      { time: "85-90min", segment: "分享计划", content: "2-3人分享Agent设计思路；预告下周继续完善", method: "分享" }
    ],
    concepts: [
      {
        title: "Agent 与 Chatbot 的区别",
        teacherScript: "Chatbot 像个聪明的应答机，你不问它不说；Agent（智能体）就像个真正的助理，它有手有脚。你告诉它'每天早上7点告诉我天气'，它会自己看表、自己查天气、然后自己发微信给你，全程不需要你操心。",
        points: [
          "三个核心能力：思考（大模型的大脑）、工具（如搜网页、发邮件）、记忆（记住你喜欢吃什么）",
          "Chatbot：被动响应，一问一答",
          "Agent：主动执行，可以定时、触发、自动化",
          "Agent = 大脑（LLM）+ 手脚（工具）+ 记忆（知识库）"
        ]
      },
      {
        title: "Agent设计画布",
        points: [
          "名称：你的Agent叫什么名字？",
          "功能：它能帮我做什么？",
          "输入：我需要给它什么信息？",
          "处理：它需要经过哪些步骤？",
          "输出：它会给我什么结果？",
          "触发：什么时候启动？（手动/定时/事件）"
        ]
      }
    ],
    tasks: [
      {
        id: "task6-1",
        title: "填写Agent设计画布",
        description: "设计自己的Agent，明确功能、输入、输出",
        steps: ["确定Agent名称", "描述核心功能", "列出需要的输入", "设计处理流程", "确定触发方式"]
      },
      {
        id: "task6-2",
        title: "在Coze上搭建Agent",
        description: "按照设计画布，在Coze上实现基础框架",
        steps: ["注册/登录Coze", "创建新Bot", "设置基本信息", "添加知识库（如有）", "测试基础功能"]
      },
      {
        id: "task6-3",
        title: "分享Agent设计",
        description: "向小组展示你的Agent设计思路",
        steps: ["介绍Agent名称和功能", "说明解决的问题", "展示设计亮点", "听取反馈建议"]
      }
    ],
    homework: [
      "继续完善Agent，至少实现核心功能",
      "记录搭建过程中遇到的问题",
      "观看B站：搜索'Coze教程'或'扣子工作流'"
    ],
    resources: {
      bilibili: ["Coze扣子教程", "扣子工作流设计", "AI Agent入门2026", "自动化工作流"],
      links: [
        { name: "Coze扣子", url: "https://www.coze.cn", description: "字节跳动的AI Agent平台" }
      ]
    },
    tacitKnowledge: [
      "理解'自动化'的思维：把重复的事情交给机器",
      "培养'流程化'思考：把复杂任务拆解成步骤",
      "感受'设计vs使用'的区别——成为创造者"
    ],
    genderNote: "Agent设计不受性别限制：生活类Agent同样有价值，鼓励多元化的Agent创意"
  },
  {
    id: 7,
    title: "多媒体创作——AI是创意放大器",
    subtitle: "用AI创作图片、音乐、视频，让你的创意无限放大",
    phase: "进阶",
    week: 7,
    duration: "90分钟",
    difficulty: "中等",
    description: "学习使用AI工具进行多媒体创作：绘画、音乐、视频，制作自己的AI短片。",
    learningGoals: [
      "了解AI绘画工具（即梦、Midjourney）",
      "学会AI音乐生成（Suno、Udio）",
      "了解AI视频生成（可灵、Pika）",
      "掌握多媒体内容的组合应用"
    ],
    preparation: {
      teacher: [
        "测试即梦、可灵、Suno等工具",
        "准备版权说明资料",
        "打印'AI短片制作清单'",
        "准备示例：一个1分钟AI短片的完整制作流程"
      ],
      student: [
        "构思一个1分钟短片的主题（'未来的学校生活'或'我与AI的故事'）",
        "带上耳机"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "作品展示", content: "展示优秀Agent作业；简短讨论", method: "展示" },
      { time: "10-25min", segment: "能力展示", content: "教师演示：VLM识图→可灵生成视频→Suno生成音乐的全过程", method: "演示" },
      { time: "25-40min", segment: "工具介绍", content: "图片/视频(VLM/AIGC)、音乐(Music Gen)、语音(TTS)基础使用", method: "介绍" },
      { time: "40-50min", segment: "版权讲解", content: "AI生成内容(AIGC)的版权问题；什么是可以做的，什么要注意", method: "讲解" },
      { time: "50-80min", segment: "小组创作", content: "3-4人一组，制作1分钟AI短片", method: "小组创作" },
      { time: "80-90min", segment: "进度检查", content: "每组汇报进度；教师答疑", method: "检查" }
    ],
    concepts: [
      {
        title: "AI短片制作流程",
        points: [
          "脚本（10分钟）：用AI辅助写脚本",
          "分镜（15分钟）：确定每帧画面描述",
          "画面（30分钟）：用即梦/可灵生成图片和视频",
          "音乐（10分钟）：用Suno生成背景音乐",
          "剪辑（课后完成）：用剪映等工具合成"
        ]
      },
      {
        title: "AI版权注意事项",
        points: [
          "AI生成内容的版权归谁？目前还没有明确答案",
          "商业使用需谨慎，建议仅用于学习和个人创作",
          "不要生成有害、违法或侵犯他人肖像权的内容",
          "标注'AI辅助创作'是诚实的表现"
        ]
      }
    ],
    tasks: [
      {
        id: "task7-1",
        title: "AI绘画体验",
        description: "用即梦或类似工具生成一组主题图片",
        steps: ["选择绘画工具", "编写画面描述Prompt", "生成并筛选图片", "保存最佳作品"]
      },
      {
        id: "task7-2",
        title: "AI音乐生成",
        description: "用Suno生成一首背景音乐",
        steps: ["确定音乐风格", "编写音乐描述", "生成音乐", "下载保存"]
      },
      {
        id: "task7-3",
        title: "小组AI短片制作",
        description: "3-4人一组制作1分钟AI短片",
        steps: ["确定短片主题", "分工（脚本/画面/音乐/剪辑）", "各自完成部分", "合成最终作品"]
      }
    ],
    homework: [
      "小组完成1分钟AI短片制作",
      "准备下周展示（需要说明：哪些部分是AI做的，哪些是人做的）",
      "观看B站：搜索'AI视频制作'学习剪辑技巧"
    ],
    resources: {
      bilibili: ["即梦AI教程", "可灵AI视频", "Suno AI音乐", "AI短片制作流程", "剪映AI功能"],
      links: [
        { name: "即梦AI", url: "https://jimeng.jianying.com", description: "字节跳动的AI绘画/视频工具" },
        { name: "Suno", url: "https://www.suno.ai", description: "AI音乐生成工具" }
      ]
    },
    tacitKnowledge: [
      "理解'AI是放大器'——它放大的是你的创意，不是替代",
      "培养'AI+人工'的工作流思维",
      "感受不同AI工具的组合威力"
    ],
    genderNote: "鼓励多元化的创作主题，角色分工时避免刻板印象"
  },
  {
    id: 8,
    title: "AI伦理与安全——聪明地保护自己",
    subtitle: "学会安全使用AI，培养批判性思维",
    phase: "进阶",
    week: 8,
    duration: "90分钟",
    difficulty: "中等",
    description: "了解AI的局限性和风险，学会保护隐私，培养负责任地使用AI的意识。",
    learningGoals: [
      "了解AI的局限性和偏见",
      "学会保护个人隐私",
      "理解AI生成内容的版权问题",
      "培养批判性思维（识别AI幻觉）"
    ],
    preparation: {
      teacher: [
        "收集AI伦理相关的新闻案例",
        "准备'隐私风险评估表'",
        "准备讨论话题卡片",
        "准备家长信模板"
      ],
      student: [
        "回顾整个课程，思考：我用AI的过程中有什么担心？"
      ]
    },
    schedule: [
      { time: "0-15min", segment: "AI短片展映", content: "各组展示AI短片；投票选出'最佳创意''最佳技术''最佳故事'", method: "展映+投票" },
      { time: "15-35min", segment: "案例讨论", content: "讨论3个AI伦理案例（隐私泄露、虚假信息、版权争议）", method: "案例讨论" },
      { time: "35-55min", segment: "隐私工作坊", content: "'什么不该告诉AI'——填写隐私风险评估表；小组讨论", method: "工作坊" },
      { time: "55-75min", segment: "辩论活动", content: "小型辩论：'AI写作业算不算作弊？'", method: "辩论" },
      { time: "75-90min", segment: "总结与预告", content: "AI伦理原则总结；预告第三阶段项目制学习；发放家长信", method: "总结" }
    ],
    concepts: [
      {
        title: "AI伦理讨论案例",
        points: [
          "案例1：某学生把家庭住址和密码发给AI让他帮填表——讨论数据隐私",
          "案例2：AI生成了一篇'科学家证明喝可乐能长高'的新闻——讨论AI幻觉",
          "案例3：AI用著名画家的风格生成了一幅新画获奖——讨论版权问题"
        ]
      },
      {
        title: "AI使用四不原则",
        points: [
          "不泄露：绝不输入真实姓名、身份证、密码、家庭地址",
          "不轻信：AI给出的'事实'、'数字'、'文献'，必须自己验证",
          "不假装：如果你用AI写了作文，大方地标注'本文由AI辅助修改'",
          "不外包思想：AI是用来激发的，你的思想才是最重要的"
        ]
      }
    ],
    tasks: [
      {
        id: "task8-1",
        title: "隐私风险评估",
        description: "评估自己在使用AI时的隐私风险",
        steps: ["回顾自己输入过AI的信息", "识别敏感信息", "制定改进计划", "填写评估表"]
      },
      {
        id: "task8-2",
        title: "案例分析与讨论",
        description: "分析AI伦理案例，提出自己的看法",
        steps: ["阅读案例", "分析问题所在", "提出解决方案", "小组分享"]
      },
      {
        id: "task8-3",
        title: "制定个人AI使用守则",
        description: "编写自己的AI使用原则（3-5条）",
        steps: ["思考自己的AI使用场景", "确定核心原则", "写成简洁的守则", "与家长分享"]
      }
    ],
    homework: [
      "与家长讨论AI使用原则",
      "制定自己的'AI使用守则'（3-5条）",
      "思考：我想在最终项目中解决什么问题？",
      "观看B站：搜索'AI伦理'了解不同观点"
    ],
    resources: {
      bilibili: ["AI伦理讨论", "AI安全使用", "AI偏见", "AI版权争议"],
      links: [
        { name: "AI安全指南", url: "https://www.doubao.com", description: "了解AI安全使用建议" }
      ]
    },
    tacitKnowledge: [
      "培养'技术伦理意识'——能做什么 vs 应该做什么",
      "建立'批判性思维'——对AI输出保持健康的怀疑",
      "理解'责任'——使用AI的后果由人承担"
    ],
    genderNote: "讨论AI偏见时，可以涉及性别偏见案例，强调技术中立但使用者需要有意识"
  }
];

export default extendedLessons;
