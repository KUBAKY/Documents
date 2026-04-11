'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star, BookOpen, Rocket, ArrowLeft, Gift } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';

export default function AlaleiPage() {
  return (
    <main className="min-h-screen">
      <Navbar progress={0} />

      <section className="pt-[100px] pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-pink-400 transition-colors"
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
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 mb-6"
            >
              <Gift className="w-10 h-10 text-pink-400" />
            </motion.div>

            <h1 className="text-4xl sm:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                给阿拉蕾的话
              </span>
            </h1>

            <p className="text-slate-400 text-lg">
              这是一份专属于你的学习礼物 ✨
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="space-y-8">
            {/* Welcome Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-3xl bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-indigo-500/10 border border-pink-500/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6 text-pink-400 fill-pink-400" />
                <h2 className="text-xl font-bold text-pink-400">欢迎来到你的AI世界</h2>
              </div>
              <p className="text-slate-300 leading-relaxed">
                亲爱的阿拉蕾，当你打开这个网站的时候，一段奇妙的旅程就要开始了。
                这不是普通的课程，这是一把钥匙——一把能打开AI世界大门的钥匙。
              </p>
            </motion.div>

            {/* Three Wishes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {[
                {
                  icon: Sparkles,
                  title: '愿你发现创造的快乐',
                  desc: '用AI画出想象中的世界，用代码实现脑海中的创意',
                  color: 'from-yellow-500/20 to-orange-500/20',
                  borderColor: 'border-yellow-500/30',
                  iconColor: 'text-yellow-400',
                },
                {
                  icon: BookOpen,
                  title: '愿你拥有探索的勇气',
                  desc: '不怕犯错，敢于尝试，每一次失败都是成长的机会',
                  color: 'from-blue-500/20 to-cyan-500/20',
                  borderColor: 'border-blue-500/30',
                  iconColor: 'text-blue-400',
                },
                {
                  icon: Rocket,
                  title: '愿你实现自己的梦想',
                  desc: '用AI作为翅膀，飞向你想去的任何地方',
                  color: 'from-purple-500/20 to-pink-500/20',
                  borderColor: 'border-purple-500/30',
                  iconColor: 'text-purple-400',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className={`p-6 rounded-2xl bg-gradient-to-r ${item.color} ${item.borderColor} border`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4`}>
                    <item.icon className={`w-6 h-6 ${item.iconColor}`} />
                  </div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* What You Will Learn */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="p-8 rounded-3xl bg-slate-800/50 border border-white/10"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                在这里，你将学会
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  '🎨 用AI创作音乐和绘画',
                  '💻 用代码制作小游戏',
                  '🔍 用AI做深度研究',
                  '📚 建立自己的知识库',
                  '🤖 创造AI机器人助手',
                  '✨ 把想象变成现实',
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-700/30"
                  >
                    <span className="text-xl">{item.split(' ')[0]}</span>
                    <span className="text-slate-300">{item.split(' ').slice(1).join(' ')}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Encouragement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="p-8 rounded-3xl bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 text-center"
            >
              <h2 className="text-2xl font-bold mb-4">记住这句话</h2>
              <blockquote className="text-xl sm:text-2xl font-medium text-indigo-300 italic mb-6">
                "每一个伟大的创造者，都曾经是一个充满好奇心的孩子。"
              </blockquote>
              <p className="text-slate-400">
                你不需要一开始就完美，你只需要开始。
                相信自己，你可以创造出任何你想创造的东西。
              </p>
            </motion.div>

            {/* Start Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="text-center"
            >
              <Link
                href="/syllabus/"
                className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-lg font-bold rounded-2xl hover:shadow-lg hover:shadow-pink-500/30 transition-all hover:-translate-y-1"
              >
                <Rocket className="w-6 h-6" />
                开始我的AI之旅
                <Sparkles className="w-6 h-6" />
              </Link>
              <p className="mt-4 text-slate-500">
                12周的课程，从现在开始 ✨
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
