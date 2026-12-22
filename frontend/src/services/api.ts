import { AnalyzeResponse, ChatMessage, ChatResponse, PolicyAnalysisResult, SupportedLanguageCode } from '../types/policy';

const API_BASE = '/api';

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = typeof data?.error === 'string' ? data.error : `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

export async function checkBackendHealth(): Promise<{
  status: string;
  aiConfigured: boolean;
  provider: string;
  model: string;
}> {
  const res = await fetch(`${API_BASE}/health`);
  return parseJsonResponse(res);
}

export async function analyzePolicyRequest(
  policyText: string,
  language: SupportedLanguageCode
): Promise<AnalyzeResponse> {
  const res = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ policyText, language }),
  });
  return parseJsonResponse<AnalyzeResponse>(res);
}

export async function chatPolicyRequest(payload: {
  question: string;
  policyText: string;
  analysis?: PolicyAnalysisResult;
  language: SupportedLanguageCode;
  history?: ChatMessage[];
}): Promise<ChatResponse> {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJsonResponse<ChatResponse>(res);
}
