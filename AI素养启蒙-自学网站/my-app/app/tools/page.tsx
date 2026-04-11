'use client';

import { motion } from 'framer-motion';
import { Wrench, ExternalLink, Star, Code, Search, Palette, Zap, CheckCircle2, AlertCircle, Wallet, Globe, Brain, MessageCircle, Sparkles, Shield, Rocket } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { tools } from '@/lib/data/tools';
import { useProgress } from '@/hooks/useProgress';
import { lessons } from '@/lib/data/lessons';
import { useState } from 'react';

// 价格类型映射
const pricingMap: Record<string, { label: string; color: string }> = {
  'free': { label: '免费', color: 'bg-green-500/10 text-green-400' },
  'freemium': { label: '免费+付费', color: 'bg-yellow-500/10 text-yellow-400' },
  'paid': { label: '付费', color: 'bg-red-500/10 text-red-400' },
  'student-free': { label: '学生免费', color: 'bg-blue-500/10 text-blue-400' },
};

// 分类配置
const categories = [
  { name: '全部', value: 'all', icon: Wrench },
  { name: '国内大模型', value: 'china-llm', icon: Sparkles },
  { name: '国际大模型', value: 'global-llm', icon: Globe },
  { name: '编程', value: '编程', icon: Code },
  { name: '研究', value: '研究', icon: Search },
  { name: '创作', value: '创作', icon: Palette },
  { name: '效率', value: '效率', icon: Zap },
];

// 大模型ID列表
const chinaLLMIds = ['doubao', 'deepseek', 'kimi', 'glm', 'qwen', 'minimax'];
const globalLLMIds = ['chatgpt', 'claude', 'gemini', 'grok'];

export default function ToolsPage() {
  const { getCompletionPercentage } = useProgress();
  const progressPercentage = getCompletionPercentage(lessons.length);
  const [activeCategory, setActiveCategory] = useState('all');

  // 筛选工具
  const filteredTools = tools.filter((tool) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'china-llm') return chinaLLMIds.includes(tool.id);
    if (activeCategory === 'global-llm') return globalLLMIds.includes(tool.id);
    return tool.category === activeCategory;
  });

  // 分离大模型和其他工具
  const chinaLLMs = tools.filter(t => chinaLLMIds.includes(t.id));
  const globalLLMs = tools.filter(t => globalLLMIds.includes(t.id));
  const otherTools = tools.filter(t => !chinaLLMIds.includes(t.id) && !globalLLMIds.includes(t.id));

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
                <p className="text-slate-400">探索国内外优秀AI工具，开启智能之旅</p>
              </div>
            </div>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.value
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.name}
              </button>
            ))}
          </motion.div>

          {/* 国内大模型专区 */}
          {(activeCategory === 'all' || activeCategory === 'china-llm') && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">🇨🇳 国内优秀大模型</h2>
                  <p className="text-slate-400 text-sm">无需科学上网，国内直接访问的AI助手</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(activeCategory === 'china-llm' ? filteredTools : chinaLLMs).map((tool, index) => (
                  <ToolCard key={tool.id} tool={tool} index={index} />
                ))}
              </div>
            </motion.section>
          )}

          {/* 国际大模型专区 */}
          {(activeCategory === 'all' || activeCategory === 'global-llm') && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">🌍 国际一流大模型</h2>
                  <p className="text-slate-400 text-sm">全球领先的AI企业和他们的明星产品</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(activeCategory === 'global-llm' ? filteredTools : globalLLMs).map((tool, index) => (
                  <ToolCard key={tool.id} tool={tool} index={index} />
                ))}
              </div>
            </motion.section>
          )}

          {/* 其他工具 */}
          {(activeCategory === 'all' || !['china-llm', 'global-llm'].includes(activeCategory)) && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">🛠️ 实用AI工具</h2>
                  <p className="text-slate-400 text-sm">编程、创作、效率提升的各类神器</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(activeCategory === 'all' ? otherTools : filteredTools).map((tool, index) => (
                  <ToolCard key={tool.id} tool={tool} index={index} />
                ))}
              </div>
            </motion.section>
          )}

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-6 rounded-2xl bg-slate-800/30 border border-white/5"
          >
            <h2 className="text-lg font-bold mb-3">💡 使用建议</h2>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-400">✓</span>
                <span><strong>国内大模型</strong>：Kimi、通义千问、智谱GLM、海螺AI等都是国内优秀产品，无需科学上网，推荐优先尝试</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400">✓</span>
                <span><strong>国际大模型</strong>：ChatGPT、Claude、Gemini、Grok等是行业标杆，有条件可以尝试体验差异</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-400">✓</span>
                <span>标有 ⭐ 的工具是本课程强烈推荐的，适合中学生使用</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-400">✓</span>
                <span>大部分工具都有免费版本，足够完成课程学习</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

// 工具卡片组件
function ToolCard({ tool, index }: { tool: typeof tools[0]; index: number }) {
  return (
    <motion.div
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

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="px-2 py-1 rounded-md bg-slate-700/50 text-xs text-slate-300">
          {tool.category}
        </span>
        {/* 价格标签 */}
        {tool.pricing && (
          <span className={`px-2 py-1 rounded-md text-xs flex items-center gap-1 ${pricingMap[tool.pricing]?.color || 'bg-slate-700/50 text-slate-300'}`}>
            <Wallet className="w-3 h-3" />
            {pricingMap[tool.pricing]?.label || tool.pricing}
          </span>
        )}
        {/* 国内可用性标签 */}
        {tool.chinaAccessible !== undefined && (
          <span className={`px-2 py-1 rounded-md text-xs flex items-center gap-1 ${
            tool.chinaAccessible
              ? 'bg-green-500/10 text-green-400'
              : 'bg-orange-500/10 text-orange-400'
          }`}>
            <Globe className="w-3 h-3" />
            {tool.chinaAccessible ? '国内可用' : '需科学上网'}
          </span>
        )}
        {/* 年龄限制标签 */}
        {tool.ageLimit && (
          <span className="px-2 py-1 rounded-md bg-purple-500/10 text-purple-400 text-xs flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {tool.ageLimit}+
          </span>
        )}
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

      {/* Alternative Tools */}
      {tool.alternative && tool.alternative.length > 0 && (
        <div className="mt-3 text-xs">
          <span className="text-slate-500">替代方案：</span>
          <span className="text-slate-400">{tool.alternative.join('、')}</span>
        </div>
      )}

      {/* Tutorial */}
      {tool.tutorial && (
        <p className="mt-3 text-xs text-slate-500">
          💡 {tool.tutorial}
        </p>
      )}

      {/* Last Verified */}
      {tool.lastVerified && (
        <p className="mt-2 text-xs text-slate-600">
          验证日期：{tool.lastVerified}
        </p>
      )}
    </motion.div>
  );
}
