import React, { useState } from 'react';
import { GeneratedScript } from '../types';
import MarkdownRenderer from './MarkdownRenderer';
import { Copy, Check, FileText, Lightbulb } from 'lucide-react';

interface GeneratedResultProps {
  data: GeneratedScript;
}

const GeneratedResult: React.FC<GeneratedResultProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<'script' | 'commentary'>('script');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = activeTab === 'script' ? data.script : data.commentary;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl">
        {/* Header / Tabs */}
        <div className="border-b border-zinc-800 bg-black/20 flex items-center justify-between px-4 py-3">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('script')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'script' 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <FileText className="w-4 h-4" />
              완성된 대본
            </button>
            <button
              onClick={() => setActiveTab('commentary')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'commentary' 
                  ? 'bg-secondary/10 text-secondary border border-secondary/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              적용 포인트
            </button>
          </div>
          
          <button
            onClick={handleCopy}
            className="p-2 text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-zinc-800"
            title="복사하기"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8 min-h-[500px] max-h-[800px] overflow-y-auto">
          {activeTab === 'script' ? (
             <div className="animate-in fade-in zoom-in-95 duration-300">
                <MarkdownRenderer content={data.script} />
             </div>
          ) : (
             <div className="animate-in fade-in zoom-in-95 duration-300">
                <div className="bg-secondary/5 border border-secondary/10 p-4 rounded-xl mb-6">
                  <h4 className="text-secondary font-semibold mb-2">벤치마킹 포인트</h4>
                  <p className="text-zinc-400 text-sm">
                    AI가 원본 영상의 성공 구조를 어떻게 새 주제에 녹여냈는지 설명합니다.
                  </p>
                </div>
                <MarkdownRenderer content={data.commentary} />
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeneratedResult;