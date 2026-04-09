'use client';

import { motion } from 'framer-motion';
import { User, Bot, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { ChatMessage as ChatMessageType } from '@/hooks/useAIAssistant';

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const isError = message.type === 'error';
  const isImage = message.type === 'image' || message.imageUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* 头像 */}
      <div
        className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
          isUser
            ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
            : isError
            ? 'bg-red-500/20'
            : 'bg-gradient-to-br from-cyan-500 to-blue-600'
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : isError ? (
          <AlertCircle className="w-4 h-4 text-red-400" />
        ) : (
          <Bot className="w-4 h-4 text-white" />
        )}
      </div>

      {/* 消息内容 */}
      <div
        className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}
      >
        {/* 消息气泡 */}
        <div
          className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-br-md'
              : isError
              ? 'bg-red-500/10 text-red-200 border border-red-500/30 rounded-bl-md'
              : 'bg-slate-700/80 text-slate-200 border border-slate-600/50 rounded-bl-md'
          }`}
        >
          {/* 图片消息 */}
          {isImage && message.imageUrl && (
            <div className="mb-2">
              <img
                src={message.imageUrl}
                alt="Generated"
                className="max-w-full rounded-lg"
                loading="lazy"
              />
            </div>
          )}

          {/* 文本内容 */}
          {message.content && (
            <div className="whitespace-pre-wrap">{message.content}</div>
          )}

          {/* 图片标记 */}
          {isImage && !message.imageUrl && (
            <div className="flex items-center gap-2 text-slate-400">
              <ImageIcon className="w-4 h-4" />
              <span>[图片消息]</span>
            </div>
          )}
        </div>

        {/* 时间戳 */}
        <span className="text-xs text-slate-500 mt-1 px-1">
          {new Date(message.timestamp).toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </div>
    </motion.div>
  );
}

export default ChatMessage;
