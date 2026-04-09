import { Lesson } from '../types';

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "AI不只是聊天——看见更多可能",
    subtitle: "打破'AI=聊天'的认知，体验AI写歌、画画、写代码的震撼",
    phase: "破茧",
    week: 1,
    duration: "90分钟",
    difficulty: "入门",
    description: "打破'AI=聊天'的认知，体验AI写歌、画画、写代码的震撼。准备好被惊艳到了吗？",
    learningGoals: [
      "了解AI的多种应用场景",
      "体验AI生成内容的能力",
      "建立'AI作为创造工具'的认知",
      "激发对AI学习的兴趣"
    ],
    preparation: {
      teacher: [
        "测试所有AI工具账号，确保网络通畅",
        "准备演示视频（AI生成音乐、绘画、代码的短片）",
        "打印'AI超能力清单'模板"
      ],
      student: [
        "携带手机/平板（能访问豆包/DeepSeek）",
        "准备笔记本记录灵感"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "破冰", content: "自我介绍+分享'我用AI做过最酷的事'", method: "轮流发言" },
      { time: "10-25min", segment: "认知冲击", content: "播放AI演示视频；现场演示AI生成rap歌词", method: "演示+互动" },
      { time: "25-45min", segment: "工具探索", content: "分组体验3个不同AI工具", method: "轮换体验" },
      { time: "45-60min", segment: "概念讲解", content: "介绍大模型及五大核心感官", method: "讨论+板书" },
      { time: "60-75min", segment: "实践创作", content: "用AI生成'我的AI超能力清单'", method: "个人创作" },
      { time: "75-90min", segment: "分享展示", content: "自愿分享+投票选出'最创意'", method: "展示+投票" }
    ],
    concepts: [
      {
        title: "揭秘'AI大脑'——大模型101",
        teacherScript: "你们有没有想过，AI为什么能听懂我们说话？其实它就像一个读过全世界所有书的'超级图书馆管理员'...",
        points: [
          "大模型不是搜索引擎，而是一个'文字接龙游戏大师'",
          "输入层：把人类语言变成机器能懂的数字（Token）",
          "思考层：Transformer架构，亿万个神经元快速开会",
          "输出层：根据概率，一个字一个字地蹦出答案",
          "涌现：模型'看'过的书足够多时，会突然学会逻辑推理"
        ]
      },
      {
        title: "AI的五大感官",
        teacherScript: "如果大模型是AI的大脑，那它怎么感知这个世界呢？它有五种超能力感官。",
        points: [
          "ASR(听力)：语音转文字，比如用嘴说'帮我写个故事'",
          "TTS(表达)：文字转语音，比如让AI用周杰伦的声音念课文",
          "VLM(视觉)：看图说话，扔给它数学题截图能看懂",
          "OCR(识字)：把纸上的字'抠'下来变成电脑里的字",
          "Music Gen(音乐细胞)：告诉它风格，它就能自己作曲",
          "OMNI(全能大脑)：像GPT-4o，天生就能听、能看、能说"
        ]
      }
    ],
    tasks: [
      {
        id: "task1-1",
        title: "观看AI能力展示视频",
        description: "在B站搜索并观看：Suno AI音乐、即梦AI漫画、Cursor做游戏相关视频",
        steps: ["搜索'Suno AI音乐 2026'", "搜索'即梦AI 漫画生成'", "搜索'Cursor做游戏 零基础'"]
      },
      {
        id: "task1-2",
        title: "体验AI生成rap",
        description: "用豆包或DeepSeek生成一首关于学习的rap歌词",
        steps: ["打开豆包或DeepSeek", "输入：写一首关于中学生学习生活的rap歌词，要有节奏感，带点幽默", "试试让AI把rap唱出来"]
      },
      {
        id: "task1-3",
        title: "画出你的AI超能力清单",
        description: "在纸上写下你想用AI做的事，分学习、创作、生活、其他四个分类",
        steps: ["拿一张白纸", "写下4个分类：学习、创作、生活、其他", "每个分类写1-2个想法"]
      }
    ],
    homework: [
      "在家中找到一个想用AI解决的问题，下周分享",
      "观看B站视频：搜索'AI工具合集'，选择1个感兴趣的记录笔记"
    ],
    resources: {
      bilibili: ["AI工具合集2026", "AI还可以这样玩", "中学生学AI"],
      links: [
        { name: "豆包", url: "https://www.doubao.com", description: "字节跳动AI助手" },
        { name: "DeepSeek", url: "https://chat.deepseek.com", description: "深度求索AI" }
      ]
    },
    tacitKnowledge: [
      "感受AI的'可能性空间'——它不只是回答问题的机器",
      "培养'我想让AI帮我做XX'的思维习惯"
    ],
    genderNote: "确保演示案例涵盖多元兴趣（科技/艺术/学习/生活），鼓励女生分享技术类想法"
  },
  {
    id: 2,
    title: "Vibe Coding初体验——让代码为你跳舞",
    subtitle: "零编程基础也能创造！用AI辅助编程，30分钟做出你的第一个小程序",
    phase: "破茧",
    week: 2,
    duration: "90分钟",
    difficulty: "入门",
    description: "零编程基础也能创造！用AI辅助编程，30分钟做出你的第一个小程序。",
    learningGoals: [
      "理解Vibe Coding的概念",
      "学会使用AI编程工具",
      "完成第一个编程项目",
      "建立编程信心"
    ],
    preparation: {
      teacher: [
        "安装好Trae并测试",
        "准备3个演示用项目模板",
        "准备'需求描述卡'"
      ],
      student: [
        "提前下载Trae",
        "思考：我想做一个小工具/游戏/网页？"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "回顾", content: "分享上周'想用AI解决的问题'", method: "轮流发言" },
      { time: "10-25min", segment: "概念讲解", content: "什么是Vibe Coding？现场演示用3句话让AI生成计数器", method: "演示" },
      { time: "25-40min", segment: "工具熟悉", content: "Trae界面介绍；如何与AI对话编写代码", method: "手把手教学" },
      { time: "40-60min", segment: "项目选择", content: "学生选择项目类型，教师分组指导", method: "分组指导" },
      { time: "60-80min", segment: "创作时间", content: "学生在AI辅助下实现项目", method: "实践+辅导" },
      { time: "80-90min", segment: "成果展示", content: "自愿展示作品；讨论AI帮你做了什么", method: "展示+反思" }
    ],
    concepts: [
      {
        title: "Vibe Coding是什么？",
        teacherScript: "以前写代码，你得像个严谨的语法学家；现在写代码，你只需要像个大导演，把你的'感觉'告诉AI...",
        points: [
          "核心理念：你负责想象力和逻辑框架，AI负责敲代码",
          "前端：用户看到的界面，像房子的装修",
          "后端：处理逻辑的服务器，像水电管线",
          "数据库：存数据的地方，像储物间",
          "调试方法：报错了把错误信息复制给AI，让它自己修"
        ]
      }
    ],
    tasks: [
      {
        id: "task2-1",
        title: "安装编程工具",
        description: "下载并安装Trae（推荐）或准备豆包网页版",
        steps: ["访问trae.ai下载", "安装并打开", "熟悉界面"]
      },
      {
        id: "task2-2",
        title: "选择并完成一个项目",
        description: "选择石头剪刀布游戏、心情日记网页或实用小工具之一完成",
        steps: ["选择项目类型", "复制Prompt给AI", "运行并测试", "迭代改进"]
      },
      {
        id: "task2-3",
        title: "个性化你的作品",
        description: "添加至少1个个性化功能",
        steps: ["换按钮颜色", "加背景音乐", "改字体大小", "保存历史记录"]
      }
    ],
    homework: [
      "完善自己的项目，添加至少1个新功能",
      "准备一句话介绍'我的项目是什么'",
      "观看B站：搜索'Cursor教程'学习进阶技巧"
    ],
    resources: {
      bilibili: ["Cursor教程零基础", "AI编程入门2026", "30分钟做一个小游戏"],
      links: [
        { name: "Trae", url: "https://www.trae.ai", description: "字节跳动AI编程工具（推荐）" },
        { name: "豆包", url: "https://www.doubao.com", description: "备选方案，无需安装" }
      ]
    },
    tacitKnowledge: [
      "'描述需求'的手感：越具体的描述，AI输出越准确",
      "学会'读代码'比'写代码'更重要",
      "接受'不完美'：第一次生成的代码通常需要迭代"
    ],
    genderNote: "避免默认女生选日记、男生选游戏——展示所有选项时语气中立"
  },
  {
    id: 3,
    title: "Deep Research——AI是你的研究搭档",
    subtitle: "学会用AI深度研究，30分钟搞清楚一个新领域，培养批判性思维",
    phase: "破茧",
    week: 3,
    duration: "90分钟",
    difficulty: "简单",
    description: "学会用AI深度研究，30分钟搞清楚一个新领域，培养批判性思维。",
    learningGoals: [
      "掌握AI深度研究工具",
      "学会信息验证方法",
      "培养批判性思维",
      "完成一份微型研究报告"
    ],
    preparation: {
      teacher: [
        "准备Perplexity/秘塔AI账号",
        "打印'研究报告模板'",
        "准备3个示例话题"
      ],
      student: [
        "想好一个感兴趣的研究话题",
        "携带笔记本记录"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "回顾", content: "展示上周项目成果；讨论AI编程vs传统编程", method: "讨论" },
      { time: "10-25min", segment: "概念讲解", content: "传统搜索 vs AI深度研究；演示百度vs Perplexity", method: "对比演示" },
      { time: "25-40min", segment: "工具教学", content: "Perplexity/秘塔AI使用方法；如何追问、验证来源", method: "演示+练习" },
      { time: "40-70min", segment: "研究实践", content: "学生选择话题，用AI完成30分钟微型研究", method: "个人实践" },
      { time: "70-85min", segment: "制作报告", content: "用AI辅助生成PPT/思维导图；填写报告模板", method: "创作" },
      { time: "85-90min", segment: "快速分享", content: "2-3人分享研究发现", method: "分享" }
    ],
    concepts: [
      {
        title: "传统搜索 vs 深度研究",
        teacherScript: "用百度搜索，就像你在沙滩上捡贝壳；用AI深度研究，就像雇了一个博士智囊团...",
        points: [
          "百度搜索：找到什么算什么，很多是广告",
          "AI深度研究：挖出深海珍珠，还写成精美报告",
          "信息验证清单：AI提供的数据有来源链接吗？",
          "点开链接验证原始文章",
          "评估来源可靠性：官方网站vs个人博客"
        ]
      }
    ],
    tasks: [
      {
        id: "task3-1",
        title: "学习使用Perplexity/秘塔AI",
        description: "注册并熟悉AI深度研究工具",
        steps: ["访问perplexity.ai或metaso.cn", "注册账号", "尝试搜索一个问题"]
      },
      {
        id: "task3-2",
        title: "选择一个话题深度研究",
        description: "选择感兴趣的话题进行30分钟AI辅助研究",
        steps: ["选择话题", "提出研究问题", "使用AI搜索和追问", "记录关键发现"]
      },
      {
        id: "task3-3",
        title: "完成微型研究报告",
        description: "使用模板整理研究发现",
        steps: ["填写问题-来源-结论-待验证", "用AI生成思维导图", "准备1分钟分享"]
      }
    ],
    homework: [
      "用AI研究一个你感兴趣的话题，完成报告",
      "尝试验证AI给出的3个信息来源"
    ],
    resources: {
      bilibili: ["Perplexity教程", "AI深度研究技巧", "如何验证网络信息"],
      links: [
        { name: "Perplexity", url: "https://www.perplexity.ai", description: "AI搜索引擎" },
        { name: "秘塔AI搜索", url: "https://metaso.cn", description: "国产AI搜索" }
      ]
    },
    tacitKnowledge: [
      "学会提问比找到答案更重要",
      "AI可能'幻觉'——永远要验证关键信息",
      "批判性思维：不轻信、不盲拒"
    ]
  },
  {
    id: 4,
    title: "知识库魔法——打造你的第二大脑",
    subtitle: "建立个人知识库，让AI帮你整理笔记、错题、灵感",
    phase: "破茧",
    week: 4,
    duration: "90分钟",
    difficulty: "简单",
    description: "建立个人知识库，让AI帮你整理笔记、错题、灵感，打造第二大脑。",
    learningGoals: [
      "理解知识管理的价值",
      "学会使用知识库工具",
      "建立个人知识整理流程",
      "创建可用的知识库"
    ],
    preparation: {
      student: [
        "整理一些自己的笔记/错题/灵感",
        "准备好想要整理的内容"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "回顾", content: "分享上周研究报告", method: "分享" },
      { time: "10-25min", segment: "概念讲解", content: "什么是第二大脑？为什么需要知识管理？", method: "讲解" },
      { time: "25-45min", segment: "工具教学", content: "飞书文档/Notion/obsidian使用方法", method: "演示" },
      { time: "45-75min", segment: "实践", content: "创建自己的知识库，整理带来的内容", method: "实践" },
      { time: "75-90min", segment: "分享", content: "展示知识库结构，交流整理心得", method: "分享" }
    ],
    concepts: [
      {
        title: "第二大脑概念",
        points: [
          "大脑适合思考，不适合存储",
          "外化记忆：把信息存到外部系统",
          "知识复利：整理一次，受益多次",
          "连接思维：知识点之间建立链接"
        ]
      }
    ],
    tasks: [
      {
        id: "task4-1",
        title: "选择知识库工具",
        description: "选择适合自己的知识管理工具",
        steps: ["了解飞书文档/Notion/obsidian", "选择一个开始", "注册并创建空间"]
      },
      {
        id: "task4-2",
        title: "设计知识库结构",
        description: "创建分类，建立个人知识框架",
        steps: ["创建学习/生活/兴趣分类", "设置子分类", "建立标签系统"]
      },
      {
        id: "task4-3",
        title: "整理首批内容",
        description: "用AI辅助整理带来的笔记/错题",
        steps: ["拍照或输入内容", "用AI总结重点", "归档到对应分类"]
      }
    ],
    homework: [
      "继续完善知识库，至少整理10条内容",
      "尝试用AI总结一篇课文"
    ],
    resources: {
      bilibili: ["Notion入门教程", "第二大脑方法论", "飞书文档使用技巧"],
      links: [
        { name: "飞书文档", url: "https://www.feishu.cn", description: "团队协作+知识管理" },
        { name: "Notion", url: "https://www.notion.so", description: "个人知识库" }
      ]
    },
    tacitKnowledge: [
      "知识管理不是收藏，是整理和内化",
      "定期回顾比不断收集更重要",
      "用AI辅助总结，但思考要靠自己"
    ]
  }
];

