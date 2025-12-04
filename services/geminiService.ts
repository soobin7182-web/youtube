import { GoogleGenAI } from "@google/genai";
import { AnalysisResult, GeneratedScript } from "../types";

// API 키를 동적으로 가져오는 함수
let currentApiKey: string = '';

export const setApiKey = (key: string) => {
  currentApiKey = key;
};

const getAI = () => {
  const apiKey = currentApiKey || import.meta.env.VITE_GEMINI_API_KEY || '';
  if (!apiKey) {
    throw new Error("API 키가 설정되지 않았습니다. 설정 버튼을 눌러 API 키를 입력해주세요.");
  }
  return new GoogleGenAI({ apiKey });
};

// Step 1: Analyze structure and suggest topics
export const analyzeAndSuggestTopics = async (
  originalTranscript: string
): Promise<AnalysisResult> => {
  const ai = getAI();

  const prompt = `
    당신은 대한민국 최고의 유튜브 컨설턴트입니다. 아래 제공되는 "바이럴 영상 대본"을 분석하세요.

    1. 대본의 성공 요인(구조, 훅, 시청 지속 장치, 감정선, CTA 등)을 분석하십시오.
    2. 이 대본의 구조와 흐름을 그대로 적용했을 때 대박이 날 만한 **새로운 주제 5가지**를 추천하십시오.

    대본:
    "${originalTranscript.slice(0, 20000)}"

    응답은 반드시 아래 JSON 형식으로 반환해야 합니다:
    {
      "analysis": "분석 내용을 마크다운 형식으로 작성 (구조적 특징 위주)",
      "suggestions": ["주제 1", "주제 2", "주제 3", "주제 4", "주제 5"]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const responseText = response.text;
    if (!responseText) throw new Error("Gemini로부터 응답을 받지 못했습니다.");

    return JSON.parse(responseText) as AnalysisResult;
  } catch (error: any) {
    console.error("Analysis Error:", error);
    throw new Error("대본 분석 중 오류가 발생했습니다. 다시 시도해주세요.");
  }
};

// Step 2: Generate script based on analysis and selected topic
export const generateFinalScript = async (
  originalTranscript: string,
  analysis: string,
  targetTopic: string
): Promise<GeneratedScript> => {
  const ai = getAI();

  const prompt = `
    당신은 전문 방송 작가입니다. 
    
    목표: "원래 대본"의 성공적인 구조(분석 내용 참고)를 벤치마킹하여, "새로운 주제"에 맞는 완벽한 유튜브 대본을 작성하십시오.
    
    새로운 주제: "${targetTopic}"
    
    원래 대본 분석 내용:
    "${analysis}"
    
    참고용 원래 대본 (일부):
    "${originalTranscript.slice(0, 5000)}"

    지침:
    1. 원래 대본의 오프닝 훅 스타일, 전개 속도, 반전 요소, 마무리 방식을 그대로 모방하십시오.
    2. 말투와 톤앤매너도 유사하게 유지하십시오.
    3. **반드시 한국어로 작성하십시오.**

    응답은 아래 JSON 형식으로 반환해야 합니다:
    {
      "script": "완성된 대본 (마크다운 형식, [지문] 포함)",
      "commentary": "이 대본이 원래 대본의 어떤 구조적 특징을 가져왔는지에 대한 간략한 설명 (마크다운)"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const responseText = response.text;
    if (!responseText) throw new Error("Gemini로부터 응답을 받지 못했습니다.");

    return JSON.parse(responseText) as GeneratedScript;
  } catch (error: any) {
    console.error("Generation Error:", error);
    throw new Error("대본 생성 중 오류가 발생했습니다. 다시 시도해주세요.");
  }
};
