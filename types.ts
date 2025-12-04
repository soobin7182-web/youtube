export interface ScriptState {
  originalTranscript: string;
  selectedTopic: string;
  step: AppStep;
  analysisData: AnalysisResult | null;
  finalResult: GeneratedScript | null;
  error: string | null;
}

export enum AppStep {
  INPUT = 'INPUT',           // User enters transcript
  ANALYZING = 'ANALYZING',   // Processing transcript
  SELECTING = 'SELECTING',   // User selects from suggested topics
  WRITING = 'WRITING',       // Generating final script
  COMPLETE = 'COMPLETE'      // Show result
}

export interface AnalysisResult {
  analysis: string;        // Structural breakdown
  suggestions: string[];   // List of recommended topics
}

export interface GeneratedScript {
  script: string;          // The final script
  commentary: string;      // Notes on how structure was applied
}
