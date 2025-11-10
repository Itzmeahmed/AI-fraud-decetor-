
export enum RiskLevel {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  VeryHigh = 'Very High',
  None = 'None'
}

export interface AnalysisResult {
  fraudScore: number;
  riskLevel: RiskLevel;
  explanation: string;
  keyRedFlags: string[];
  recommendations: string[];
}
