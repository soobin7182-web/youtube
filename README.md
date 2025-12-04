# 🎬 TubeAlchemy

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=flat&logo=vercel)](https://vercel.com)
[![Powered by Gemini](https://img.shields.io/badge/Powered%20by-Gemini%202.5-blue?style=flat&logo=google)](https://ai.google.dev)

**떡상 영상의 DNA를 복제하세요!**

바이럴 유튜브 영상의 대본을 분석하고, 그 구조를 다른 주제에 적용한 새로운 대본을 AI로 자동 생성하는 웹 애플리케이션입니다.

## ✨ 주요 기능

- 📊 **대본 구조 분석**: 성공한 영상의 훅, 전개, CTA 등 핵심 요소 분석
- 💡 **주제 추천**: 분석된 구조에 최적화된 5가지 새로운 주제 제안
- ✍️ **자동 대본 생성**: 선택한 주제로 완전히 새로운 대본 작성
- 🔐 **안전한 API 키 관리**: 로컬 스토리지에 API 키를 저장하여 매번 입력할 필요 없음
- 🎨 **깔끔한 UI**: 직관적이고 현대적인 디자인

## 🚀 빠른 시작

### 1. 저장소 클론

```bash
git clone https://github.com/soobin7182-web/youtube.git
cd youtube
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경 변수 설정 (선택사항)

`.env` 파일을 생성하고 Gemini API 키를 설정할 수 있습니다:

```bash
cp .env.example .env
```

`.env` 파일에 API 키 입력:
```
VITE_GEMINI_API_KEY=your_api_key_here
```

> 💡 **참고**: API 키는 웹 UI에서도 입력할 수 있습니다. 환경 변수 설정은 선택사항입니다.

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어 확인하세요.

## 🔑 API 키 발급

1. [Google AI Studio](https://aistudio.google.com/app/apikey)에 접속
2. Google 계정으로 로그인
3. "Create API Key" 버튼 클릭
4. 생성된 API 키를 복사하여 앱의 설정 버튼(⚙️)에서 입력

> 🆓 **무료**: Gemini API는 무료 할당량을 제공합니다!

## 📦 빌드 및 배포

### 로컬 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

### Vercel 배포

#### 방법 1: GitHub 연동 (추천)

1. [Vercel](https://vercel.com)에 로그인
2. "New Project" 클릭
3. GitHub 저장소 선택
4. 자동으로 감지된 설정 확인 후 Deploy

#### 방법 2: CLI 사용

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

> **중요**: Vercel에서는 환경 변수를 설정할 필요가 없습니다. 사용자가 웹 UI에서 직접 API 키를 입력합니다.

## 🛠️ 기술 스택

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS (Inline)
- **AI**: Google Gemini 2.5 Flash
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📖 사용 방법

1. **API 키 설정**: 우측 상단 ⚙️ 버튼을 클릭하여 Gemini API 키 입력
2. **대본 입력**: 바이럴된 영상의 전체 자막/대본을 붙여넣기
3. **분석 실행**: "대본 분석 및 주제 추천받기" 버튼 클릭
4. **주제 선택**: 추천된 5가지 주제 중 하나를 선택
5. **결과 확인**: 생성된 새로운 대본을 확인하고 복사

## 🔒 개인정보 보호

- API 키는 사용자의 브라우저 로컬 스토리지에만 저장됩니다
- 서버로 전송되지 않으며, 모든 API 호출은 클라이언트에서 직접 실행됩니다
- 언제든지 설정에서 API 키를 삭제할 수 있습니다

## 🤝 기여

Issues와 Pull Requests를 환영합니다!

## 📄 라이선스

MIT License

## 👤 제작자

Created with ❤️ by [soobin7182-web](https://github.com/soobin7182-web)

---

⭐ 이 프로젝트가 도움이 되었다면 스타를 눌러주세요!
