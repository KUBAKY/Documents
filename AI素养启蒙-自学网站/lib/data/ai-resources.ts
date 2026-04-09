// AI资源库 - 全球与中国优秀AI工具、模型、公司介绍

import { ResourceCategory, AIResource, VideoResource } from '../types';

// AI大模型资源
export const aiModels: AIResource[] = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    company: 'OpenAI',
    country: '美国',
    category: '大语言模型',
    description: '目前最强大的通用大语言模型之一，支持文本、代码、推理等多种任务。GPT-4在理解复杂指令、逻辑推理和创造性写作方面表现出色。',
    features: ['多模态能力', '强大的推理能力', '代码生成', '长文本处理'],
    website: 'https://openai.com/gpt-4',
    isRecommended: true,
    targetAudience: '通用用户、开发者、研究者',
    pricing: '付费订阅（ChatGPT Plus）'
  },
  {
    id: 'claude-3',
    name: 'Claude 3',
    company: 'Anthropic',
    country: '美国',
    category: '大语言模型',
    description: 'Anthropic推出的安全型AI助手，以 helpfulness（有帮助）、harmlessness（无害）、honesty（诚实）为设计原则。Claude在长篇文档处理和代码理解方面表现优秀。',
    features: ['超长上下文窗口', '强大的文档分析', '安全对齐', '代码理解'],
    website: 'https://claude.ai',
    isRecommended: true,
    targetAudience: '通用用户、企业用户、研究者',
    pricing: '免费版/付费版'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    company: 'Google',
    country: '美国',
    category: '多模态大模型',
    description: 'Google DeepMind推出的原生多模态大模型，从训练之初就支持文本、图像、音频、视频等多种模态。在推理和代码任务上表现突出。',
    features: ['原生多模态', '强大的推理', '与Google生态集成', '免费使用'],
    website: 'https://gemini.google.com',
    isRecommended: true,
    targetAudience: '通用用户、开发者',
    pricing: '免费版/付费版'
  },
  {
    id: 'deepseek',
    name: 'DeepSeek-V3',
    company: 'DeepSeek（深度求索）',
    country: '中国',
    category: '大语言模型',
    description: '中国AI公司深度求索推出的开源大模型，以极高的性价比和强大的推理能力著称。DeepSeek在数学推理和代码生成方面表现出色，且完全免费。',
    features: ['开源免费', '强大的推理能力', '代码生成优秀', '极高的性价比'],
    website: 'https://chat.deepseek.com',
    isRecommended: true,
    targetAudience: '通用用户、开发者、学生',
    pricing: '完全免费'
  },
  {
    id: 'doubao',
    name: '豆包',
    company: '字节跳动',
    country: '中国',
    category: '大语言模型',
    description: '字节跳动推出的AI助手，针对中文场景优化，支持多种实用功能。豆包在中文写作、日常问答和创意生成方面表现优秀，且完全免费。',
    features: ['中文优化', '完全免费', '功能丰富', '国内访问流畅'],
    website: 'https://www.doubao.com',
    isRecommended: true,
    targetAudience: '通用用户、学生、创作者',
    pricing: '完全免费'
  },
  {
    id: 'kimi',
    name: 'Kimi',
    company: 'Moonshot AI（月之暗面）',
    country: '中国',
    category: '大语言模型',
    description: '月之暗面科技推出的AI助手，以超长上下文窗口（200万字）著称，特别适合长文档分析和总结。在中文长文本处理方面表现优秀。',
    features: ['超长上下文（200万字）', '长文档分析', '网页解析', '免费使用'],
    website: 'https://kimi.moonshot.cn',
    isRecommended: true,
    targetAudience: '研究人员、学生、文档处理需求用户',
    pricing: '免费版/付费版'
  },
  {
    id: 'yi',
    name: 'Yi-34B',
    company: '零一万物',
    country: '中国',
    category: '开源大语言模型',
    description: '李开复创办的零一万物推出的开源大模型，在多项基准测试中表现优异。Yi模型以高质量的中文理解和生成能力著称。',
    features: ['开源可商用', '中文能力强', '多尺寸可选', '高性能'],
    website: 'https://www.lingyiwanwu.com',
    isRecommended: false,
    targetAudience: '开发者、企业用户',
    pricing: '开源免费'
  },
  {
    id: 'qwen',
    name: '通义千问',
    company: '阿里巴巴',
    country: '中国',
    category: '大语言模型',
    description: '阿里巴巴推出的AI大模型，针对中文场景深度优化。通义千问在电商、办公、编程等多个垂直领域有专门的优化版本。',
    features: ['中文深度优化', '阿里云集成', '多模态版本', '开源版本可用'],
    website: 'https://tongyi.aliyun.com',
    isRecommended: true,
    targetAudience: '通用用户、企业用户、开发者',
    pricing: '免费版/付费版'
  },
  {
    id: 'wenxin',
    name: '文心一言',
    company: '百度',
    country: '中国',
    category: '大语言模型',
    description: '百度推出的知识增强大语言模型，融合了百度搜索引擎的知识图谱能力。在事实问答和知识推理方面有独特优势。',
    features: ['知识增强', '与百度搜索集成', '多模态能力', '插件生态'],
    website: 'https://yiyan.baidu.com',
    isRecommended: true,
    targetAudience: '通用用户、中文用户',
    pricing: '免费版/付费版'
  }
];