// 导出第5-12课的基础信息（后续可补充完整内容）
export const lessonsPreview = [
  { id: 5, title: "Prompt工程——与AI对话的艺术", phase: "进阶", week: 5, difficulty: "中等" as const },
  { id: 6, title: "AI Agent——让AI为你工作", phase: "进阶", week: 6, difficulty: "中等" as const },
  { id: 7, title: "多媒体创作——AI是创意放大器", phase: "进阶", week: 7, difficulty: "中等" as const },
  { id: 8, title: "AI伦理与安全——聪明地保护自己", phase: "进阶", week: 8, difficulty: "中等" as const },
  { id: 9, title: "项目启动——选题与组队", phase: "实战", week: 9, difficulty: "进阶" as const },
  { id: 10, title: "项目执行——开发与迭代", phase: "实战", week: 10, difficulty: "进阶" as const },
  { id: 11, title: "项目冲刺——完善与准备展示", phase: "实战", week: 11, difficulty: "进阶" as const },
  { id: 12, title: "项目展示会——成果与反思", phase: "实战", week: 12, difficulty: "进阶" as const }
];

export function getLessonById(id: number): Lesson | undefined {
  return lessons.find(lesson => lesson.id === id);
}

export function getLessonsByPhase(phase: string): Lesson[] {
  return lessons.filter(lesson => lesson.phase === phase);
}

export function getAllLessons(): Lesson[] {
  return [...lessons];
}
