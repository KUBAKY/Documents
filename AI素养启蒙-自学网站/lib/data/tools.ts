import { Tool } from '../types';

export const tools: Tool[] = [
  {
    id: 'doubao',
    name: '豆包',
    icon: 'MessageCircle',
    description: '字节跳动推出的AI助手，支持聊天、写作、编程等多种功能，国内访问流畅',
    category: '效率',
    url: 'https://www.doubao.com',
    isRecommended: true,
    tutorial: '直接访问网站，无需注册即可使用基础功能'
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    icon: 'Brain',
    description: '深度求索开发的AI助手，推理能力强，适合深度研究和复杂问题',
    category: '研究',
    url: 'https://chat.deepseek.com',
    isRecommended: true,
    tutorial: '注册账号后即可使用，支持长文本输入'
  },
  {
    id: 'trae',
    name: 'Trae',
    icon: 'Code',
    description: '字节跳动推出的AI编程工具，支持代码生成、补全、解释等功能',
    category: '编程',
    url: 'https://www.trae.ai',
    isRecommended: true,
    tutorial: '下载安装后，用自然语言描述需求即可生成代码'
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    icon: 'Search',
    description: 'AI搜索引擎，提供带引用来源的答案，适合深度研究',
    category: '研究',
    url: 'https://www.perplexity.ai',
    tutorial: '直接输入问题，AI会搜索网络并给出带来源的回答'
  },
  {
    id: 'metaso',
    name: '秘塔AI搜索',
    icon: 'FileSearch',
    description: '国产AI搜索引擎，支持思维导图和演示模式',
    category: '研究',
    url: 'https://metaso.cn',
    tutorial: '输入问题，选择'简洁'或'详细'模式获取答案'
  },
  {
    id: 'suno',
    name: 'Suno',
    icon: 'Music',
    description: 'AI音乐生成工具，输入文字描述即可生成完整歌曲',
    category: '创作',
    url: 'https://www.suno.ai',
    tutorial: '描述你想要的音乐风格和主题，AI会自动生成'
  },
  {
    id: 'jimeng',
    name: '即梦AI',
    icon: 'Image',
    description: '字节跳动AI绘画工具，支持文生图、图生图',
    category: '创作',
    url: 'https://jimeng.jianying.com',
    tutorial: '输入画面描述，选择风格，生成图片'
  },
  {
    id: 'notion',
    name: 'Notion',
    icon: 'BookOpen',
    description: '强大的知识管理工具，支持笔记、数据库、协作',
    category: '效率',
    url: 'https://www.notion.so',
    tutorial: '创建页面，使用/命令快速插入各种内容块'
  },
  {
    id: 'feishu',
    name: '飞书文档',
    icon: 'Files',
    description: '团队协作和知识管理工具，支持文档、表格、思维导图',
    category: '效率',
    url: 'https://www.feishu.cn',
    tutorial: '创建文档，使用AI助手辅助写作和总结'
  },
  {
    id: 'cursor',
    name: 'Cursor',
    icon: 'Terminal',
    description: 'AI驱动的代码编辑器，适合专业开发',
    category: '编程',
    url: 'https://cursor.sh',
    tutorial: '安装后使用Cmd+K调出AI助手，描述需求生成代码'
  }
];

export function getToolsByCategory(category: string): Tool[] {
  return tools.filter(tool => tool.category === category);
}

export function getRecommendedTools(): Tool[] {
  return tools.filter(tool => tool.isRecommended);
}

export function getAllTools(): Tool[] {
  return tools;
}
