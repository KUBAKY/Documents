'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { storage } from '@/lib/utils';
import { getSystemPromptWithContext } from '@/lib/data/ai-assistant-prompt';

// 存储键
const API_KEY_STORAGE_KEY = 'ai-assistant-api-key';
const API_PROVIDER_STORAGE_KEY = 'ai-assistant-provider';
const API_BASE_URL_STORAGE_KEY = 'ai-assistant-base-url';
const CHAT_HISTORY_STORAGE_KEY = 'ai-assistant-chat-history';
const USER_PROGRESS_STORAGE_KEY = 'ai-assistant-user-progress';

// API提供商类型
export type APIProvider = 'openrouter' | 'openai';

// 消息类型
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  type?: 'text' | 'image' | 'error';
  imageUrl?: string;
  timestamp: number;
}

// 用户进度
export interface UserProgress {
  currentLesson?: number;
  completedLessons?: number[];
  interests?: string[];
  projectTopic?: string;
}

// AI配置
export interface AIConfig {
  apiKey: string;
  provider: APIProvider;
  model?: string;
  baseUrl?: string; // 自定义API URL
}

// OpenRouter模型列表
export const OPENROUTER_MODELS = [
  { id: 'anthropic/claude-3.5-sonnet', name: 'Claude 3.5 Sonnet', supportsImage: true },
  { id: 'anthropic/claude-3-opus', name: 'Claude 3 Opus', supportsImage: true },
  { id: 'openai/gpt-4o', name: 'GPT-4o', supportsImage: true },
  { id: 'openai/gpt-4o-mini', name: 'GPT-4o Mini', supportsImage: true },
  { id: 'meta-llama/llama-3.2-90b-vision-instruct', name: 'Llama 3.2 Vision', supportsImage: true },
  { id: 'google/gemini-flash-1.5', name: 'Gemini Flash 1.5', supportsImage: true },
  { id: 'deepseek/deepseek-chat', name: 'DeepSeek V3', supportsImage: false },
];