// AI Agent平台
export const aiAgents: AIResource[] = [
  {
    id: 'coze',
    name: 'Coze（扣子）',
    company: '字节跳动',
    country: '中国',
    category: 'AI Agent平台',
    description: '字节跳动推出的AI Agent开发平台，用户可以通过可视化界面快速搭建自己的AI Bot。支持工作流、知识库、触发器等功能，无需编程即可创建复杂的AI应用。',
    features: ['可视化搭建', '工作流支持', '知识库集成', '插件生态', '免费使用'],
    website: 'https://www.coze.cn',
    isRecommended: true,
    targetAudience: '无编程基础用户、学生、创作者',
    pricing: '完全免费'
  },
  {
    id: 'dify',
    name: 'Dify',
    company: 'Dify',
    country: '中国',
    category: 'AI Agent平台',
    description: '开源的LLM应用开发平台，支持私有化部署。Dify提供了丰富的功能来构建AI应用，包括RAG知识库、Agent工作流、提示词编排等。',
    features: ['开源免费', '支持私有化部署', '强大的RAG能力', '多模型支持'],
    website: 'https://dify.ai',
    isRecommended: true,
    targetAudience: '开发者、企业用户',
    pricing: '开源免费/云服务付费'
  },
  {
    id: 'gpt-store',
    name: 'GPTs',
    company: 'OpenAI',
    country: '美国',
    category: 'AI Agent平台',
    description: 'OpenAI推出的GPT定制功能，用户可以基于GPT-4创建自己的定制版ChatGPT。支持知识库上传、自定义指令和API调用。',
    features: ['基于GPT-4', '简单易用', '知识库支持', 'GPT商店'],
    website: 'https://chat.openai.com/gpts',
    isRecommended: true,
    targetAudience: 'ChatGPT Plus用户',
    pricing: '需要ChatGPT Plus订阅'
  },
  {
    id: 'metaGPT',
    name: 'MetaGPT',
    company: 'MetaGPT',
    country: '中国',
    category: '多智能体框架',
    description: '开源的多智能体协作框架，模拟软件公司的组织架构，让多个AI Agent协作完成复杂任务。在自动化编程和项目开发领域有独特应用。',
    features: ['多智能体协作', '模拟软件公司', '自动化编程', '开源免费'],
    website: 'https://github.com/geekan/MetaGPT',
    isRecommended: false,
    targetAudience: '开发者、AI研究者',
    pricing: '开源免费'
  },
  {
    id: 'autoGPT',
    name: 'AutoGPT',
    company: 'AutoGPT',
    country: '全球开源',
    category: '自主AI Agent',
    description: '实验性的自主AI Agent项目，旨在让AI能够自主设定目标并完成复杂任务。虽然还在实验阶段，但展示了AI Agent的未来方向。',
    features: ['自主决策', '目标驱动', '互联网搜索', '开源实验性'],
    website: 'https://github.com/Significant-Gravitas/AutoGPT',
    isRecommended: false,
    targetAudience: 'AI研究者、开发者',
    pricing: '开源免费'
  }
];

