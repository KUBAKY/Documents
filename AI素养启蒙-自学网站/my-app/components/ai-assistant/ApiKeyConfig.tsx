'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, Eye, EyeOff, Save, Trash2, ExternalLink, ChevronDown, Bot, Link2 } from 'lucide-react';
import { AIConfig, APIProvider, OPENROUTER_MODELS, OPENAI_MODELS } from '@/hooks/useAIAssistant';

interface ApiKeyConfigProps {
  config: AIConfig;
  onSave: (config: AIConfig) => void;
  onClear: () => void;
}

export function ApiKeyConfig({ config, onSave, onClear }: ApiKeyConfigProps) {
  const [apiKey, setApiKey] = useState(config.apiKey || '');
  const [provider, setProvider] = useState<APIProvider>(config.provider || 'openrouter');
  const [model, setModel] = useState(config.model || OPENROUTER_MODELS[0].id);
  const [baseUrl, setBaseUrl] = useState(config.baseUrl || '');
  const [showKey, setShowKey] = useState(false);
  const [isExpanded, setIsExpanded] = useState(!config.apiKey);
  const [useCustomUrl, setUseCustomUrl] = useState(!!config.baseUrl);

  const availableModels = provider === 'openrouter' ? OPENROUTER_MODELS : OPENAI_MODELS;

  const handleSave = () => {
    if (apiKey.trim()) {
      onSave({
        apiKey: apiKey.trim(),
        provider,
        model,
        baseUrl: useCustomUrl && baseUrl.trim() ? baseUrl.trim() : undefined,
      });
      setIsExpanded(false);
    }
  };

  const handleClear = () => {
    setApiKey('');
    setProvider('openrouter');
    setModel(OPENROUTER_MODELS[0].id);
    setBaseUrl('');
    setUseCustomUrl(false);
    onClear();
    setIsExpanded(true);
  };

  const handleProviderChange = (newProvider: APIProvider) => {
    setProvider(newProvider);
    // 重置为对应提供商的默认模型
    setModel(newProvider === 'openrouter' ? OPENROUTER_MODELS[0].id : OPENAI_MODELS[0].id);
  };

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
      {/* 头部 - 折叠状态显示摘要 */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Key className="w-4 h-4 text-white" />
          </div>
          <div className="text-left">
            <h3 className="text-sm font-semibold text-slate-200">API 配置</h3>
            <p className="text-xs text-slate-400">
              {config.apiKey
                ? `${provider === 'openrouter' ? 'OpenRouter' : 'OpenAI'} · ${availableModels.find(m => m.id === model)?.name || model}`
                : '尚未配置'}
            </p>
          </div>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* 展开的配置表单 */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-4">
              {/* 提供商选择 */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400">选择 API 提供商</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleProviderChange('openrouter')}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      provider === 'openrouter'
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/50'
                        : 'bg-slate-700/50 text-slate-400 border border-slate-600/50 hover:bg-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Bot className="w-4 h-4" />
                      OpenRouter
                    </div>
                  </button>
                  <button
                    onClick={() => handleProviderChange('openai')}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      provider === 'openai'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                        : 'bg-slate-700/50 text-slate-400 border border-slate-600/50 hover:bg-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"/>
                      </svg>
                      OpenAI
                    </div>
                  </button>
                </div>
              </div>

              {/* API Key 输入 */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400">
                  API 密钥
                  <a
                    href={provider === 'openrouter'
                      ? 'https://openrouter.ai/keys'
                      : 'https://platform.openai.com/api-keys'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1"
                  >
                    获取密钥 <ExternalLink className="w-3 h-3" />
                  </a>
                </label>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder={`sk-${provider === 'openrouter' ? 'or-' : ''}...`}
                    className="w-full px-3 py-2 pr-10 bg-slate-900/50 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
                  />
                  <button
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-xs text-slate-500">
                  密钥仅存储在您的浏览器本地，不会发送到我们的服务器
                </p>
              </div>

              {/* 模型选择 */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400">选择模型</label>
                <div className="relative">
                  <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full px-3 py-2 pr-10 bg-slate-900/50 border border-slate-700 rounded-lg text-sm text-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
                  >
                    {availableModels.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} {m.supportsImage ? '(支持图片)' : ''}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* 自定义API URL */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-400">自定义 API URL</label>
                  <button
                    onClick={() => setUseCustomUrl(!useCustomUrl)}
                    className={`text-xs px-2 py-0.5 rounded-full transition-colors ${
                      useCustomUrl
                        ? 'bg-indigo-500/20 text-indigo-300'
                        : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                    }`}
                  >
                    {useCustomUrl ? '已启用' : '使用默认'}
                  </button>
                </div>
                {useCustomUrl && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="space-y-2"
                  >
                    <div className="relative">
                      <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        value={baseUrl}
                        onChange={(e) => setBaseUrl(e.target.value)}
                        placeholder="https://api.example.com/v1/chat/completions"
                        className="w-full pl-9 pr-3 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
                      />
                    </div>
                    <p className="text-xs text-slate-500">
                      用于代理或本地部署的模型，不填则使用默认URL
                    </p>
                  </motion.div>
                )}
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSave}
                  disabled={!apiKey.trim()}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  保存配置
                </button>
                {config.apiKey && (
                  <button
                    onClick={handleClear}
                    className="px-4 py-2 bg-slate-700 text-slate-300 text-sm font-medium rounded-lg hover:bg-slate-600 transition-all flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    清除
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ApiKeyConfig;
