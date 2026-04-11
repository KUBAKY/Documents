'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Bot, BookOpen, Wrench, FolderOpen, Menu, X, Heart } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  progress?: number;
}

const navItems = [
  { href: '/', label: '首页', icon: Bot },
  { href: '/syllabus/', label: '课程目录', icon: BookOpen },
  { href: '/tools/', label: '工具箱', icon: Wrench },
  { href: '/resources/', label: '资源', icon: FolderOpen },
  { href: '/alalei/', label: '给阿拉蕾', icon: Heart, special: true },
];

export default function Navbar({ progress = 0 }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 h-[70px] glass z-50"
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent hidden sm:block">
            AI素养启蒙
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-2 text-sm font-medium transition-colors ${
                  isActive
                    ? item.special
                      ? 'text-pink-400'
                      : 'text-indigo-400'
                    : item.special
                      ? 'text-pink-400/70 hover:text-pink-400'
                      : 'text-slate-300 hover:text-white'
                }`}
              >
                <item.icon className={`w-4 h-4 ${item.special && isActive ? 'fill-pink-400' : ''}`} />
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className={`absolute -bottom-1 left-0 right-0 h-0.5 rounded-full ${
                      item.special ? 'bg-pink-400' : 'bg-indigo-400'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Progress Widget */}
        <div className="hidden lg:flex items-center gap-3 bg-slate-800/50 px-4 py-2 rounded-full border border-white/10">
          <span className="text-sm text-slate-400">学习进度</span>
          <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="text-sm text-slate-400">{progress}%</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-[70px] left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-t border-white/10"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive
                      ? item.special
                        ? 'bg-pink-500/20 text-pink-400'
                        : 'bg-indigo-500/20 text-indigo-400'
                      : item.special
                        ? 'text-pink-400/70 hover:bg-pink-500/10'
                        : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}

            {/* Mobile Progress */}
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between text-sm text-slate-400 mb-2">
                <span>学习进度</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