// AI编程工具
export const aiCodingTools: AIResource[] = [
  {
    id: 'cursor',
    name: 'Cursor',
    company: 'Cursor',
    country: '美国',
    category: 'AI编程工具',
    description: '基于VS Code的AI编程编辑器，深度集成了GPT-4。支持代码生成、解释、重构、调试等功能，是目前最强大的AI编程工具之一。',
    features: ['基于VS Code', '深度GPT-4集成', '代码解释和重构', '智能补全'],
    website: 'https://cursor.sh',
    isRecommended: true,
    targetAudience: '开发者、程序员',
    pricing: '免费版/付费版'
  },
  {
    id: 'trae',
    name: 'Trae',
    company: '字节跳动',
    country: '中国',
    category: 'AI编程工具',
    description: '字节跳动推出的AI编程IDE，类似Cursor但针对国内用户优化。支持中文交互，国内访问流畅，完全免费。',
    features: ['完全免费', '中文优化', '国内访问流畅', '功能全面'],
    website: 'https://www.trae.ai',
    isRecommended: true,
    targetAudience: '开发者、学生、初学者',
    pricing: '完全免费'
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    company: 'GitHub + OpenAI',
    country: '美国',
    category: 'AI编程助手',
    description: 'GitHub与OpenAI合作推出的AI编程助手，集成在VS Code等编辑器中。基于数十亿行代码训练，提供智能代码补全。',
    features: ['代码智能补全', '多语言支持', 'IDE集成', '企业版本'],
    website: 'https://github.com/features/copilot',
    isRecommended: true,
    targetAudience: '开发者、程序员',
    pricing: '付费订阅'
  },
  {
    id: 'tongyilingma',
    name: '通义灵码',
    company: '阿里巴巴',
    country: '中国',
    category: 'AI编程助手',
    description: '阿里巴巴推出的AI编程助手，基于通义大模型。支持代码解释、生成、优化、单元测试生成等功能，针对中文开发者优化。',
    features: ['中文优化', '代码解释', '单元测试生成', '与阿里云集成'],
    website: 'https://tongyi.aliyun.com/lingma',
    isRecommended: true,
    targetAudience: '开发者、学生',
    pricing: '免费使用'
  },
  {
    id: 'codegeex',
    name: 'CodeGeeX',
    company: '智谱AI',
    country: '中国',
    category: 'AI编程助手',
    description: '智谱AI推出的开源AI编程助手，支持多种编程语言的代码生成、补全、注释生成等功能。完全免费开源。',
    features: ['开源免费', '多语言支持', '代码翻译', '注释生成'],
    website: 'https://codegeex.cn',
    isRecommended: true,
    targetAudience: '开发者、学生',
    pricing: '开源免费'
  }
];

// AI搜索工具
export const aiSearchTools: AIResource[] = [
  {
    id: 'perplexity',
    name: 'Perplexity',
    company: 'Perplexity AI',
    country: '美国',
    category: 'AI搜索引擎',
    description: 'AI驱动的搜索引擎，提供带有引用来源的答案。Perplexity能够理解复杂问题，搜索多个网页，并综合给出答案，适合深度研究。',
    features: ['带引用来源', '实时搜索', '深度研究模式', '多模态搜索'],
    website: 'https://www.perplexity.ai',
    isRecommended: true,
    targetAudience: '研究人员、学生、知识工作者',
    pricing: '免费版/付费版'
  },
  {
    id: 'metaso',
    name: '秘塔AI搜索',
    company: '秘塔科技',
    country: '中国',
    category: 'AI搜索引擎',
    description: '国产AI搜索引擎，提供思维导图、演示文稿等多种展示形式。针对中文内容优化，支持学术搜索。',
    features: ['中文优化', '思维导图展示', '演示模式', '学术搜索'],
    website: 'https://metaso.cn',
    isRecommended: true,
    targetAudience: '学生、研究人员',
    pricing: '免费使用'
  },
  {
    id: 'devv',
    name: 'Devv',
    company: 'Devv',
    country: '中国',
    category: '开发者AI搜索',
    description: '专为开发者设计的AI搜索引擎，针对编程和技术问题优化。支持代码搜索、技术文档查询等功能。',
    features: ['开发者优化', '代码搜索', '技术文档', '中文支持'],
    website: 'https://devv.ai',
    isRecommended: true,
    targetAudience: '开发者、程序员',
    pricing: '免费使用'
  }
];

