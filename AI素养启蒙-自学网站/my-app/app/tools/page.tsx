'use client';

import { motion } from 'framer-motion';
import { Wrench, ExternalLink, Star, Code, Search, Palette, Zap } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { tools } from '@/lib/data/tools';
import { useProgress } from '@/hooks/useProgress';
import { lessons } from '@/lib/data/lessons';

const categories = [
  { name: '全部', value: 'all', icon: Wrench },
  { name: '编程', value: '编程', icon: Code },
  { name: '研究', value: '研究', icon: Search },
  { name: '创作', value: '创作', icon: Palette },
  { name: '效率', value: '效率', icon: Zap },
];

export default function ToolsPage() {
  const { getCompletionPercentage } = useProgress();
  const progressPercentage = getCompletionPercentage(lessons.length);

  return (
    <main className="min-h-screen">
      <Navbar progress={progressPercentage} />

      <div className="pt-[100px] pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center">
                <Wrench className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">AI工具箱</h1>
                <p className="text-slate-400">学习AI必备的实用工具</p>
              </div>
            </div>
          </motion.div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-slate-800/50 rounded-2xl p-6 border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                    <span className="text-2xl">{tool.icon}</span>
                  </div>
                  {tool.isRecommended && (
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-400 text-xs">
                      <Star className="w-3 h-3 fill-current" />
                      推荐
                    </div>
                  )}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold mb-2 group-hover:text-indigo-400 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {tool.description}
                </p>

                {/* Category */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 rounded-md bg-slate-700/50 text-xs text-slate-300">
                    {tool.category}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-500/10 text-indigo-400 text-sm font-medium hover:bg-indigo-500/20 transition-colors"
                  >
                    访问网站
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Tutorial */}
                {tool.tutorial && (
                  <p className="mt-3 text-xs text-slate-500">
                    💡 {tool.tutorial}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-6 rounded-2xl bg-slate-800/30 border border-white/5"
          >
            <h2 className="text-lg font-bold mb-3">使用建议</h2>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-indigo-400">•</span>
                标有 ⭐ 的工具是本课程强烈推荐的
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400">•</span>
                大部分工具都有免费版本，足够完成课程学习
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400">•</span>
                建议先注册账号，方便保存学习进度
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
