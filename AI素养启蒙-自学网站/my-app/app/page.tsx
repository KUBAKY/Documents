'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Rocket, Wand2, Microscope, Brain, Bot, ChevronRight, Heart, Gift } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { allLessons as lessons } from '@/lib/data/lessons';

const features = [
  {
    icon: Wand2,
    title: 'AI创造工具',
    description: '用Vibe Coding让AI帮你写代码，零编程基础也能做网站、小游戏、工具',
    color: 'from-indigo-500 to-purple-600',
    bgColor: 'bg-indigo-500/20',
  },
  {
    icon: Microscope,
    title: 'AI研究助手',
    description: '用AI深度研究快速了解任何领域，学会验证信息真假，培养批判性思维',
    color: 'from-pink-500 to-rose-600',
    bgColor: 'bg-pink-500/20',
  },
  {
    icon: Brain,
    title: 'AI知识管家',
    description: '建立个人知识库，让AI帮你整理笔记、错题、灵感，打造第二大脑',
    color: 'from-cyan-500 to-blue-600',
    bgColor: 'bg-cyan-500/20',
  },
  {
    icon: Bot,
    title: 'AI自动化代理',
    description: '搭建AI Agent自动处理重复任务，让AI真正成为你的助手',
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-500/20',
  },
];

const phases = [
  {
    name: '破茧',
    subtitle: '第1-4周',
    description: '从"会用"到"会玩"',
    gradient: 'from-indigo-500 to-purple-600',
    weeks: [1, 2, 3, 4],
  },
  {
    name: '进阶',
    subtitle: '第5-8周',
    description: '从"使用者"到"设计者"',
    gradient: 'from-pink-500 to-rose-600',
    weeks: [5, 6, 7, 8],
  },
  {
    name: '实战',
    subtitle: '第9-12周',
    description: '项目制学习',
    gradient: 'from-cyan-500 to-blue-600',
    weeks: [9, 10, 11, 12],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar progress={0} />

      {/* Hero Section */}
      <section className="pt-[100px] pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Gift Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 text-pink-400 text-sm mb-6"
            >
              <Gift className="w-4 h-4" />
              <span>🎁 送给阿拉蕾的专属礼物</span>
            </motion.div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              <span>12-13岁中学生 · 零门槛自学</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 gradient-text">
              阿拉蕾的AI学习之旅 ✨
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-6 leading-relaxed">
              超越"我问你答"，学会用AI创造、研究、管理、自动化。
              <br />
              不需要老师，不需要编程基础，跟着视频和步骤，你自己就能学会！
            </p>

            {/* Personalized Message */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="max-w-xl mx-auto mb-10 p-6 rounded-2xl bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-indigo-500/10 border border-pink-500/20"
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
                <span className="text-pink-400 font-medium">专属于你的AI学习之旅</span>
                <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                亲爱的阿拉蕾，这是一份为你量身定制的学习礼物。在这里，你将遇见AI的神奇世界，
                学会用代码创造，用AI思考，用技术表达。无论遇到什么困难，都要相信自己——
                因为你拥有无限可能！💪✨
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/syllabus/"
                className="btn-primary text-lg px-8 py-4"
              >
                <Rocket className="w-5 h-5" />
                开始学习
                <ChevronRight className="w-5 h-5" />
              </Link>
              <Link
                href="/alalei/"
                className="btn-secondary text-lg px-8 py-4 border-pink-500/30 hover:border-pink-500/60"
              >
                <Heart className="w-5 h-5 text-pink-400" />
                给阿拉蕾的话
              </Link>
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
                className="group bg-slate-800/50 rounded-2xl p-6 border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-7 h-7 bg-gradient-to-br ${feature.color} bg-clip-text`} style={{ color: 'inherit' }} />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">学习路径</h2>
            <p className="text-slate-400">三个阶段，12周，从AI小白到AI创造者</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {phases.map((phase, phaseIndex) => (
              <motion.div
                key={phase.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * phaseIndex }}
                className="bg-slate-800/50 rounded-3xl overflow-hidden border border-white/10"
              >
                {/* Phase Header */}
                <div className={`bg-gradient-to-r ${phase.gradient} p-6`}>
                  <h3 className="text-2xl font-bold mb-1">{phase.name}</h3>
                  <p className="text-white/80 text-sm">{phase.subtitle} · {phase.description}</p>
                </div>

                {/* Phase Content */}
                <div className="p-6 space-y-3">
                  {lessons
                    .filter((l) => phase.weeks.includes(l.week))
                    .map((lesson) => (
                      <Link
                        key={lesson.id}
                        href={`/lesson/${lesson.id}/`}
                        className="flex items-center gap-4 p-4 rounded-xl bg-slate-700/30 hover:bg-indigo-500/10 transition-colors group"
                      >
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${phase.gradient} flex items-center justify-center text-sm font-bold flex-shrink-0`}>
                          {lesson.week}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-white group-hover:text-indigo-400 transition-colors truncate">
                            {lesson.title.split('——')[0]}
                          </h4>
                          <p className="text-xs text-slate-500 truncate">
                            {lesson.subtitle}
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-indigo-400 transition-colors" />
                      </Link>
                    ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 sm:p-12 text-center overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">准备好开始了吗？</h2>
              <p className="text-indigo-100 mb-8 max-w-xl mx-auto">
                12周的学习之旅，从AI小白到AI创造者。你不需要编程基础，只需要好奇心和学习热情。
              </p>
              <Link
                href="/syllabus/"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-colors"
              >
                <Rocket className="w-5 h-5" />
                立即开始学习
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-pink-400">
            <Heart className="w-4 h-4 fill-pink-400" />
            <span className="text-sm">送给阿拉蕾的专属礼物 · 愿你在这里发现无限可能</span>
            <Heart className="w-4 h-4 fill-pink-400" />
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-4">
            <p className="text-slate-500 text-sm">
              © 2026 AI素养启蒙计划 · 面向12-13岁中学生
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <Link href="/syllabus/" className="hover:text-white transition-colors">课程目录</Link>
              <Link href="/tools/" className="hover:text-white transition-colors">工具箱</Link>
              <Link href="/resources/" className="hover:text-white transition-colors">资源</Link>
              <Link href="/alalei/" className="hover:text-pink-400 transition-colors text-pink-400/80">给阿拉蕾的话</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
