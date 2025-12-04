import React, { useState } from 'react';
import { analyzeAndSuggestTopics, generateFinalScript, setApiKey } from './services/geminiService';
import { ScriptState, AppStep } from './types';
import Button from './components/ui/Button';
import GeneratedResult from './components/GeneratedResult';
import MarkdownRenderer from './components/MarkdownRenderer';
import ApiKeySettings from './components/ApiKeySettings';
import { Wand2, Youtube, AlertCircle, Sparkles, ArrowRight, BrainCircuit, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<ScriptState>({
    originalTranscript: '',
    selectedTopic: '',
    step: AppStep.INPUT,
    analysisData: null,
    finalResult: null,
    error: null,
  });

  // API 키 변경 핸들러
  const handleApiKeyChange = (apiKey: string) => {
    setApiKey(apiKey);
  };

  // Step 1: Analyze and Suggest
  const handleAnalyze = async () => {
    if (!state.originalTranscript.trim()) return;

    setState(prev => ({ ...prev, step: AppStep.ANALYZING, error: null }));

    try {
      const data = await analyzeAndSuggestTopics(state.originalTranscript);
      setState(prev => ({ 
        ...prev, 
        analysisData: data, 
        step: AppStep.SELECTING 
      }));
    } catch (err: any) {
      setState(prev => ({ 
        ...prev, 
        step: AppStep.INPUT, 
        error: err.message || "분석 중 오류가 발생했습니다." 
      }));
    }
  };

  // Step 2: Select Topic and Generate
  const handleTopicSelection = async (topic: string) => {
    if (!state.analysisData) return;

    setState(prev => ({ 
      ...prev, 
      selectedTopic: topic,
      step: AppStep.WRITING, 
      error: null 
    }));

    try {
      const result = await generateFinalScript(
        state.originalTranscript,
        state.analysisData.analysis,
        topic
      );
      setState(prev => ({ ...prev, finalResult: result, step: AppStep.COMPLETE }));
    } catch (err: any) {
      setState(prev => ({ 
        ...prev, 
        step: AppStep.SELECTING, 
        error: err.message || "대본 생성 중 오류가 발생했습니다." 
      }));
    }
  };

  const handleReset = () => {
    setState({
      originalTranscript: '',
      selectedTopic: '',
      step: AppStep.INPUT,
      analysisData: null,
      finalResult: null,
      error: null,
    });
  };

  const renderStepContent = () => {
    switch (state.step) {
      case AppStep.INPUT:
      case AppStep.ANALYZING:
        return (
          <div className="glass-panel p-6 rounded-2xl border border-zinc-800/50 shadow-xl animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                  <Youtube className="w-4 h-4 text-red-500" />
                  바이럴 영상 대본 입력
                </label>
                <span className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Step 1</span>
              </div>
              <textarea
                className="w-full h-64 bg-black/40 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-300 placeholder:text-zinc-600 focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none"
                placeholder="떡상한 영상의 자막(스크립트) 전체를 여기에 붙여넣으세요..."
                value={state.originalTranscript}
                disabled={state.step === AppStep.ANALYZING}
                onChange={(e) => setState(prev => ({ ...prev, originalTranscript: e.target.value }))}
              />
              <Button 
                onClick={handleAnalyze} 
                isLoading={state.step === AppStep.ANALYZING} 
                className="w-full shadow-xl shadow-primary/10 mt-4"
                disabled={!state.originalTranscript}
              >
                {state.step === AppStep.ANALYZING ? '구조 분석 및 주제 추출 중...' : '대본 분석 및 주제 추천받기'}
                {!state.step && <BrainCircuit className="w-4 h-4 ml-2" />}
              </Button>
            </div>
          </div>
        );

      case AppStep.SELECTING:
      case AppStep.WRITING:
        return (
          <div className="glass-panel p-6 rounded-2xl border border-zinc-800/50 shadow-xl animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-500" />
                추천 주제 선택
              </h2>
              <button onClick={handleReset} className="text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1">
                <RotateCcw className="w-3 h-3" /> 처음으로
              </button>
            </div>
            
            <div className="mb-6 p-4 bg-primary/5 border border-primary/10 rounded-xl">
               <h3 className="text-sm font-medium text-primary mb-2">💡 구조 분석 요약</h3>
               <div className="max-h-32 overflow-y-auto pr-2">
                 <MarkdownRenderer content={state.analysisData?.analysis || ''} />
               </div>
            </div>

            <p className="text-sm text-zinc-400 mb-4">이 구조를 적용했을 때 가장 효과적인 주제들입니다:</p>
            
            <div className="space-y-3">
              {state.analysisData?.suggestions.map((topic, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTopicSelection(topic)}
                  disabled={state.step === AppStep.WRITING}
                  className="w-full text-left p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-primary/50 hover:bg-primary/5 transition-all group flex items-center justify-between"
                >
                  <span className="text-zinc-200 group-hover:text-white font-medium">{topic}</span>
                  {state.step === AppStep.WRITING && state.selectedTopic === topic ? (
                     <Sparkles className="w-4 h-4 text-primary animate-spin-slow" />
                  ) : (
                     <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </button>
              ))}
            </div>
            {state.step === AppStep.WRITING && (
               <div className="mt-4 text-center text-sm text-zinc-500 animate-pulse">
                  선택한 주제로 대본을 재구성하고 있습니다...
               </div>
            )}
          </div>
        );

      case AppStep.COMPLETE:
        return (
          <div className="glass-panel p-6 rounded-2xl border border-zinc-800/50 shadow-xl">
             <div className="flex items-center justify-between mb-6">
               <div>
                  <h2 className="text-lg font-semibold text-white">생성 완료!</h2>
                  <p className="text-sm text-zinc-400">주제: {state.selectedTopic}</p>
               </div>
               <Button variant="secondary" onClick={handleReset} className="text-xs py-2 px-4 h-auto">
                 새로운 대본 만들기
               </Button>
             </div>
             {state.finalResult && <GeneratedResult data={state.finalResult} />}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-zinc-100 font-sans selection:bg-primary/30">
      {/* API Key Settings */}
      <ApiKeySettings onApiKeyChange={handleApiKeyChange} />

      {/* Background Decor */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] opacity-30"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] opacity-30"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-16 max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            Gemini 2.5 Flash 기반
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-200 to-zinc-500">
            Tube<span className="text-primary">Alchemy</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto">
            떡상 영상의 <span className="text-zinc-200 font-semibold">DNA를 복제하세요</span>. 
            대본만 넣으면 구조를 분석하고, 딱 맞는 새로운 주제로 대본을 써드립니다.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-12">
           <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${state.step === AppStep.INPUT || state.step === AppStep.ANALYZING ? 'bg-primary shadow-lg shadow-primary/50' : 'bg-zinc-800'}`}></div>
              <div className={`w-12 h-1 rounded-full ${state.step === AppStep.SELECTING || state.step === AppStep.WRITING || state.step === AppStep.COMPLETE ? 'bg-primary' : 'bg-zinc-800'}`}></div>
              <div className={`w-3 h-3 rounded-full ${state.step === AppStep.SELECTING || state.step === AppStep.WRITING ? 'bg-primary shadow-lg shadow-primary/50' : (state.step === AppStep.COMPLETE ? 'bg-primary' : 'bg-zinc-800')}`}></div>
              <div className={`w-12 h-1 rounded-full ${state.step === AppStep.COMPLETE ? 'bg-primary' : 'bg-zinc-800'}`}></div>
              <div className={`w-3 h-3 rounded-full ${state.step === AppStep.COMPLETE ? 'bg-primary shadow-lg shadow-primary/50' : 'bg-zinc-800'}`}></div>
           </div>
        </div>

        {/* Main Interface */}
        <div className="w-full">
          {renderStepContent()}
          
          {state.error && (
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-sm text-red-400">{state.error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;