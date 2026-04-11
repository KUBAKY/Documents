'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, CheckCircle2, Circle, Play, Lightbulb, Code, ListTodo } from 'lucide-react';
import confetti from 'canvas-confetti';
import Navbar from '@/components/layout/Navbar';
import { getLessonById, allLessons as lessons } from '@/lib/data/lessons';
import { useProgress } from '@/hooks/useProgress';
import { getDifficultyColor, getPhaseColor } from '@/lib/utils';

export default function LessonContent({ id }: { id: string }) {
  const lessonId = parseInt(id);
  const lesson = getLessonById(lessonId);

  const {
    isLessonCompleted,
    isTaskCompleted,
    toggleTaskComplete,
    markLessonComplete,
    markLessonIncomplete,
    getCompletionPercentage,
  } = useProgress();

  if (!lesson) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="pt-[100px] px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">课程未找到</h1>
            <Link href="/syllabus/" className="text-indigo-400 hover:underline">
              返回课程目录
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const completed = isLessonCompleted(lesson.id);
  const difficultyClass = getDifficultyColor(lesson.difficulty);

  const handleCompleteToggle = () => {
    if (completed) {
      markLessonIncomplete(lesson.id);
    } else {
      markLessonComplete(lesson.id);
      // 播放庆祝动画
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#ec4899', '#06b6d4', '#22c55e', '#f59e0b'],
        disableForReducedMotion: true,
      });
    }
  };

  const handleTaskToggle = (taskId: string) => {
    const wasCompleted = isTaskCompleted(lesson.id, taskId);
    toggleTaskComplete(lesson.id, taskId);

    // 如果任务被标记为完成，播放动画
    if (!wasCompleted) {
      confetti({
        particleCount: 60,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#6366f1', '#22c55e', '#06b6d4'],
        disableForReducedMotion: true,
        ticks: 100,
      });
    }
  };

  return (
    <main className="min-h-screen pb-24">
      <Navbar progress={getCompletionPercentage(lessons.length)} />

      <div className="pt-[90px] px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Link
              href="/syllabus/"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回课程目录
            </Link>
          </motion.div>

          {/* Lesson Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800/50 rounded-3xl p-6 sm:p-10 border border-white/10 mb-8"
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`px-4 py-1.5 rounded-full text-sm font-medium border ${difficultyClass}`}>
                {lesson.difficulty}
              </span>
              <span className="px-4 py-1.5 rounded-full text-sm bg-slate-700/50 text-slate-300">
                第{lesson.week}周 · {lesson.phase}
              </span>
              <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm bg-slate-700/50 text-slate-300">
                <Clock className="w-4 h-4" />
                {lesson.duration}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold mb-4">{lesson.title}</h1>
            <p className="text-lg text-slate-400">{lesson.subtitle}</p>
          </motion.div>

          {/* Content Sections */}
          <div className="space-y-6">
            {/* Learning Goals */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-800/50 rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                学习目标
              </h2>
              <ul className="space-y-2">
                {lesson.learningGoals?.map((goal, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-300">
                    <span className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs text-indigo-400 flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    {goal}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Tasks */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800/50 rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <ListTodo className="w-5 h-5 text-green-400" />
                本课任务
              </h2>
              <div className="space-y-4">
                {lesson.tasks?.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 rounded-xl bg-slate-700/30 border border-white/5"
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => handleTaskToggle(task.id)}
                        className="mt-0.5 transition-transform active:scale-90"
                      >
                        {isTaskCompleted(lesson.id, task.id) ? (
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-500" />
                        )}
                      </button>
                      <div className="flex-1">
                        <h3 className={`font-medium ${isTaskCompleted(lesson.id, task.id) ? 'text-slate-500 line-through' : 'text-white'}`}>
                          {task.title}
                        </h3>
                        <p className="text-sm text-slate-400 mt-1">{task.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-slate-800/50 rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Play className="w-5 h-5 text-pink-400" />
                学习资源
              </h2>
              <div className="flex flex-wrap gap-2">
                {lesson.resources.bilibili.map((keyword, i) => (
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
            </motion.div>
          </div>

          {/* Complete Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <button
              onClick={handleCompleteToggle}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold shadow-lg transition-all ${
                completed
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-indigo-500/25'
              }`}
            >
              {completed ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  已完成
                </>
              ) : (
                <>
                  <Circle className="w-5 h-5" />
                  标记为已完成
                </>
              )}
            </button>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
