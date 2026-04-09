'use client';

import { useState, useRef } from 'react';
import { Send, Image as ImageIcon, Wand2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatInputProps {
  onSend: (content: string, options?: { imageBase64?: string; generateImage?: boolean }) => void;
  isLoading: boolean;
}

export function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [input, setInput] = useState('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [isImageMode, setIsImageMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!input.trim() && !imageBase64) return;

    onSend(input, {
      imageBase64: imageBase64 || undefined,
      generateImage: isImageMode,
    });

    setInput('');
    setImageBase64(null);
    setIsImageMode(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 检查文件类型
    if (!file.type.startsWith('image/')) {
      alert('请上传图片文件');
      return;
    }

    // 检查文件大小（限制为 5MB）
    if (file.size > 5 * 1024 * 1024) {
      alert('图片大小不能超过 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      // 移除 data:image/xxx;base64, 前缀
      const base64Data = base64.split(',')[1];
      setImageBase64(base64Data);
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImageBase64(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="border-t border-slate-700/50 bg-slate-800/50 p-3">
      {/* 模式切换和预览 */}
      <div className="flex items-center gap-2 mb-2">
        {/* 文生图模式切换 */}
        <button
          onClick={() => setIsImageMode(!isImageMode)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
            isImageMode
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/50'
              : 'bg-slate-700/50 text-slate-400 border border-slate-600/50 hover:bg-slate-700'
          }`}
        >
          <Wand2 className="w-3.5 h-3.5" />
          {isImageMode ? '文生图模式' : '普通模式'}
        </button>

        {/* 已上传图片预览 */}
        <AnimatePresence>
          {imageBase64 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-1.5 px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-lg text-xs border border-indigo-500/30"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>已选图片</span>
              <button
                onClick={clearImage}
                className="ml-1 p-0.5 hover:bg-indigo-500/30 rounded"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 输入框 */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isImageMode
                ? '描述你想生成的图片...'
                : imageBase64
                ? '描述这张图片，或询问关于它的问题...'
                : '输入消息，按 Enter 发送...'
            }
            disabled={isLoading}
            rows={1}
            className="w-full px-3 py-2.5 pr-10 bg-slate-900/50 border border-slate-700 rounded-xl text-sm text-slate-200 placeholder-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 disabled:opacity-50"
            style={{ minHeight: '44px', maxHeight: '120px' }}
          />
        </div>

        {/* 图片上传按钮 */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading || isImageMode}
          className={`p-2.5 rounded-xl border transition-all flex-shrink-0 ${
            imageBase64
              ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50'
              : 'bg-slate-700/50 text-slate-400 border-slate-600/50 hover:bg-slate-700 disabled:opacity-50'
          }`}
          title="上传图片"
        >
          <ImageIcon className="w-5 h-5" />
        </button>

        {/* 发送按钮 */}
        <button
          onClick={handleSend}
          disabled={isLoading || (!input.trim() && !imageBase64)}
          className="p-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex-shrink-0"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>

      {/* 提示文字 */}
      <p className="text-xs text-slate-500 mt-2 px-1">
        {isImageMode
          ? '文生图模式：描述你想要的图片，AI 会为你生成'
          : 'Shift + Enter 换行，Enter 发送'}
      </p>
    </div>
  );
}

export default ChatInput;