// AI创作工具
export const aiCreativeTools: AIResource[] = [
  {
    id: 'suno',
    name: 'Suno',
    company: 'Suno',
    country: '美国',
    category: 'AI音乐生成',
    description: '目前最强大的AI音乐生成工具，可以根据文本描述生成完整的歌曲，包括人声、乐器、编曲等。生成的音乐质量令人惊叹。',
    features: ['完整歌曲生成', '人声合成', '多种风格', '免费额度'],
    website: 'https://www.suno.ai',
    isRecommended: true,
    targetAudience: '音乐创作者、视频制作者、爱好者',
    pricing: '免费版/付费版'
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    company: 'Midjourney',
    country: '美国',
    category: 'AI图像生成',
    description: '目前最知名的AI图像生成工具，以高质量的图像和艺术风格著称。Midjourney在创意设计和艺术创作领域广受欢迎。',
    features: ['高质量图像', '艺术风格', '社区作品', 'Discord集成'],
    website: 'https://www.midjourney.com',
    isRecommended: true,
    targetAudience: '设计师、艺术家、创意工作者',
    pricing: '付费订阅'
  },
  {
    id: 'jimeng',
    name: '即梦AI',
    company: '字节跳动',
    country: '中国',
    category: 'AI图像/视频生成',
    description: '字节跳动推出的AI创作工具，支持文生图、图生图、文生视频等功能。针对中文用户优化，国内访问流畅。',
    features: ['文生图/视频', '中文优化', '国内流畅', '与剪映集成'],
    website: 'https://jimeng.jianying.com',
    isRecommended: true,
    targetAudience: '创作者、视频制作者、学生',
    pricing: '免费版/付费版'
  },
  {
    id: 'keling',
    name: '可灵AI',
    company: '快手',
    country: '中国',
    category: 'AI视频生成',
    description: '快手推出的AI视频生成工具，支持图生视频、文生视频等功能。在视频生成的稳定性和质量方面表现优秀。',
    features: ['图生视频', '文生视频', '运镜控制', '中文优化'],
    website: 'https://klingai.kuaishou.com',
    isRecommended: true,
    targetAudience: '视频创作者、内容创作者',
    pricing: '免费版/付费版'
  },
  {
    id: 'sora',
    name: 'Sora',
    company: 'OpenAI',
    country: '美国',
    category: 'AI视频生成',
    description: 'OpenAI推出的AI视频生成模型，能够生成高质量、连贯的长视频。虽然还未完全开放，但展示了AI视频生成的未来方向。',
    features: ['高质量视频', '长视频生成', '物理世界模拟', '文本到视频'],
    website: 'https://openai.com/sora',
    isRecommended: false,
    targetAudience: '专业创作者、影视行业',
    pricing: '未完全开放'
  }
];

// AI知识库工具
export const aiKnowledgeTools: AIResource[] = [
  {
    id: 'notion',
    name: 'Notion',
    company: 'Notion',
    country: '美国',
    category: 'AI知识管理',
    description: '强大的知识管理工具，集成了AI功能（Notion AI）。支持笔记、数据库、维基、项目管理等多种功能，是建立个人知识库的绝佳选择。',
    features: ['全能型工具', 'AI写作助手', '数据库功能', '模板丰富'],
    website: 'https://www.notion.so',
    isRecommended: true,
    targetAudience: '知识工作者、学生、团队',
    pricing: '免费版/付费版'
  },
  {
    id: 'ima-copilot',
    name: 'ima.copilot',
    company: '腾讯',
    country: '中国',
    category: 'AI知识库',
    description: '腾讯推出的AI工作台，支持OCR识别、AI总结、知识问答等功能。特别适合学生整理笔记和错题。',
    features: ['OCR识别', 'AI总结', '笔记整理', '国内流畅'],
    website: 'https://ima.qq.com',
    isRecommended: true,
    targetAudience: '学生、知识工作者',
    pricing: '免费使用'
  },
  {
    id: 'flowus',
    name: 'FlowUs（息流）',
    company: '云网万方',
    country: '中国',
    category: 'AI知识管理',
    description: '国产Notion替代品，集成了AI功能。针对中文用户优化，国内访问流畅。',
    features: ['Notion-like体验', 'AI功能', '中文优化', '国内流畅'],
    website: 'https://www.flowus.cn',
    isRecommended: true,
    targetAudience: '学生、知识工作者',
    pricing: '免费版/付费版'
  }
];

// 按类别分组获取资源
export function getResourcesByCategory(category: string): AIResource[] {
  const allResources = [
    ...aiModels,
    ...aiAgents,
    ...aiCodingTools,
    ...aiSearchTools,
    ...aiCreativeTools,
    ...aiKnowledgeTools
  ];
  return allResources.filter(r => r.category === category);
}

// 获取推荐资源
export function getRecommendedResources(): AIResource[] {
  const allResources = [
    ...aiModels,
    ...aiAgents,
    ...aiCodingTools,
    ...aiSearchTools,
    ...aiCreativeTools,
    ...aiKnowledgeTools
  ];
  return allResources.filter(r => r.isRecommended);
}

// 获取中国AI资源
export function getChinaResources(): AIResource[] {
  const allResources = [
    ...aiModels,
    ...aiAgents,
    ...aiCodingTools,
    ...aiSearchTools,
    ...aiCreativeTools,
    ...aiKnowledgeTools
  ];
  return allResources.filter(r => r.country === '中国');
}

// 获取国际AI资源
export function getGlobalResources(): AIResource[] {
  const allResources = [
    ...aiModels,
    ...aiAgents,
    ...aiCodingTools,
    ...aiSearchTools,
    ...aiCreativeTools,
    ...aiKnowledgeTools
  ];
  return allResources.filter(r => r.country !== '中国');
}

// 导出所有资源
export function getAllAIResources(): AIResource[] {
  return [
    ...aiModels,
    ...aiAgents,
    ...aiCodingTools,
    ...aiSearchTools,
    ...aiCreativeTools,
    ...aiKnowledgeTools
  ];
}
