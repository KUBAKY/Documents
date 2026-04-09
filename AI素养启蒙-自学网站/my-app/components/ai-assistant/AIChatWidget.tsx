'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Settings, Trash2, Bot } from 'lucide-react';
import { useAIAssistant } from '@/hooks/useAIAssistant';
import { ApiKeyConfig } from './ApiKeyConfig';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    config,
    messages,
    isLoading,
    error,
    saveApiConfig,
    clearApiConfig,
    sendMessage,
    clearChatHistory,
    availableModels,
  } = useAIAssistant();

  // 自动滚动到底部
  useEffect(() => {
    if (messagesEndRef.current && isOpen) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (
    content: string,
    options?: { imageBase64?: string; generateImage?: boolean }
  ) => {
    if (options?.generateImage) {
      // 文生图模式
      await sendMessage(content, { generateImage: true });
    } else {
      await sendMessage(content, options);
    }
  };

  return (
    <>
      {/* 浮动按钮 */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-20 right-6 z-50 w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full shadow-lg shadow-indigo-500/30 flex items-center justify-center hover:shadow-xl hover:shadow-indigo-500/40 transition-shadow"
          >
            <MessageCircle className="w-6 h-6 text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 聊天窗口 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-6 z-50 w-[380px] sm:w-[420px] h-[700px] max-h-[85vh] bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl shadow-black/50 flex flex-col overflow-hidden"
          >
            {/* 头部 */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700/50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-200">AI 启蒙助手</h3>
                  <p className="text-xs text-slate-400">
                    {config.apiKey ? '已连接' : '未配置'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {/* 设置按钮 */}
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className={`p-2 rounded-lg transition-colors ${
                    showSettings
                      ? 'bg-indigo-500/20 text-indigo-300'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                </button>
                {/* 清空历史按钮 */}
                {messages.length > 0 && (
                  <button
                    onClick={clearChatHistory}
                    className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    title="清空对话"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                {/* 关闭按钮 */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 设置面板 */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-y-auto max-h-[320px] border-b border-slate-700/50"
                >
                  <div className="p-3">
                    <ApiKeyConfig
                      config={config}
                      onSave={saveApiConfig}
                      onClear={clearApiConfig}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 消息列表 */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* 空状态 */}
              {messages.length === 0 && !config.apiKey && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center mb-4">
                    <Bot className="w-8 h-8 text-indigo-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-200 mb-2">
                    欢迎使用 AI 启蒙助手
                  </h4>
                  <p className="text-sm text-slate-400 mb-4">
                    我是你的 AI 学习伙伴，可以帮你解答课程问题、一起探索 AI 的奥秘。
                  </p>
                  <button
                    onClick={() => setShowSettings(true)}
                    className="px-4 py-2 bg-indigo-500/20 text-indigo-300 rounded-lg text-sm font-medium hover:bg-indigo-500/30 transition-colors"
                  >
                    配置 API 密钥开始使用
                  </button>
                </div>
              )}

              {messages.length === 0 && config.apiKey && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center mb-4">
                    <Bot className="w-8 h-8 text-indigo-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-200 mb-2">
                    开始对话吧
                  </h4>
                  <p className="text-sm text-slate-400">
                    问我关于课程内容的问题，或者聊聊你对 AI 的想法～
                  </p>
                </div>
              )}

              {/* 消息列表 */}
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}

              {/* 输入中指示器 */}
              {isLoading && <TypingIndicator />}

              {/* 滚动锚点 */}
              <div ref={messagesEndRef} />
            </div>

            {/* 错误提示 */}
            {error && (
              <div className="px-4 py-2 bg-red-500/10 border-t border-red-500/30">
                <p className="text-xs text-red-400">{error}</p>
              </div>
            )}

            {/* 输入框 */}
            <ChatInput onSend={handleSendMessage} isLoading={isLoading} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default AIChatWidget;
