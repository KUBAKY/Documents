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
      },
      {
        title: "🌟 国内外优秀大模型巡礼",
        teacherScript: "AI的世界里有来自中国和全世界的'超级大脑'，它们各有特色，让我们认识一下它们！",
        points: [
          "🇨🇳 国内明星：Kimi（视觉智能体）、通义千问（全尺寸开源）、智谱GLM（专为Agent优化）、海螺AI（语音顶尖）、豆包（字节跳动）、DeepSeek（深度求索）",
          "🇨🇳 国内新秀：MiniMax（语音超强）、可灵AI（视频生成）、即梦AI（绘画创作）",
          "🌍 国际标杆：OpenAI的ChatGPT（全模态）、Anthropic的Claude（最聪明/长文本）、Google的Gemini（原生多模态）、xAI的Grok（幽默实时）",
          "💡 使用建议：国内大模型无需科学上网，建议优先体验；国际大模型是行业标杆，有条件可以尝试对比",
          "🎯 选择原则：没有最好的模型，只有最适合你需求的模型，多尝试才能找到最顺手的"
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
        description: "用豆包、DeepSeek或其他大模型生成一首关于学习的rap歌词",
        steps: ["选择一个国内大模型：豆包、Kimi、通义千问、智谱GLM或DeepSeek", "输入：写一首关于中学生学习生活的rap歌词，要有节奏感，带点幽默", "试试让AI把rap唱出来或朗读出来"]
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
      bilibili: ["AI工具合集2026", "AI还可以这样玩", "中学生学AI", "国产大模型对比", "ChatGPT入门教程"],
      links: [
        { name: "豆包", url: "https://www.doubao.com", description: "字节跳动AI助手" },
        { name: "DeepSeek", url: "https://chat.deepseek.com", description: "深度求索AI" },
        { name: "Kimi", url: "https://kimi.moonshot.cn", description: "月之暗面，视觉智能体与超长上下文" },
        { name: "通义千问", url: "https://tongyi.aliyun.com/qianwen", description: "阿里云，全尺寸开源大模型" },
        { name: "智谱GLM", url: "https://chatglm.cn", description: "清华系，专为Agent优化" }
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
        "测试豆包编程功能并准备演示",
        "准备3个演示用项目模板",
        "准备'需求描述卡'"
      ],
      student: [
        "准备豆包账号（国内首选，无需安装）或下载Trae（需科学上网）",
        "思考：我想做一个小工具/游戏/网页？"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "回顾", content: "分享上周'想用AI解决的问题'", method: "轮流发言" },
      { time: "10-25min", segment: "概念讲解", content: "什么是Vibe Coding？现场演示用3句话让AI生成计数器", method: "演示" },
      { time: "25-40min", segment: "工具熟悉", content: "豆包/Trae界面介绍；如何与AI对话编写代码（国内学生优先使用豆包）", method: "手把手教学" },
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
        title: "准备编程工具",
        description: "打开豆包网页版（国内首选）或下载Trae（需科学上网）",
        steps: ["国内用户：打开doubao.com，点击编程功能", "有条件用户：访问trae.ai下载安装", "熟悉界面和基本操作"]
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
      "观看B站：搜索'豆包编程教程'或'Trae教程'学习进阶技巧"
    ],
    resources: {
      bilibili: ["Trae教程零基础", "AI编程入门2026", "30分钟做一个小游戏"],
      links: [
  { name: "豆包", url: "https://www.doubao.com", description: "**国内首选** - 无需安装，网页直接使用" },
        { name: "通义灵码", url: "https://tongyi.aliyun.com/lingma", description: "**国内推荐** - 阿里云出品，VSCode插件" },
        { name: "CodeGeeX", url: "https://codegeex.cn", description: "**国内推荐** - 智谱AI出品，完全免费" },
        { name: "Trae", url: "https://www.trae.ai", description: "字节出品功能强，trae.ai需科学上网" }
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
      bilibili: ["Perplexity教程", "秘塔AI搜索教程", "AI深度研究技巧", "如何验证网络信息"],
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
      bilibili: ["Notion入门教程", "飞书文档使用技巧", "第二大脑方法论", "Obsidian知识库"],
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

// 第5-12周课程（基础信息，完整内容后续补充）
const lessonsPart2: Lesson[] = [
  {
    id: 5,
    title: "Prompt工程——与AI对话的艺术",
    subtitle: "学会写出让AI秒懂的指令，让AI输出质量提升10倍",
    phase: "进阶",
    week: 5,
    duration: "90分钟",
    difficulty: "中等",
    description: "掌握Prompt工程技巧，学会与AI高效对话，让AI准确理解你的需求。",
    learningGoals: [
      "理解Prompt工程的核心原理",
      "掌握结构化提示词写法",
      "学会使用Few-shot示例",
      "建立个人提示词库"
    ],
    preparation: {
      student: [
        "回顾前4周使用AI的经验",
        "准备几个自己常用的提示词"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "回顾", content: "分享使用AI时遇到的'鸡同鸭讲'经历", method: "讨论" },
      { time: "10-30min", segment: "概念讲解", content: "Prompt工程四大原则：清晰、具体、结构化、迭代", method: "讲解+示例" },
      { time: "30-50min", segment: "技巧学习", content: "角色设定、任务分解、输出格式控制", method: "演示+练习" },
      { time: "50-75min", segment: "实践", content: "优化自己的提示词，对比效果", method: "个人实践" },
      { time: "75-90min", segment: "分享", content: "展示优化前后的提示词和效果", method: "分享" }
    ],
    concepts: [
      {
        title: "Prompt工程四原则",
        points: [
          "清晰：明确告诉AI你要什么",
          "具体：给出细节和约束条件",
          "结构化：使用分隔符、列表等组织信息",
          "迭代：根据输出不断调整提示词"
        ]
      }
    ],
    tasks: [
      {
        id: "task5-1",
        title: "学习结构化提示词",
        description: "学习使用角色-任务-约束-输出格式的结构",
        steps: ["了解CO-STAR框架", "练习写结构化提示词", "对比效果差异"]
      },
      {
        id: "task5-2",
        title: "建立提示词模板库",
        description: "收集整理常用场景的提示词模板",
        steps: ["分类整理提示词", "建立模板文件", "标注使用场景"]
      }
    ],
    homework: [
      "优化之前用过的3个提示词",
      "尝试用Few-shot方法让AI学习你的写作风格"
    ],
    resources: {
      bilibili: ["Prompt工程入门", "结构化提示词写法"],
      links: [
        { name: "Prompt指南", url: "https://www.promptingguide.ai/zh", description: "提示词工程完整指南" }
      ]
    },
    tacitKnowledge: [
      "好的提示词是迭代出来的，不是一次写成的",
      "让AI扮演专家角色通常能得到更好的回答"
    ]
  },
  {
    id: 6,
    title: "AI Agent——让AI为你工作",
    subtitle: "搭建能自主完成任务的AI助手，解放你的时间",
    phase: "进阶",
    week: 6,
    duration: "90分钟",
    difficulty: "中等",
    description: "了解AI Agent概念，学习使用Coze、Dify等平台搭建简单的AI自动化工作流。",
    learningGoals: [
      "理解AI Agent与聊天的区别",
      "学会使用Agent搭建平台",
      "创建第一个AI工作流",
      "了解Agent的应用场景"
    ],
    preparation: {
      student: [
        "注册Coze或Dify账号",
        "思考一个想要自动化的任务"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "回顾", content: "回顾Prompt工程学习成果", method: "快速分享" },
      { time: "10-25min", segment: "概念讲解", content: "什么是AI Agent？它能做什么？", method: "讲解+演示" },
      { time: "25-45min", segment: "平台教学", content: "Coze/Dify基础操作，创建第一个Bot", method: "手把手教学" },
      { time: "45-75min", segment: "实践", content: "搭建简单的信息收集或处理Agent", method: "实践" },
      { time: "75-90min", segment: "分享", content: "展示Agent功能，交流使用场景", method: "分享" }
    ],
    concepts: [
      {
        title: "AI Agent概念",
        points: [
          "Agent能自主规划、使用工具、完成任务（如Claude Code、Operator）",
          "与单次对话不同，Agent有记忆和目标（如AutoGLM、Kimi-Researcher）",
          "常见组件：LLM大脑、工具、记忆、规划",
          "应用场景：编程辅助、自动研究、数据处理"
        ]
      }
    ],
    tasks: [
      {
        id: "task6-1",
        title: "创建第一个Bot",
        description: "在Coze或Dify上创建一个简单对话机器人",
        steps: ["注册并登录平台", "创建新Bot", "设置角色和提示词", "测试对话"]
      },
      {
        id: "task6-2",
        title: "添加工具能力",
        description: "为Bot添加搜索、计算或数据处理能力",
        steps: ["了解可用插件", "添加需要的工具", "测试工具调用"]
      }
    ],
    homework: [
      "完善自己的Bot，添加至少2个功能",
      "思考：哪些日常任务可以用Agent自动化？"
    ],
    resources: {
      bilibili: ["Coze使用教程", "AI Agent入门", "Dify搭建指南"],
      links: [
        { name: "Coze", url: "https://www.coze.cn", description: "字节跳动AI Bot平台" },
        { name: "Dify", url: "https://dify.ai", description: "开源LLM应用开发平台" }
      ]
    },
    tacitKnowledge: [
      "Agent的价值在于把重复性工作自动化",
      "好的Agent需要清晰的任务边界和错误处理"
    ]
  },
  {
    id: 7,
    title: "多媒体创作——AI是创意放大器",
    subtitle: "用AI生成图片、音乐、视频，释放你的创作潜能",
    phase: "进阶",
    week: 7,
    duration: "90分钟",
    difficulty: "中等",
    description: "探索AI在多媒体创作中的应用，学习使用AI生成图片、音乐和视频。",
    learningGoals: [
      "掌握AI绘画工具的使用",
      "学会用AI生成音乐",
      "了解AI视频生成技术",
      "创作一件多媒体作品"
    ],
    preparation: {
      student: [
        "想好一个创作主题",
        "收集参考素材"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "回顾", content: "展示Agent成果，引出多媒体创作", method: "分享" },
      { time: "10-25min", segment: "AI绘画", content: "即梦、Midjourney、Stable Diffusion使用方法", method: "演示" },
      { time: "25-40min", segment: "AI音乐", content: "Suno、Udio音乐生成技巧", method: "演示+练习" },
      { time: "40-60min", segment: "AI视频", content: "可灵、Runway视频生成介绍", method: "演示" },
      { time: "60-85min", segment: "创作", content: "用AI创作图片或音乐作品", method: "实践" },
      { time: "85-90min", segment: "展示", content: "快速展示作品", method: "展示" }
    ],
    concepts: [
      {
        title: "AI多媒体创作原理",
        points: [
          "AI绘画：文本到图像的扩散模型",
          "提示词结构：主体+风格+细节+参数",
          "AI音乐：基于提示词和参考音频生成",
          "AI视频：图片/文本到视频的生成技术"
        ]
      }
    ],
    tasks: [
      {
        id: "task7-1",
        title: "创作AI图片",
        description: "用AI生成一组主题图片",
        steps: ["选择绘画工具", "编写提示词", "生成并迭代", "保存最佳作品"]
      },
      {
        id: "task7-2",
        title: "生成AI音乐",
        description: "用Suno或Udio生成一首歌曲",
        steps: ["选择音乐工具", "编写歌词和风格提示", "生成音乐", "下载保存"]
      }
    ],
    homework: [
      "完成一件完整的多媒体作品（图+音乐）",
      "探索：还有哪些AI创作工具值得尝试？"
    ],
    resources: {
      bilibili: ["即梦AI教程", "Suno音乐生成", "可灵AI视频制作"],
      links: [
        { name: "即梦AI", url: "https://jimeng.jianying.com", description: "字节AI绘画工具" },
        { name: "Suno", url: "https://www.suno.ai", description: "AI音乐生成" },
        { name: "可灵AI", url: "https://klingai.com", description: "AI视频生成" }
      ]
    },
    tacitKnowledge: [
      "AI创作不是替代创意，而是放大创意",
      "提示词的艺术性决定了输出的质量"
    ]
  },
  {
    id: 8,
    title: "AI伦理与安全——聪明地保护自己",
    subtitle: "了解AI的局限和风险，学会负责任地使用AI",
    phase: "进阶",
    week: 8,
    duration: "90分钟",
    difficulty: "中等",
    description: "探讨AI的伦理问题、隐私风险和安全隐患，培养负责任使用AI的意识。",
    learningGoals: [
      "了解AI幻觉及其风险",
      "认识隐私和数据安全问题",
      "理解AI偏见和公平性",
      "建立负责任的AI使用观"
    ],
    preparation: {
      student: [
        "思考：AI会犯错吗？",
        "准备一个自己遇到的AI问题"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "案例引入", content: "展示AI幻觉案例，引发思考", method: "讨论" },
      { time: "10-30min", segment: "AI幻觉", content: "什么是AI幻觉？如何识别和应对？", method: "讲解+练习" },
      { time: "30-50min", segment: "隐私安全", content: "AI时代的隐私保护，哪些信息不能输入AI？", method: "讲解+讨论" },
      { time: "50-70min", segment: "伦理讨论", content: "AI偏见、版权、学术诚信等议题", method: "小组讨论" },
      { time: "70-90min", segment: "总结", content: "制定个人AI使用准则", method: "分享" }
    ],
    concepts: [
      {
        title: "AI风险与应对",
        points: [
          "AI幻觉：AI会自信地编造虚假信息",
          "应对方法：交叉验证、检查来源、保持怀疑",
          "隐私风险：不要在AI中输入敏感个人信息",
          "版权问题：AI生成内容的版权归属仍不明确"
        ]
      }
    ],
    tasks: [
      {
        id: "task8-1",
        title: "识别AI幻觉",
        description: "学习识别AI输出的可疑信息",
        steps: ["观察AI回答中的警告信号", "学会验证事实性陈述", "练习质疑和追问"]
      },
      {
        id: "task8-2",
        title: "制定使用准则",
        description: "为自己制定AI使用的安全准则",
        steps: ["列出不能告诉AI的信息", "确定需要验证的场景", "写下自己的使用原则"]
      }
    ],
    homework: [
      "整理一份'AI安全使用手册'",
      "与家人分享AI使用的注意事项"
    ],
    resources: {
      bilibili: ["AI幻觉揭秘", "AI伦理讨论", "如何验证信息真假"],
      links: [
        { name: "AI安全指南", url: "https://www.baidu.com/s?wd=AI安全使用", description: "了解AI安全知识" }
      ]
    },
    tacitKnowledge: [
      "对AI保持适度怀疑是明智的",
      "负责任地使用AI是数字公民的素养"
    ]
  },
  {
    id: 9,
    title: "项目启动——选题与组队",
    subtitle: "找到你想解决的问题，组建你的AI创作团队",
    phase: "实战",
    week: 9,
    duration: "90分钟",
    difficulty: "进阶",
    description: "开始实战项目，选择感兴趣的课题，组建团队，制定项目计划。",
    learningGoals: [
      "学会项目选题方法",
      "组建高效协作团队",
      "制定可行的项目计划",
      "明确分工和责任"
    ],
    preparation: {
      student: [
        "思考想解决的问题",
        "准备项目想法"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "项目介绍", content: "介绍实战项目要求和评估标准", method: "讲解" },
      { time: "10-30min", segment: "选题工作坊", content: "头脑风暴，寻找有价值的项目选题", method: "小组讨论" },
      { time: "30-50min", segment: "组队", content: "根据兴趣和技能组队", method: "自由组合" },
      { time: "50-75min", segment: "项目规划", content: "制定项目计划，明确分工", method: "团队工作" },
      { time: "75-90min", segment: "汇报", content: "各组汇报项目选题和计划", method: "汇报" }
    ],
    concepts: [
      {
        title: "项目选题原则",
        points: [
          "有价值：解决真实问题",
          "可实现：在时间和能力范围内",
          "有创新：体现AI应用的特色",
          "有意义：对他人或自己有帮助"
        ]
      }
    ],
    tasks: [
      {
        id: "task9-1",
        title: "确定项目选题",
        description: "选择一个有价值且可行的项目主题",
        steps: ["头脑风暴想法", "评估可行性", "确定最终选题"]
      },
      {
        id: "task9-2",
        title: "组建团队",
        description: "找到志同道合的伙伴",
        steps: ["寻找互补技能的队友", "明确团队分工", "建立沟通机制"]
      }
    ],
    homework: [
      "完善项目提案文档",
      "准备下周开发所需的工具和环境"
    ],
    resources: {
      bilibili: ["项目管理入门", "如何选择项目选题"],
      links: []
    },
    tacitKnowledge: [
      "好的开始是成功的一半",
      "团队协作需要清晰的分工和沟通"
    ]
  },
  {
    id: 10,
    title: "项目执行——开发与迭代",
    subtitle: "用AI工具实现你的创意，在实践中解决问题",
    phase: "实战",
    week: 10,
    duration: "90分钟",
    difficulty: "进阶",
    description: "进入项目开发阶段，使用AI工具实现项目功能，不断迭代优化。",
    learningGoals: [
      "掌握AI辅助项目开发流程",
      "学会敏捷迭代方法",
      "解决实际开发问题",
      "跟踪项目进度"
    ],
    preparation: {
      student: [
        "准备好开发工具",
        "回顾项目计划"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "计划回顾", content: "各组回顾项目计划和当前进度", method: "汇报" },
      { time: "10-60min", segment: "开发时间", content: "使用AI工具进行项目开发", method: "实践+辅导" },
      { time: "60-75min", segment: "中期检查", content: "展示当前成果，识别问题和风险", method: "汇报" },
      { time: "75-90min", segment: "调整计划", content: "根据进度调整计划，分配下周任务", method: "团队讨论" }
    ],
    concepts: [
      {
        title: "敏捷开发原则",
        points: [
          "小步快跑：快速实现核心功能",
          "持续迭代：根据反馈不断改进",
          "拥抱变化：计划可以灵活调整",
          "团队协作：及时沟通和同步"
        ]
      }
    ],
    tasks: [
      {
        id: "task10-1",
        title: "MVP开发",
        description: "开发项目的最小可行产品",
        steps: ["确定核心功能", "快速实现", "测试基本流程"]
      },
      {
        id: "task10-2",
        title: "问题解决",
        description: "记录并解决开发中遇到的问题",
        steps: ["记录问题", "用AI辅助寻找方案", "验证解决方案"]
      }
    ],
    homework: [
      "继续开发项目，完成核心功能",
      "准备下周展示的中期成果"
    ],
    resources: {
      bilibili: ["项目管理工具", "敏捷开发方法"],
      links: []
    },
    tacitKnowledge: [
      "完成比完美更重要",
      "遇到问题是正常的，关键是解决问题的方法"
    ]
  },
  {
    id: 11,
    title: "项目冲刺——完善与准备展示",
    subtitle: "最后的打磨，让你的项目闪闪发光",
    phase: "实战",
    week: 11,
    duration: "90分钟",
    difficulty: "进阶",
    description: "进入项目冲刺阶段，完善功能，优化体验，准备最终展示。",
    learningGoals: [
      "完善项目功能和细节",
      "优化用户体验",
      "准备项目展示",
      "制作演示材料"
    ],
    preparation: {
      student: [
        "准备展示所需的材料",
        "完善项目文档"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "进度检查", content: "各组汇报当前完成情况", method: "汇报" },
      { time: "10-30min", segment: "完善指导", content: "如何打磨细节，提升项目质量", method: "讲解" },
      { time: "30-60min", segment: "冲刺开发", content: "最后的完善和优化", method: "实践" },
      { time: "60-80min", segment: "展示准备", content: "制作PPT/演示视频，准备演讲稿", method: "准备" },
      { time: "80-90min", segment: "彩排", content: "各组进行展示彩排，互相反馈", method: "彩排" }
    ],
    concepts: [
      {
        title: "项目收尾要点",
        points: [
          "功能完整：核心功能都能正常运行",
          "体验流畅：用户使用起来没有障碍",
          "展示清晰：让观众理解你的项目价值",
          "文档齐全：项目有完整的说明"
        ]
      }
    ],
    tasks: [
      {
        id: "task11-1",
        title: "功能完善",
        description: "完成所有计划的功能，修复bug",
        steps: ["功能检查", "bug修复", "体验优化"]
      },
      {
        id: "task11-2",
        title: "准备展示",
        description: "制作展示材料，准备演讲",
        steps: ["制作PPT/视频", "准备演示脚本", "排练时间控制"]
      }
    ],
    homework: [
      "完成项目最终版本",
      "准备下周的项目展示"
    ],
    resources: {
      bilibili: ["如何讲好项目演示", "PPT制作技巧"],
      links: []
    },
    tacitKnowledge: [
      "细节决定成败",
      "好的展示能让项目价值被看见"
    ]
  },
  {
    id: 12,
    title: "项目展示会——成果与反思",
    subtitle: "展示你的AI作品，分享成长与收获",
    phase: "实战",
    week: 12,
    duration: "90分钟",
    difficulty: "进阶",
    description: "进行项目展示，分享学习成果，回顾整个学习旅程，展望未来。",
    learningGoals: [
      "自信地展示项目成果",
      "总结学习收获",
      "反思成长与不足",
      "规划未来学习方向"
    ],
    preparation: {
      student: [
        "准备好展示材料",
        "准备好分享内容"
      ]
    },
    schedule: [
      { time: "0-5min", segment: "开场", content: "介绍展示会流程和评分标准", method: "讲解" },
      { time: "5-60min", segment: "项目展示", content: "各组进行项目展示（每组5-7分钟）", method: "展示" },
      { time: "60-75min", segment: "互评投票", content: "组间互评，投票选出最佳项目", method: "投票" },
      { time: "75-90min", segment: "总结回顾", content: "回顾12周学习历程，颁发证书，展望未来", method: "总结" }
    ],
    concepts: [
      {
        title: "学习回顾",
        points: [
          "从AI小白到能独立完成项目",
          "掌握了多种AI工具和方法",
          "建立了AI思维和使用习惯",
          "未来学习方向：继续深入感兴趣的领域"
        ]
      }
    ],
    tasks: [
      {
        id: "task12-1",
        title: "项目展示",
        description: "向同学展示你的项目成果",
        steps: ["按时展示", "清晰讲解", "回答问题"]
      },
      {
        id: "task12-2",
        title: "学习总结",
        description: "写下12周的学习收获和感想",
        steps: ["回顾学习历程", "总结收获", "规划未来"]
      }
    ],
    homework: [
      "完成学习总结",
      "思考：接下来想深入学习哪个方向？"
    ],
    resources: {
      bilibili: ["演讲技巧", "项目展示案例"],
      links: []
    },
    tacitKnowledge: [
      "展示是学习的最好方式之一",
      "12周只是开始，AI学习之路还很长"
    ]
  }
];

// 合并所有课程
export const allLessons: Lesson[] = [...lessons, ...lessonsPart2];

export function getLessonById(id: number): Lesson | undefined {
  return allLessons.find(lesson => lesson.id === id);
}

export function getLessonsByPhase(phase: string): Lesson[] {
  return allLessons.filter(lesson => lesson.phase === phase);
}

export function getAllLessons(): Lesson[] {
  return [...allLessons];
}