// OpenAI模型列表
export const OPENAI_MODELS = [
  { id: 'gpt-4o', name: 'GPT-4o', supportsImage: true },
  { id: 'gpt-4o-mini', name: 'GPT-4o Mini', supportsImage: true },
  { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', supportsImage: true },
  { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', supportsImage: false },
];

export function useAIAssistant() {
  // API配置状态
  const [config, setConfig] = useState<AIConfig>({
    apiKey: '',
    provider: 'openrouter',
    model: 'anthropic/claude-3.5-sonnet',
  });

  // 对话历史
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // 用户进度
  const [userProgress, setUserProgress] = useState<UserProgress>({});

  // 加载状态
  const [isLoading, setIsLoading] = useState(false);

  // 错误信息
  const [error, setError] = useState<string | null>(null);

  // 初始化：从localStorage加载数据
  useEffect(() => {
    const savedApiKey = storage.get<string>(API_KEY_STORAGE_KEY, '');
    const savedProvider = storage.get<APIProvider>(API_PROVIDER_STORAGE_KEY, 'openrouter');
    const savedBaseUrl = storage.get<string>(API_BASE_URL_STORAGE_KEY, '');
    const savedHistory = storage.get<ChatMessage[]>(CHAT_HISTORY_STORAGE_KEY, []);
    const savedProgress = storage.get<UserProgress>(USER_PROGRESS_STORAGE_KEY, {});

    if (savedApiKey) {
      setConfig(prev => ({ ...prev, apiKey: savedApiKey, provider: savedProvider, baseUrl: savedBaseUrl || undefined }));
    }
    if (savedHistory.length > 0) {
      setMessages(savedHistory);
    }
    if (Object.keys(savedProgress).length > 0) {
      setUserProgress(savedProgress);
    }
  }, []);

  // 保存API配置
  const saveApiConfig = useCallback((newConfig: AIConfig) => {
    setConfig(newConfig);
    storage.set(API_KEY_STORAGE_KEY, newConfig.apiKey);
    storage.set(API_PROVIDER_STORAGE_KEY, newConfig.provider);
    if (newConfig.baseUrl) {
      storage.set(API_BASE_URL_STORAGE_KEY, newConfig.baseUrl);
    } else {
      storage.remove(API_BASE_URL_STORAGE_KEY);
    }
  }, []);

  // 清除API配置
  const clearApiConfig = useCallback(() => {
    setConfig({ apiKey: '', provider: 'openrouter', model: 'anthropic/claude-3.5-sonnet' });
    storage.remove(API_KEY_STORAGE_KEY);
    storage.remove(API_PROVIDER_STORAGE_KEY);
    storage.remove(API_BASE_URL_STORAGE_KEY);
  }, []);

  // 保存对话历史
  const saveChatHistory = useCallback((newMessages: ChatMessage[]) => {
    setMessages(newMessages);
    storage.set(CHAT_HISTORY_STORAGE_KEY, newMessages);
  }, []);

  // 清除对话历史
  const clearChatHistory = useCallback(() => {
    setMessages([]);
    storage.remove(CHAT_HISTORY_STORAGE_KEY);
  }, []);

  // 更新用户进度
  const updateUserProgress = useCallback((progress: Partial<UserProgress>) => {
    const newProgress = { ...userProgress, ...progress };
    setUserProgress(newProgress);
    storage.set(USER_PROGRESS_STORAGE_KEY, newProgress);
  }, [userProgress]);

  // 生成唯一ID
  const generateId = () => Math.random().toString(36).substring(2, 15);

  // 发送消息到AI
  const sendMessage = useCallback(async (
    content: string,
    options?: { imageBase64?: string; generateImage?: boolean }
  ) => {
    if (!config.apiKey) {
      setError('请先配置API Key');
      return;
    }

    setIsLoading(true);
    setError(null);

    // 添加用户消息
    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content,
      type: options?.imageBase64 ? 'image' : 'text',
      timestamp: Date.now(),
    };

    const newMessages = [...messages, userMessage];
    saveChatHistory(newMessages);

    try {
      // 构建系统提示词
      const systemPrompt = getSystemPromptWithContext(userProgress);

      // 构建请求体
      const requestBody: any = {
        model: config.model,
        messages: [
          { role: 'system', content: systemPrompt },
          ...newMessages.slice(-10).map(m => ({ // 只保留最近10条消息
            role: m.role,
            content: m.content,
          })),
        ],
        stream: true,
      };

      // 如果有图片，添加图片内容
      if (options?.imageBase64) {
        const lastMessage = requestBody.messages[requestBody.messages.length - 1];
        lastMessage.content = [
          { type: 'text', text: content },
          {
            type: 'image_url',
            image_url: {
              url: `data:image/jpeg;base64,${options.imageBase64}`,
            },
          },
        ];
      }

      // 调用API
      const apiUrl = config.baseUrl || (config.provider === 'openrouter'
        ? 'https://openrouter.ai/api/v1/chat/completions'
        : 'https://api.openai.com/v1/chat/completions');

      const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.apiKey}`,
            ...(config.provider === 'openrouter' && {
              'HTTP-Referer': window.location.origin,
              'X-Title': 'AI素养启蒙助手',
            }),
          },
          body: JSON.stringify(requestBody),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'API请求失败');
      }

      // 处理流式响应
      const reader = response.body?.getReader();
      if (!reader) throw new Error('无法读取响应');

      // 添加助手消息占位
      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: '',
        type: 'text',
        timestamp: Date.now(),
      };

      const messagesWithAssistant = [...newMessages, assistantMessage];
      setMessages(messagesWithAssistant);

      // 读取流
      const decoder = new TextDecoder();
      let fullContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(line => line.trim());

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                fullContent += content;
                // 更新消息内容
                setMessages(prev => {
                  const updated = [...prev];
                  const lastMsg = updated[updated.length - 1];
                  if (lastMsg.role === 'assistant') {
                    lastMsg.content = fullContent;
                  }
                  return updated;
                });
              }
            } catch (e) {
              // 忽略解析错误
            }
          }
        }
      }

      // 保存完整响应
      const finalMessages = [...newMessages];
      const lastAssistantMsg = finalMessages[finalMessages.length - 1];
      if (lastAssistantMsg?.role === 'assistant') {
        lastAssistantMsg.content = fullContent;
      } else {
        finalMessages.push({
          id: generateId(),
          role: 'assistant',
          content: fullContent,
          type: 'text',
          timestamp: Date.now(),
        });
      }
      saveChatHistory(finalMessages);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '未知错误';
      setError(errorMessage);

      // 添加错误消息
      const errorMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: `抱歉，发生了错误：${errorMessage}`,
        type: 'error',
        timestamp: Date.now(),
      };
      saveChatHistory([...newMessages, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [config, messages, userProgress, saveChatHistory]);

  // 生成图片
  const generateImage = useCallback(async (prompt: string) => {
    if (!config.apiKey) {
      setError('请先配置API Key');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      // 使用OpenAI DALL-E或OpenRouter的图像模型
      const imageApiUrl = config.baseUrl
        ? `${config.baseUrl.replace('/chat/completions', '')}/images/generations`
        : (config.provider === 'openrouter'
          ? 'https://openrouter.ai/api/v1/images/generations'
          : 'https://api.openai.com/v1/images/generations');

      const response = await fetch(imageApiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.apiKey}`,
            ...(config.provider === 'openrouter' && {
              'HTTP-Referer': window.location.origin,
              'X-Title': 'AI素养启蒙助手',
            }),
          },
          body: JSON.stringify({
            model: 'dall-e-3',
            prompt,
            n: 1,
            size: '1024x1024',
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || '图像生成失败');
      }

      const data = await response.json();
      return data.data?.[0]?.url;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '未知错误';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [config]);

  return {
    // 状态
    config,
    messages,
    userProgress,
    isLoading,
    error,

    // 操作方法
    saveApiConfig,
    clearApiConfig,
    sendMessage,
    generateImage,
    clearChatHistory,
    updateUserProgress,
    setError,

    // 常量
    availableModels: config.provider === 'openrouter' ? OPENROUTER_MODELS : OPENAI_MODELS,
  };
}

export default useAIAssistant;
