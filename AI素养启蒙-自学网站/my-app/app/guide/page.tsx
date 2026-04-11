'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Globe, Sparkles, Bot, Lightbulb, TrendingUp, Shield } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';

const sections = [
  {
    id: 'international',
    title: '🌍 国际一流大模型',
    icon: Globe,
    color: 'from-blue-500 to-purple-600',
    companies: [
      { name: 'OpenAI', flag: '🇺🇸', product: 'GPT-4o / Codex', highlight: '全模态支持，最早将大模型产品化' },
      { name: 'Anthropic', flag: '🇺🇸', product: 'Claude 4.6 系列', highlight: 'AI安全研究领先，200万字超长上下文' },
      { name: 'Google DeepMind', flag: '🇺🇸🇬🇧', product: 'Gemini 2.0 / 1.5 Pro', highlight: '原生多模态交互，技术积累深厚' },
      { name: 'xAI', flag: '🇺🇸', product: 'Grok-3', highlight: '实时X平台信息，推理能力大幅提升' },
    ]
  },
  {
    id: 'domestic',
    title: '🇨🇳 国内优秀大模型',
    icon: Sparkles,
    color: 'from-red-500 to-orange-600',
    companies: [
      { name: '月之暗面', flag: '🇨🇳', product: 'Kimi K2.5', highlight: '视觉智能体，200万字无损压缩，国内领先' },
      { name: '智谱AI', flag: '🇨🇳', product: 'GLM-5 / AutoGLM', highlight: '清华系，专为Agent工程优化，开源友好' },
      { name: '阿里巴巴', flag: '🇨🇳', product: 'Qwen3', highlight: '全尺寸开源，混合专家架构，多语言强' },
      { name: 'MiniMax', flag: '🇨🇳', product: '海螺AI (abab6.5)', highlight: '万亿参数MoE，语音合成技术国内顶尖' },
    ]
  },
  {
    id: 'agent',
    title: '🤖 Agent 智能体',
    icon: Bot,
    color: 'from-green-500 to-emerald-600',
    companies: [
      { name: 'Claude Code', flag: '🌍', product: 'Anthropic', highlight: '可独立完成编程任务' },
      { name: 'Operator', flag: '🌍', product: 'OpenAI', highlight: '可自主浏览网页完成任务' },
      { name: 'AutoGLM', flag: '🇨🇳', product: '智谱AI', highlight: '自动化任务执行' },
      { name: 'Kimi-Researcher', flag: '🇨🇳', product: '月之暗面', highlight: '自动搜索研究' },
    ]
  },
  {
    id: 'concepts',
    title: '💡 技术概念解释',
    icon: Lightbulb,
    color: 'from-yellow-500 to-amber-600',
    description: '理解参数、Token、幻觉、蒸馏、Agent及MoE等核心概念'
  },
  {
    id: 'trends',
    title: '📈 2026趋势与思考',
    icon: TrendingUp,
    color: 'from-pink-500 to-rose-600',
    description: '多模态融合、Agent普及、长上下文演进及安全伦理思考'
  },
];

export default function GuidePage() {
  return (
    <main className="min-h-screen">
      <Navbar progress={0} />

      <section className="pt-[100px] pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 mb-6">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                2026 AI大模型科普
              </span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              全球主流模型与Agent技术导览
            </p>
            <div className="mt-4 text-sm text-slate-500">
              <span>适合对象：中学生</span>
              <span className="mx-2">•</span>
              <span>更新时间：2026年4月</span>
            </div>
          </motion.div>

          {/* Sections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {section.companies ? (
                  // 公司列表卡片
                  <div className="bg-slate-800/50 rounded-3xl p-6 border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1 h-full">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${section.color} flex items-center justify-center mb-4`}>
                      <section.icon className="w-7 h-7 text-white" />
                    </div>
                    <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                    <div className="space-y-3">
                      {section.companies.map((company, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-slate-700/30 border border-white/5 hover:bg-slate-700/50 transition-colors"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg">{company.flag}</span>
                            <span className="font-semibold">{company.name}</span>
                          </div>
                          <div className="text-sm text-indigo-400">{company.product}</div>
                          <div className="text-xs text-slate-400 mt-1">{company.highlight}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  // 链接卡片
                  <Link href={`/guide/${section.id}`}>
                    <div className="bg-slate-800/50 rounded-3xl p-6 border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1 h-full group">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${section.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <section.icon className="w-7 h-7 text-white" />
                      </div>
                      <h2 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors">
                        {section.title}
                      </h2>
                      <p className="text-slate-400 text-sm">{section.description}</p>
                      <div className="mt-4 text-indigo-400 text-sm flex items-center gap-1">
                        了解更多 →
                      </div>
                    </div>
                  </Link>
                )}
              </motion.div>
            ))}
          </div>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/30"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-bold mb-2">免责声明</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  本资料基于2026年4月公开信息整理，AI领域发展极快，技术迭代频繁。
                  建议通过官方渠道获取最新动态。内容仅供学习参考，不构成任何投资或商业建议。
                </p>
              </div>
            </div>
          </motion.div>

          {/* Sources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 text-center"
          >
            <p className="text-slate-500 text-sm">
              信息来源：官方技术报告、LMSYS评测、机器之心等权威渠道
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
