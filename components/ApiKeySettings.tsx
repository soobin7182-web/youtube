import React, { useState, useEffect } from 'react';
import { Key, Save, X, Settings } from 'lucide-react';
import Button from './ui/Button';

interface ApiKeySettingsProps {
  onApiKeyChange: (apiKey: string) => void;
}

const STORAGE_KEY = 'gemini_api_key';

const ApiKeySettings: React.FC<ApiKeySettingsProps> = ({ onApiKeyChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [tempKey, setTempKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    // 로컬 스토리지에서 API 키 불러오기
    const savedKey = localStorage.getItem(STORAGE_KEY);
    if (savedKey) {
      setApiKey(savedKey);
      onApiKeyChange(savedKey);
    } else {
      // API 키가 없으면 설정 모달 자동 오픈
      setIsOpen(true);
    }
  }, []);

  const handleSave = () => {
    if (tempKey.trim()) {
      localStorage.setItem(STORAGE_KEY, tempKey.trim());
      setApiKey(tempKey.trim());
      onApiKeyChange(tempKey.trim());
      setIsOpen(false);
      setTempKey('');
    }
  };

  const handleDelete = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApiKey('');
    setTempKey('');
    onApiKeyChange('');
  };

  const handleOpen = () => {
    setTempKey(apiKey);
    setIsOpen(true);
  };

  const handleClose = () => {
    if (!apiKey) {
      // API 키가 없으면 닫을 수 없음
      return;
    }
    setIsOpen(false);
    setTempKey('');
  };

  const maskKey = (key: string) => {
    if (key.length <= 8) return '••••••••';
    return `${key.slice(0, 4)}${'•'.repeat(key.length - 8)}${key.slice(-4)}`;
  };

  return (
    <>
      {/* Settings Button */}
      <button
        onClick={handleOpen}
        className="fixed top-6 right-6 z-40 p-3 rounded-full bg-zinc-900/90 border border-zinc-800 hover:border-primary/50 transition-all shadow-lg hover:shadow-primary/20"
        title="API 키 설정"
      >
        <Settings className="w-5 h-5 text-zinc-400 hover:text-primary transition-colors" />
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="glass-panel w-full max-w-md p-6 rounded-2xl border border-zinc-800/50 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Key className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Gemini API 키 설정</h2>
                  <p className="text-xs text-zinc-500">로컬 브라우저에 안전하게 저장됩니다</p>
                </div>
              </div>
              {apiKey && (
                <button
                  onClick={handleClose}
                  className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  API 키
                </label>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                    placeholder="Gemini API 키를 입력하세요"
                    className="w-full bg-black/40 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-zinc-300 placeholder:text-zinc-600 focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all pr-20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500 hover:text-zinc-300"
                  >
                    {showKey ? '숨기기' : '보기'}
                  </button>
                </div>
              </div>

              {apiKey && (
                <div className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-lg">
                  <p className="text-xs text-zinc-500 mb-1">현재 저장된 키</p>
                  <p className="text-sm text-zinc-300 font-mono">{maskKey(apiKey)}</p>
                </div>
              )}

              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-xs text-blue-300">
                  💡 <a 
                    href="https://aistudio.google.com/app/apikey" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-blue-200"
                  >
                    Google AI Studio
                  </a>에서 무료로 API 키를 발급받을 수 있습니다.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  onClick={handleSave}
                  disabled={!tempKey.trim()}
                  className="flex-1"
                >
                  <Save className="w-4 h-4 mr-2" />
                  저장하기
                </Button>
                {apiKey && (
                  <Button
                    variant="secondary"
                    onClick={handleDelete}
                    className="px-4"
                  >
                    삭제
                  </Button>
                )}
              </div>

              {!apiKey && (
                <p className="text-xs text-center text-amber-400">
                  ⚠️ API 키를 저장해야 서비스를 이용할 수 있습니다
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Status Indicator */}
      {apiKey && !isOpen && (
        <div className="fixed top-6 right-20 z-40 px-3 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-xs text-green-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          API 연결됨
        </div>
      )}
    </>
  );
};

export default ApiKeySettings;
