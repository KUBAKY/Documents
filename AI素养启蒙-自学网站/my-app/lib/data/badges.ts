export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: 'lesson' | 'streak' | 'task' | 'completion';
  target: number;
  color: string;
}

export const badges: Badge[] = [
  {
    id: 'beginner',
    name: '🌱 初学者',
    description: '完成第1课，踏上AI学习之旅',
    icon: '🌱',
    condition: 'lesson',
    target: 1,
    color: 'from-green-500 to-emerald-600',
  },
  {
    id: 'streak-3',
    name: '🔥 连续学习',
    description: '连续3天登录学习',
    icon: '🔥',
    condition: 'streak',
    target: 3,
    color: 'from-orange-500 to-red-600',
  },
  {
    id: 'coder',
    name: '💻 小小程序员',
    description: '完成第2课（Vibe Coding初体验）',
    icon: '💻',
    condition: 'lesson',
    target: 2,
    color: 'from-blue-500 to-cyan-600',
  },
  {
    id: 'researcher',
    name: '🔍 研究达人',
    description: '完成第3课（Deep Research）',
    icon: '🔍',
    condition: 'lesson',
    target: 3,
    color: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'knowledge-keeper',
    name: '📚 知识管家',
    description: '完成第4课（知识库魔法）',
    icon: '📚',
    condition: 'lesson',
    target: 4,
    color: 'from-yellow-500 to-amber-600',
  },
  {
    id: 'graduate',
    name: '🏆 毕业学员',
    description: '完成全部12课，成为AI创造者',
    icon: '🏆',
    condition: 'completion',
    target: 12,
    color: 'from-indigo-500 to-purple-600',
  },
];

export function getBadgeById(id: string): Badge | undefined {
  return badges.find((b) => b.id === id);
}

export function getAllBadges(): Badge[] {
  return badges;
}
