// 第9-12课：项目实战阶段完整内容

import { Lesson } from '../types';

export const projectLessons: Lesson[] = [
  {
    id: 9,
    title: "项目启动——选题与规划",
    subtitle: "组队、选题、制定项目计划，开启你的AI项目之旅",
    phase: "实战",
    week: 9,
    duration: "120分钟",
    difficulty: "进阶",
    description: "学习如何选择项目主题、组建团队、制定项目规划。12个预设选题覆盖学习辅助、创意创作、生活服务、社会探索四大方向。",
    learningGoals: [
      "学会项目选题方法",
      "掌握团队协作和角色分工",
      "学会制定项目规划和时间管理",
      "理解项目管理的基本流程"
    ],
    preparation: {
      teacher: [
        "准备项目选题卡（12个预设选题）",
        "准备'项目规划模板'",
        "准备组队破冰游戏",
        "打印'角色职责说明'"
      ],
      student: [
        "思考：我最想用AI解决什么问题？",
        "回顾前8周，哪些工具我最感兴趣？"
      ]
    },
    schedule: [
      { time: "0-15min", segment: "选题介绍", content: "介绍12个预设选题；学生也可以自拟选题", method: "介绍" },
      { time: "15-30min", segment: "意向调查", content: "学生填写选题意向（第一志愿/第二志愿）", method: "填表" },
      { time: "30-45min", segment: "组队", content: "根据选题意向组队；每组3-4人；确保性别平衡", method: "组队" },
      { time: "45-60min", segment: "破冰", content: "团队破冰：互相认识，分配角色", method: "活动" },
      { time: "60-90min", segment: "规划", content: "使用'项目规划模板'，确定目标、里程碑、分工", method: "规划" },
      { time: "90-120min", segment: "咨询", content: "各组向教师汇报规划，获得反馈", method: "咨询" }
    ],
    concepts: [
      {
        title: "12个预设项目选题",
        points: [
          "学习辅助类：AI错题本、英语口语陪练、跨学科知识串联器",
          "创意创作类：班级电子杂志、AI音乐专辑、科幻微小说",
          "生活服务类：家庭智能助手、周末计划生成器、房间整理顾问",
          "社会探索类：校园热点分析、环保数据可视化、社区老人数字化助手"
        ]
      },
      {
        title: "团队角色职责",
        points: [
          "项目经理：把控进度，组织会议，对接教师",
          "研究员：查找资料，使用Deep Research，验证信息",
          "设计师：负责视觉、用户体验、展示材料",
          "技术实现：负责工具使用、代码/Agent搭建"
        ]
      }
    ],
    tasks: [
      {
        id: "task9-1",
        title: "确定项目选题",
        description: "从12个预设选题中选择，或自拟选题",
        steps: ["了解12个预设选题", "讨论团队兴趣", "确定最终选题", "填写选题登记表"]
      },
      {
        id: "task9-2",
        title: "组建项目团队",
        description: "组建3-4人团队，分配角色",
        steps: ["根据选题组队", "自我介绍", "分配角色", "建立沟通群"]
      },
      {
        id: "task9-3",
        title: "制定项目规划",
        description: "使用项目规划模板，制定详细计划",
        steps: ["明确项目目标", "确定里程碑", "分配任务", "制定时间表"]
      }
    ],
    homework: [
      "团队第一次线下/线上会议",
      "完善项目规划书",
      "收集相关资源"
    ],
    resources: {
      bilibili: ["项目管理入门", "团队协作技巧", "如何选择项目选题"],
      links: [
        { name: "项目规划模板", url: "#", description: "下载项目规划模板" }
      ]
    },
    tacitKnowledge: [
      "学会在兴趣和可行性之间找平衡",
      "理解团队协作比个人能力强更重要",
      "培养项目管理的基础思维"
    ],
    genderNote: "组队时确保性别平衡，角色分配不受性别限制"
  },
  {
    id: 10,
    title: "项目执行——开发与迭代",
    subtitle: "动手实践，遇到问题解决问题，持续迭代优化",
    phase: "实战",
    week: 10,
    duration: "90分钟",
    difficulty: "进阶",
    description: "进入项目开发阶段，学习如何执行项目计划、解决技术难题、进行迭代优化。",
    learningGoals: [
      "学会执行项目计划",
      "掌握解决技术问题的方法",
      "理解迭代开发的理念",
      "学会记录开发日志"
    ],
    preparation: {
      teacher: [
        "准备'技术咨询时段'（分时段预约）",
        "准备常见问题FAQ",
        "准备'进度检查表'"
      ],
      student: [
        "带着本周进展和遇到的问题"
      ]
    },
    schedule: [
      { time: "0-15min", segment: "进度汇报", content: "各组2分钟快速汇报：本周做了什么？遇到什么问题？", method: "汇报" },
      { time: "15-30min", segment: "问题共享", content: "各组将问题写在便利贴上，贴到'问题墙'", method: "活动" },
      { time: "30-60min", segment: "工作坊", content: "教师针对共性问题集中解答；个别辅导", method: "工作坊" },
      { time: "60-75min", segment: "同伴辅导", content: "进展快的组帮助进展慢的组（技术分享）", method: "同伴辅导" },
      { time: "75-90min", segment: "下周计划", content: "各组确定下周目标和所需支持", method: "计划" }
    ],
    concepts: [
      {
        title: "MVP（最小可行产品）理念",
        points: [
          "先做出能用的核心功能，再完善细节",
          "不要追求完美，先完成再完善",
          "通过用户反馈不断迭代",
          "每个迭代周期都要有可见的成果"
        ]
      },
      {
        title: "常见问题解决策略",
        points: [
          "技术难题：把错误信息给AI，让它帮忙 debug",
          "资源不足：简化功能，聚焦核心",
          "方向偏差：及时与教师沟通，调整方向",
          "团队冲突：明确分工，定期沟通"
        ]
      }
    ],
    tasks: [
      {
        id: "task10-1",
        title: "完成MVP开发",
        description: "开发出项目的最小可行版本",
        steps: ["确定核心功能", "快速开发", "测试可用性", "记录问题"]
      },
      {
        id: "task10-2",
        title: "解决技术难题",
        description: "记录并解决开发中遇到的技术问题",
        steps: ["记录问题", "尝试解决", "寻求帮助", "总结方法"]
      },
      {
        id: "task10-3",
        title: "撰写开发日志",
        description: "记录开发过程和使用的AI工具",
        steps: ["记录今日工作", "记录使用的AI工具", "记录遇到的问题", "记录解决方案"]
      }
    ],
    homework: [
      "继续项目开发",
      "记录开发日志（用到了哪些AI工具，遇到了什么问题）"
    ],
    resources: {
      bilibili: ["项目管理实战", "MVP开发方法", "如何解决技术难题"],
      links: [
        { name: "开发日志模板", url: "#", description: "下载开发日志模板" }
      ]
    },
    tacitKnowledge: [
      "感受'从0到1'的创造过程",
      "培养'遇到问题不慌张'的心态",
      "理解'迭代'比'一次完美'更实际"
    ],
    genderNote: "技术难题面前人人平等，鼓励互帮互助"
  },
  {
    id: 11,
    title: "项目冲刺——完善与准备展示",
    subtitle: "完善项目细节，准备展示材料，为最终展示会做足准备",
    phase: "实战",
    week: 11,
    duration: "90分钟",
    difficulty: "进阶",
    description: "进入项目冲刺阶段，完善项目细节，准备展示材料和展示技巧。",
    learningGoals: [
      "学会完善和优化项目",
      "掌握展示材料的制作方法",
      "学会展示和演讲技巧",
      "理解如何从用户角度优化产品"
    ],
    preparation: {
      teacher: [
        "准备'展示评分标准'",
        "准备展示设备（投影仪、音响等）",
        "邀请家长/嘉宾",
        "准备奖品和证书"
      ],
      student: [
        "项目基本完成，准备进入最后完善"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "展示培训", content: "讲解展示评分标准和注意事项", method: "讲解" },
      { time: "10-30min", segment: "模拟展示", content: "每组3分钟模拟展示，教师和其他组给出反馈", method: "模拟+反馈" },
      { time: "30-60min", segment: "冲刺完善", content: "根据反馈完善项目和展示材料", method: "实践" },
      { time: "60-75min", segment: "展示准备", content: "技术测试（确保能正常演示）、准备讲稿", method: "准备" },
      { time: "75-90min", segment: "彩排", content: "完整的展示彩排", method: "彩排" }
    ],
    concepts: [
      {
        title: "展示评分标准",
        points: [
          "创新性（20%）：想法是否有新意？",
          "AI使用（25%）：是否合理、有效地使用AI工具？",
          "完成度（25%）：项目是否可用/可展示？",
          "团队协作（15%）：团队分工是否明确？协作是否顺畅？",
          "展示效果（15%）：展示是否清晰、吸引人？"
        ]
      },
      {
        title: "展示必讲内容",
        points: [
          "项目是什么？解决什么问题？",
          "用到了哪些AI工具？（现场演示）",
          "AI帮了什么？人做了什么？",
          "遇到什么困难？如何解决的？",
          "如果再做一次，会怎么改进？"
        ]
      }
    ],
    tasks: [
      {
        id: "task11-1",
        title: "完善项目细节",
        description: "根据反馈完善项目功能和体验",
        steps: ["收集反馈", "确定优化点", "快速迭代", "测试验证"]
      },
      {
        id: "task11-2",
        title: "制作展示材料",
        description: "制作PPT、海报等展示材料",
        steps: ["设计展示结构", "制作PPT", "准备演示视频", "制作项目海报"]
      },
      {
        id: "task11-3",
        title: "准备展示讲稿",
        description: "撰写并练习展示讲稿",
        steps: ["撰写讲稿", "分配讲解任务", "练习展示", "准备问答"]
      }
    ],
    homework: [
      "最后完善项目",
      "准备展示讲稿（重点：AI帮了什么，人做了什么）",
      "邀请家长/朋友参加展示会"
    ],
    resources: {
      bilibili: ["演讲技巧", "如何制作好PPT", "项目展示技巧"],
      links: [
        { name: "展示评分标准", url: "#", description: "下载评分标准" }
      ]
    },
    tacitKnowledge: [
      "理解'完成比完美重要'",
      "学会从听众角度准备展示",
      "培养'推销'自己作品的能力"
    ],
    genderNote: "展示机会均等，鼓励每个成员都参与展示"
  },
  {
    id: 12,
    title: "项目展示会——成果与反思",
    subtitle: "展示项目成果，分享学习心得，获得结业证书",
    phase: "实战",
    week: 12,
    duration: "120分钟",
    difficulty: "进阶",
    description: "举办项目展示会，各组展示项目成果，评选最佳项目，颁发结业证书，进行课程总结和反思。",
    learningGoals: [
      "学会展示和表达项目成果",
      "学会欣赏和评价他人作品",
      "进行课程总结和反思",
      "获得成就感和自信心"
    ],
    preparation: {
      teacher: [
        "场地布置（作品展示区、演示区）",
        "展示设备测试",
        "奖品、证书、纪念品",
        "拍照/录像设备",
        "反馈问卷"
      ],
      student: [
        "项目最终版本",
        "展示材料",
        "正式着装（可选）"
      ]
    },
    schedule: [
      { time: "0-10min", segment: "开场", content: "教师介绍课程回顾、展示会流程", method: "开场" },
      { time: "10-80min", segment: "项目展示", content: "每组8分钟（5分钟展示+3分钟问答），共8组", method: "展示" },
      { time: "80-95min", segment: "中场休息", content: "自由参观作品展示区，交流", method: "休息" },
      { time: "95-105min", segment: "投票", content: "观众投票：最佳创意奖、最佳技术奖、最佳人气奖", method: "投票" },
      { time: "105-115min", segment: "颁奖", content: "教师颁奖+获奖感言", method: "颁奖" },
      { time: "115-120min", segment: "总结", content: "教师总结课程，颁发结业证书，合影", method: "总结" }
    ],
    concepts: [
      {
        title: "展示会奖项设置",
        points: [
          "最佳创意奖：想法最有新意",
          "最佳技术奖：AI工具使用最熟练",
          "最佳人气奖：观众投票最多",
          "最佳团队奖：协作最默契",
          "最佳展示奖：展示最清晰吸引人"
        ]
      },
      {
        title: "课程学习反思",
        points: [
          "这12周我学到了什么？",
          "AI对我来说意味着什么？",
          "我会如何继续使用AI？",
          "我想在AI领域继续探索什么？"
        ]
      }
    ],
    tasks: [
      {
        id: "task12-1",
        title: "正式项目展示",
        description: "在展示会上正式展示项目",
        steps: ["提前到场准备", "进行展示", "回答提问", "参观其他组项目"]
      },
      {
        id: "task12-2",
        title: "参与投票",
        description: "投票选出最佳项目",
        steps: ["观看所有展示", "根据标准评估", "投出你的一票"]
      },
      {
        id: "task12-3",
        title: "填写课程反馈",
        description: "填写课程反馈问卷",
        steps: ["回顾12周学习", "填写反馈问卷", "分享建议和感想"]
      }
    ],
    homework: [
      "填写课程反馈问卷",
      "加入校友社群，持续交流",
      "获得结业证书和项目作品集"
    ],
    resources: {
      bilibili: ["演讲自信技巧", "如何优雅地接受颁奖"],
      links: [
        { name: "课程反馈问卷", url: "#", description: "填写反馈" }
      ]
    },
    tacitKnowledge: [
      "感受'完成一个项目'的成就感",
      "学会庆祝自己的努力和成果",
      "理解'结束也是新的开始'"
    ],
    genderNote: "所有奖项评选公平透明，不受性别影响"
  }
];

export default projectLessons;
