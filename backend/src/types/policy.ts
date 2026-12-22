export type RiskLevel = 'High' | 'Medium' | 'Low' | 'Not Mentioned' | 'Unclear';

export type SupportedLanguageCode = 'en' | 'ta' | 'hi' | 'te' | 'ml' | 'kn';

export interface PolicyRiskItem {
  title: string;
  description: string;
  riskLevel: RiskLevel;
}

export interface SubscriptionDetails {
  autoRenewal: string;
  recurringPayments: string;
  cancellationPolicy: string;
  additionalFees: string;
}

export interface PolicyAnalysisResult {
  applicationOverview: string;
  dataCollected: string[];
  dataUsage: string[];
  thirdPartySharing: string[];
  subscriptionDetails: SubscriptionDetails;
  risks: PolicyRiskItem[];
  advantages: string[];
  disadvantages: string[];
  recommendations: string[];
  missingInformation: string[];
  overallAssessment: string;
}

export interface AnalyzeRequest {
  policyText: string;
  language: SupportedLanguageCode;
}

export interface AnalyzeResponse {
  analysis: PolicyAnalysisResult;
  language: SupportedLanguageCode;
  mode: 'ai' | 'demo';
  provider: string;
  demoReason?: string;
  analyzedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  question: string;
  policyText: string;
  analysis?: PolicyAnalysisResult;
  language: SupportedLanguageCode;
  history?: ChatMessage[];
}

export interface ChatResponse {
  answer: string;
  groundedInDocument: boolean;
  mode: 'ai' | 'demo';
  provider: string;
  demoReason?: string;
}
