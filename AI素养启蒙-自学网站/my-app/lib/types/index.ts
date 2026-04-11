// 课程相关类型

export interface Lesson {
  id: number;
  title: string;
  subtitle: string;
  phase: Phase;
  week: number;
  duration: string;
  difficulty: '入门' | '简单' | '中等' | '进阶';
  description: string;
  learningGoals: string[];
  preparation: {
    teacher?: string[];
    student: string[];
  };
  schedule: ScheduleItem[];
  concepts: Concept[];
  tasks: Task[];
  homework: string[];
  resources: {
    bilibili: string[];
    links?: ResourceLink[];
  };
  tacitKnowledge: string[];
  genderNote?: string;
}

export type Phase = '破茧' | '进阶' | '实战';

export interface ScheduleItem {
  time: string;
  segment: string;
  content: string;
  method: string;
}

export interface Concept {
  title: string;
  teacherScript?: string;
  points: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  steps?: string[];
}

export interface ResourceLink {
  name: string;
  url: string;
  description?: string;
}

// 进度相关类型

export interface LessonProgress {
  lessonId: number;
  completed: boolean;
  completedAt?: string;
  tasksCompleted: string[];
  notes?: string;
}

export interface UserProgress {
  lessons: Record<number, LessonProgress>;
  totalCompleted: number;
  streak: number;
  lastStudyDate?: string;
  bookmarks: number[];
}

// 工具相关类型

export interface Tool {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: '编程' | '研究' | '创作' | '效率';
  url: string;
  isRecommended?: boolean;
  tutorial?: string;

  // 新增字段 - 工具标注信息
  company?: string;              // 开发公司
  country?: string;              // 所属国家
  pricing?: 'free' | 'freemium' | 'paid' | 'student-free';  // 价格类型
  priceDetail?: string;          // 价格详情
  ageLimit?: number;             // 年龄限制
  chinaAccessible?: boolean;     // 国内是否可直接访问
  alternative?: string[];        // 替代方案
  lastVerified?: string;         // 最后验证日期 (YYYY-MM-DD)
}

// 资源相关类型

export interface Resource {
  id: string;
  title: string;
  category: string;
  description: string;
  url?: string;
  downloadUrl?: string;
}

// 组件Props类型

export interface LessonCardProps {
  lesson: Lesson;
  progress?: LessonProgress;
  onClick?: () => void;
}

export interface ProgressTrackerProps {
  totalLessons: number;
  completedLessons: number;
  className?: string;
}

export interface TaskBoxProps {
  tasks: Task[];
  completedTasks: string[];
  onTaskToggle: (taskId: string) => void;
}
