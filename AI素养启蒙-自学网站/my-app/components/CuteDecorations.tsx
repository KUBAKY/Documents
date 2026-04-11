'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Decoration {
  id: number;
  type: 'star' | 'heart' | 'sparkle' | 'moon';
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export function CuteDecorations({ count = 15 }: { count?: number }) {
  const [decorations, setDecorations] = useState<Decoration[]>([]);

  useEffect(() => {
    const types: Decoration['type'][] = ['star', 'heart', 'sparkle', 'moon'];
    const newDecorations: Decoration[] = [];

    for (let i = 0; i < count; i++) {
      newDecorations.push({
        id: i,
        type: types[Math.floor(Math.random() * types.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 16 + Math.random() * 20,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
      });
    }

    setDecorations(newDecorations);
  }, [count]);

  const getEmoji = (type: Decoration['type']) => {
    switch (type) {
      case 'star':
        return ['⭐', '✨', '🌟'][Math.floor(Math.random() * 3)];
      case 'heart':
        return ['💖', '💕', '💗', '🩷'][Math.floor(Math.random() * 4)];
      case 'sparkle':
        return ['✨', '💫', '🌟'][Math.floor(Math.random() * 3)];
      case 'moon':
        return ['🌙', '⭐'][Math.floor(Math.random() * 2)];
      default:
        return '✨';
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {decorations.map((decoration) => (
        <motion.div
          key={decoration.id}
          className="absolute"
          style={{
            left: `${decoration.x}%`,
            top: `${decoration.y}%`,
            fontSize: decoration.size,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.2, 1],
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: decoration.duration,
            delay: decoration.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {getEmoji(decoration.type)}
        </motion.div>
      ))}
    </div>
  );
}

// Rainbow divider component
export function RainbowDivider() {
  return (
    <div className="w-full h-1 rounded-full my-8 overflow-hidden">
      <div
        className="w-full h-full"
        style={{
          background: 'linear-gradient(90deg, #f472b6, #a78bfa, #60a5fa, #34d399, #fbbf24, #f472b6)',
          backgroundSize: '200% 100%',
          animation: 'rainbow 3s linear infinite',
        }}
      />
    </div>
  );
}

// Floating hearts component
export function FloatingHearts({ count = 5 }: { count?: number }) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400"
          style={{
            left: `${10 + Math.random() * 80}%`,
            fontSize: 20 + Math.random() * 16,
          }}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.8, 0.8, 0],
            x: [0, 20, -20, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            delay: i * 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {['💖', '💕', '💗', '🩷', '💝'][i % 5]}
        </motion.div>
      ))}
    </div>
  );
}

// Sparkle text component
export function SparkleText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <motion.span
        className="absolute -top-2 -right-2 text-yellow-400 text-lg"
        animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ✨
      </motion.span>
      {children}
      <motion.span
        className="absolute -bottom-1 -left-2 text-pink-400 text-sm"
        animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      >
        💫
      </motion.span>
    </span>
  );
}

// Cute badge component
export function CuteBadge({ children, color = 'pink' }: { children: React.ReactNode; color?: 'pink' | 'purple' | 'blue' | 'green' | 'yellow' }) {
  const colorClasses = {
    pink: 'from-pink-500 to-rose-500 shadow-pink-500/30',
    purple: 'from-purple-500 to-indigo-500 shadow-purple-500/30',
    blue: 'from-blue-500 to-cyan-500 shadow-blue-500/30',
    green: 'from-green-500 to-emerald-500 shadow-green-500/30',
    yellow: 'from-yellow-500 to-orange-500 shadow-yellow-500/30',
  };

  return (
    <motion.span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${colorClasses[color]} shadow-lg`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      ✨ {children}
    </motion.span>
  );
}
