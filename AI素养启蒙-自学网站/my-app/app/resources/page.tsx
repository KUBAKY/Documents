'use client';

import { motion } from 'framer-motion';
import { FolderOpen, ExternalLink, Video, FileText, Download } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { useProgress } from '@/hooks/useProgress';
import { lessons } from '@/lib/data/lessons';

const bilibiliResources = [
  {
    category: 'AI入门',
    keywords: ['AI工具合集2026', 'AI还可以这样玩', '中学生学AI'],
    description: '了解AI的基础概念和趣味应用',
  },
  {
    category: '编程学习',
    keywords: ['Cursor教程零基础', 'AI编程入门2026', '30分钟做一个小游戏'],
    description: 'Vibe Coding和AI辅助编程教程',
  },
  {
    category: '深度研究',
    keywords: ['Perplexity教程', 'AI深度研究技巧', '如何验证网络信息'],
    description: '学习使用AI工具进行深度研究',
  },
  {
    category: '知识管理',
    keywords: ['Notion入门教程', '第二大脑方法论', '飞书文档使用技巧'],
    description: '个人知识库搭建方法',
  },
];

const externalLinks = [
  {
    name: 'Trae官网',
    url: 'https://www.trae.ai',
    description: '字节跳动AI编程工具',
  },
  {
    name: '豆包',
    url: 'https://www.doubao.com',
    description: '字节跳动AI助手',
  },
  {
    name: 'DeepSeek',
    url: 'https://chat.deepseek.com',
    description: '深度求索AI助手',
  },
  {
    name: 'Perplexity',
    url: 'https://www.perplexity.ai',
    description: 'AI搜索引擎',
  },
  {
    name: '秘塔AI搜索',
    url: 'https://metaso.cn',
    description: '国产AI搜索引擎',
  },
];

export default function ResourcesPage() {
  const { getCompletionPercentage } = useProgress();
  const progressPercentage = getCompletionPercentage(lessons.length);

  return (
    <main className="min-h-screen">
      <Navbar progress={progressPercentage} />

      <div className="pt-[100px] pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <FolderOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">学习资源</h1>
                <p className="text-slate-400">视频教程、资料和外部链接</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            {/* Bilibili Resources */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-800/50 rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Video className="w-5 h-5 text-pink-400" />
                B站视频资源
              </h2>

              <div className="space-y-6">
                {bilibiliResources.map((resource, index) => (
                  <div key={index} className="p-4 rounded-xl bg-slate-700/30">
                    <h3 className="font-bold mb-2">{resource.category}</h3>
                    <p className="text-sm text-slate-400 mb-3">{resource.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {resource.keywords.map((keyword, i) => (
                        <a
                          key={i}
                          href={`https://search.bilibili.com/all?keyword=${encodeURIComponent(keyword)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-pink-500/10 text-pink-400 text-sm hover:bg-pink-500/20 transition-colors"
                        >
                          {keyword}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* External Links */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800/50 rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-indigo-400" />
                常用工具链接
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {externalLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-slate-700/30 hover:bg-indigo-500/10 transition-colors group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium text-white group-hover:text-indigo-400 transition-colors">
                        {link.name}
                      </h3>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-indigo-400" />
                    </div>
                    <p className="text-sm text-slate-400">{link.description}</p>
                  </a>
                ))}
              </div>
            </motion.section>

            {/* Templates */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800/50 rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <FileText className="w-5 h-5 text-yellow-400" />
                可打印模板
              </h2>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-700/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">AI超能力清单模板</h3>
                      <p className="text-sm text-slate-400">第1课使用 - 规划你想用AI做的事</p>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-slate-600/50 text-slate-300 text-sm flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      下载
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-700/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">项目需求描述卡</h3>
                      <p className="text-sm text-slate-400">第2课使用 - Vibe Coding项目规划</p>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-slate-600/50 text-slate-300 text-sm flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      下载
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-700/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">研究报告模板</h3>
                      <p className="text-sm text-slate-400">第3课使用 - Deep Research成果整理</p>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-slate-600/50 text-slate-300 text-sm flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      下载
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        </div>
      </div>
    </main>
  );
}
