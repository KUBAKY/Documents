// 阿拉蕾专属徽章系统

export interface AlaleiBadge {
  id: string;
  name: string;
  description: string;
  emoji: string;
  condition: 'lesson' | 'streak' | 'task' | 'completion' | 'special';
  target: number;
  gradient: string;
  unlockedAt?: string;
}

export const alaleiBadges: AlaleiBadge[] = [
  {
    id: 'first-step',
    name: '阿拉蕾的第一步',
    description: '完成第1课，迈出AI学习的第一步',
    emoji: '👣',
    condition: 'lesson',
    target: 1,
    gradient: 'from-yellow-400 to-orange-500',
  },
  {
    id: 'rainbow-coder',
    name: '彩虹程序员',
    description: '完成第2课，用代码画出你的第一道彩虹',
    emoji: '🌈',
    condition: 'lesson',
    target: 2,
    gradient: 'from-pink-500 via-purple-500 to-indigo-500',
  },
  {
    id: 'star-explorer',
    name: '星星探索家',
    description: '完成第3课，学会用AI探索未知的世界',
    emoji: '⭐',
    condition: 'lesson',
    target: 3,
    gradient: 'from-blue-400 to-cyan-500',
  },
  {
    id: 'knowledge-butterfly',
    name: '知识蝴蝶',
    description: '完成第4课，让知识像蝴蝶一样美丽地飞舞',
    emoji: '🦋',
    condition: 'lesson',
    target: 4,
    gradient: 'from-purple-400 to-pink-500',
  },
  {
    id: 'magic-prompt',
    name: '魔法咒语师',
    description: '完成第5课，学会对AI说出完美的咒语',
    emoji: '✨',
    condition: 'lesson',
    target: 5,
    gradient: 'from-indigo-400 to-purple-600',
  },
  {
    id: 'ai-creator',
    name: 'AI创造者',
    description: '完成第6课，创造属于你自己的AI伙伴',
    emoji: '🤖',
    condition: 'lesson',
    target: 6,
    gradient: 'from-cyan-400 to-blue-600',
  },
  {
    id: 'artist',
    name: '小小艺术家',
    description: '完成第7课，用AI创作你的第一首歌曲',
    emoji: '🎨',
    condition: 'lesson',
    target: 7,
    gradient: 'from-pink-400 to-rose-500',
  },
  {
    id: 'guardian',
    name: '智慧守护者',
    description: '完成第8课，学会保护自己，聪明地使用AI',
    emoji: '🛡️',
    condition: 'lesson',
    target: 8,
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    id: 'team-leader',
    name: '团队领袖',
    description: '完成第9课，组建你的AI创作小队',
    emoji: '👑',
    condition: 'lesson',
    target: 9,
    gradient: 'from-amber-400 to-yellow-600',
  },
  {
    id: 'builder',
    name: '梦想建造家',
    description: '完成第10课，把你的想法变成现实',
    emoji: '🏗️',
    condition: 'lesson',
    target: 10,
    gradient: 'from-orange-400 to-red-500',
  },
  {
    id: 'polisher',
    name: '完美打磨师',
    description: '完成第11课，让你的作品闪闪发光',
    emoji: '💎',
    condition: 'lesson',
    target: 11,
    gradient: 'from-teal-400 to-cyan-600',
  },
  {
    id: 'alalei-master',
    name: '阿拉蕾·AI大师',
    description: '完成全部12课！你是真正的AI大师！',
    emoji: '👸',
    condition: 'completion',
    target: 12,
    gradient: 'from-purple-500 via-pink-500 to-red-500',
  },
  {
    id: 'streak-3',
    name: '坚持小勇士',
    description: '连续3天坚持学习',
    emoji: '🔥',
    condition: 'streak',
    target: 3,
    gradient: 'from-red-400 to-orange-500',
  },
  {
    id: 'streak-7',
    name: '一周学习之星',
    description: '连续7天坚持学习',
    emoji: '🌟',
    condition: 'streak',
    target: 7,
    gradient: 'from-yellow-400 to-amber-500',
  },
  {
    id: 'first-creator',
    name: '初创造主',
    description: '完成你的第一个编程项目',
    emoji: '🎁',
    condition: 'special',
    target: 1,
    gradient: 'from-pink-400 to-purple-500',
  },
];

export function getBadgeById(id: string): AlaleiBadge | undefined {
  return alaleiBadges.find((b) => b.id === id);
}

export function getAllBadges(): AlaleiBadge[] {
  return alaleiBadges;
}

export function getUnlockedBadges(completedLessons: number[], streakDays: number): AlaleiBadge[] {
  return alaleiBadges.filter((badge) => {
    switch (badge.condition) {
      case 'lesson':
        return completedLessons.includes(badge.target);
      case 'completion':
        return completedLessons.length >= badge.target;
      case 'streak':
        return streakDays >= badge.target;
      default:
        return false;
    }
  });
}

export function getNextBadges(completedLessons: number[], streakDays: number): AlaleiBadge[] {
  return alaleiBadges.filter((badge) => {
    switch (badge.condition) {
      case 'lesson':
        return !completedLessons.includes(badge.target) && badge.target <= 12;
      case 'completion':
        return completedLessons.length < badge.target;
      case 'streak':
        return streakDays < badge.target;
      default:
        return false;
    }
  }).slice(0, 3);
}
