'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, BarChart3, CheckCircle2, Circle, Play } from 'lucide-react';
import { Lesson } from '@/lib/types';
import { getDifficultyColor, getPhaseColor } from '@/lib/utils';

interface LessonCardProps {
  lesson: Lesson;
  isCompleted?: boolean;
  index?: number;
}

export default function LessonCard({ lesson, isCompleted, index = 0 }: LessonCardProps) {
  const difficultyClass = getDifficultyColor(lesson.difficulty);
  const phaseGradient = getPhaseColor(lesson.phase);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/lesson/${lesson.id}/`}>
        <div className="group relative bg-slate-800/50 rounded-2xl border border-white/10 overflow-hidden hover:border-indigo-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1">
          {/* Phase Indicator */}
          <div className={`h-1 bg-gradient-to-r ${phaseGradient}`} />

          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${difficultyClass}`}>
                    {lesson.difficulty}
                  </span>
                  <span className="text-xs text-slate-500">
                    第{lesson.week}周 · {lesson.phase}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
                  {lesson.title}
                </h3>
              </div>

              {/* Completion Status */}
              <div className="flex-shrink-0">
                {isCompleted ? (
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-slate-700/50 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                    <Circle className="w-6 h-6 text-slate-400 group-hover:text-indigo-400" />
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-400 text-sm line-clamp-2 mb-4">
              {lesson.description}
            </p>

            {/* Meta Info */}
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{lesson.duration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4" />
                <span>{lesson.tasks?.length || 0} 个任务</span>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-sm font-medium text-indigo-400 group-hover:text-indigo-300">
                {isCompleted ? '复习课程' : '开始学习'}
              </span>
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                <Play className="w-4 h-4 text-indigo-400 fill-current" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
