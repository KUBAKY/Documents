'use client';

import { useCallback, useEffect, useState } from 'react';
import { UserProgress, LessonProgress } from '@/lib/types';
import { storage } from '@/lib/utils';

const STORAGE_KEY = 'ai-course-progress';

const defaultProgress: UserProgress = {
  lessons: {},
  totalCompleted: 0,
  streak: 0,
  bookmarks: [],
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    const saved = storage.get<UserProgress>(STORAGE_KEY, defaultProgress);
    setProgress(saved);
    setIsLoaded(true);
  }, []);

  // Save progress whenever it changes
  useEffect(() => {
    if (isLoaded) {
      storage.set(STORAGE_KEY, progress);
    }
  }, [progress, isLoaded]);

  const markLessonComplete = useCallback((lessonId: number) => {
    setProgress((prev) => {
      const newLessons = { ...prev.lessons };
      if (!newLessons[lessonId]?.completed) {
        newLessons[lessonId] = {
          lessonId,
          completed: true,
          completedAt: new Date().toISOString(),
          tasksCompleted: newLessons[lessonId]?.tasksCompleted || [],
        };

        return {
          ...prev,
          lessons: newLessons,
          totalCompleted: prev.totalCompleted + 1,
        };
      }
      return prev;
    });
  }, []);

  const markLessonIncomplete = useCallback((lessonId: number) => {
    setProgress((prev) => {
      const newLessons = { ...prev.lessons };
      if (newLessons[lessonId]?.completed) {
        delete newLessons[lessonId];
        return {
          ...prev,
          lessons: newLessons,
          totalCompleted: Math.max(0, prev.totalCompleted - 1),
        };
      }
      return prev;
    });
  }, []);

  const toggleTaskComplete = useCallback((lessonId: number, taskId: string) => {
    setProgress((prev) => {
      const lessonProgress = prev.lessons[lessonId] || {
        lessonId,
        completed: false,
        tasksCompleted: [],
      };

      const tasksCompleted = lessonProgress.tasksCompleted || [];
      const newTasksCompleted = tasksCompleted.includes(taskId)
        ? tasksCompleted.filter((id) => id !== taskId)
        : [...tasksCompleted, taskId];

      return {
        ...prev,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...lessonProgress,
            tasksCompleted: newTasksCompleted,
          },
        },
      };
    });
  }, []);

  const isLessonCompleted = useCallback(
    (lessonId: number) => {
      return progress.lessons[lessonId]?.completed || false;
    },
    [progress.lessons]
  );

  const isTaskCompleted = useCallback(
    (lessonId: number, taskId: string) => {
      return progress.lessons[lessonId]?.tasksCompleted?.includes(taskId) || false;
    },
    [progress.lessons]
  );

  const getCompletionPercentage = useCallback(
    (totalLessons: number) => {
      if (totalLessons === 0) return 0;
      return Math.round((progress.totalCompleted / totalLessons) * 100);
    },
    [progress.totalCompleted]
  );

  const exportProgress = useCallback(() => {
    const dataStr = JSON.stringify(progress, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ai-course-progress-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [progress]);

  const importProgress = useCallback((jsonString: string) => {
    try {
      const imported = JSON.parse(jsonString) as UserProgress;
      setProgress(imported);
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
  }, []);

  return {
    progress,
    isLoaded,
    markLessonComplete,
    markLessonIncomplete,
    toggleTaskComplete,
    isLessonCompleted,
    isTaskCompleted,
    getCompletionPercentage,
    exportProgress,
    importProgress,
    resetProgress,
  };
}
