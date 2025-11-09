// Copilot Prompt: Define shared types for AI-driven health text analysis results.

export type ClinicalDomain =
  | "Cardiology"
  | "Pulmonary"
  | "Health_Management"
  | "Other";

export interface AnalysisResult {
  domain: ClinicalDomain;
  labels: string[];
  confidence: number;
  action_suggestion: string;
}
