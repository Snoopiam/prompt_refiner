export enum RefinementMode {
  GENERAL = 'General',
  CODING = 'Coding & Development',
  CREATIVE = 'Creative Writing',
  DATA = 'Data & Schema',
  ACADEMIC = 'Academic & Research',
  IMAGE = 'Image & Vision'
}

export interface RefinedResponse {
  refined_prompt: string;
  reasoning_summary: string;
  key_improvements: string[];
}

export interface HistoryItem {
  id: string;
  original: string;
  refined: RefinedResponse;
  mode: RefinementMode;
  timestamp: number;
}