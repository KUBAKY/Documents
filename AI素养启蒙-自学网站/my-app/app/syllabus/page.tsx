'use client';

import { motion } from 'framer-motion';
import { BookOpen, Clock, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import LessonCard from '@/components/lesson/LessonCard';
import { allLessons as lessons } from '@/lib/data/lessons';
import { useProgress } from '@/hooks/useProgress';

const phases = [
  { name: '全部', value: 'all' },
  { name: '破茧', value: '破茧' },
  { name: '进阶', value: '进阶' },
  { name: '实战', value: '实战' },
];

const difficulties = [
  { name: '全部', value: 'all' },
  { name: '入门', value: '入门' },
  { name: '简单', value: '简单' },
  { name: '中等', value: '中等' },
  { name: '进阶', value: '进阶' },
];

export default function SyllabusPage() {
  const { isLessonCompleted, getCompletionPercentage, isLoaded } = useProgress();

  const completedCount = lessons.filter((l) => isLessonCompleted(l.id)).length;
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
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">课程目录</h1>
                <p className="text-slate-400">12周课程，从AI小白到AI创造者</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-4 mt-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-white/10">
                <Clock className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-300">共 {lessons.length} 节课</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="text-sm text-slate-300">
                  已完成 {completedCount} 节
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20">
                <span className="text-sm text-indigo-400">
                  总进度 {progressPercentage}%
                </span>
              </div>
            </div>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            className="mb-10"
          >
            <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
              />
            </div>
          </motion.div>

          {/* Lesson Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lessons.map((lesson, index) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                isCompleted={isLessonCompleted(lesson.id)}
                index={index}
              />
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}
