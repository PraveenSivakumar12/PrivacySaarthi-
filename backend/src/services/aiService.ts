import { config } from '../config/env';
import {
  AnalyzeResponse,
  ChatMessage,
  ChatResponse,
  PolicyAnalysisResult,
  PolicyRiskItem,
  RiskLevel,
  SupportedLanguageCode,
} from '../types/policy';
import { generateMockAnalysis, generateMockChatAnswer } from './mockAnalysisService';
import { buildAnalysisPrompt, buildChatPrompt } from './promptBuilder';

const VALID_RISK_LEVELS: RiskLevel[] = ['High', 'Medium', 'Low', 'Not Mentioned', 'Unclear'];

function normalizeRiskLevel(level: unknown): RiskLevel {
  if (typeof level !== 'string') return 'Unclear';
  const normalized = level.trim().toLowerCase();
  if (normalized.includes('high')) return 'High';
  if (normalized.includes('medium')) return 'Medium';
  if (normalized.includes('low')) return 'Low';
  if (normalized.includes('not mentioned') || normalized === 'none') return 'Not Mentioned';
  if (VALID_RISK_LEVELS.includes(level as RiskLevel)) return level as RiskLevel;
  return 'Unclear';
}

function toStringArray(value: unknown, fallback: string[] = []): string[] {
  if (!Array.isArray(value)) return fallback;
  return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
}

function sanitizeAnalysisResult(raw: unknown): PolicyAnalysisResult {
  const data = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const sub = (
    typeof data.subscriptionDetails === 'object' && data.subscriptionDetails !== null
      ? data.subscriptionDetails
      : {}
  ) as Record<string, unknown>;

  const rawRisks = Array.isArray(data.risks) ? data.risks : [];
  const risks: PolicyRiskItem[] = rawRisks
    .filter((r): r is Record<string, unknown> => typeof r === 'object' && r !== null)
    .map((r) => ({
      title: typeof r.title === 'string' && r.title.trim() ? r.title.trim() : 'Policy Consideration',
      description:
        typeof r.description === 'string' && r.description.trim()
          ? r.description.trim()
          : 'No additional explanation provided.',
      riskLevel: normalizeRiskLevel(r.riskLevel),
    }));

  return {
    applicationOverview:
      typeof data.applicationOverview === 'string' && data.applicationOverview.trim()
        ? data.applicationOverview.trim()
        : 'Overview could not be extracted from the provided document.',
    dataCollected: toStringArray(data.dataCollected),
    dataUsage: toStringArray(data.dataUsage),
    thirdPartySharing: toStringArray(data.thirdPartySharing),
    subscriptionDetails: {
      autoRenewal:
        typeof sub.autoRenewal === 'string' && sub.autoRenewal.trim()
          ? sub.autoRenewal.trim()
          : 'Not mentioned in the provided document.',
      recurringPayments:
        typeof sub.recurringPayments === 'string' && sub.recurringPayments.trim()
          ? sub.recurringPayments.trim()
          : 'Not mentioned in the provided document.',
      cancellationPolicy:
        typeof sub.cancellationPolicy === 'string' && sub.cancellationPolicy.trim()
          ? sub.cancellationPolicy.trim()
          : 'Not mentioned in the provided document.',
      additionalFees:
        typeof sub.additionalFees === 'string' && sub.additionalFees.trim()
          ? sub.additionalFees.trim()
          : 'Not mentioned in the provided document.',
    },
    risks,
    advantages: toStringArray(data.advantages),
    disadvantages: toStringArray(data.disadvantages),
    recommendations: toStringArray(data.recommendations),
    missingInformation: toStringArray(data.missingInformation),
    overallAssessment:
      typeof data.overallAssessment === 'string' && data.overallAssessment.trim()
        ? data.overallAssessment.trim()
        : 'Review all highlighted sections carefully before accepting.',
  };
}

function extractJsonFromText(text: string): unknown {
  const cleaned = text.trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced && fenced[1]) {
      return JSON.parse(fenced[1].trim());
    }
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('Model response did not contain valid JSON.');
  }
}

async function callGemini(
  systemInstruction: string,
  userPrompt: string,
  jsonMode: boolean
): Promise<string> {
  const baseUrl = config.aiBaseUrl || 'https://generativelanguage.googleapis.com/v1beta';
  const url = `${baseUrl}/models/${encodeURIComponent(config.aiModel)}:generateContent?key=${encodeURIComponent(
    config.aiApiKey
  )}`;

  const body: Record<string, unknown> = {
    system_instruction: { parts: [{ text: systemInstruction }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      temperature: 0.2,
      ...(jsonMode ? { responseMimeType: 'application/json' } : {}),
    },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText.slice(0, 240)}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini API returned an empty response.');
  }
  return text;
}

async function callOpenAICompatible(
  systemInstruction: string,
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>,
  jsonMode: boolean
): Promise<string> {
  const baseUrl = (config.aiBaseUrl || 'https://api.openai.com/v1').replace(/\/$/, '');
  const url = `${baseUrl}/chat/completions`;

  const body: Record<string, unknown> = {
    model: config.aiModel,
    temperature: 0.2,
    messages: [{ role: 'system', content: systemInstruction }, ...messages],
    ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.aiApiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI-compatible API error (${response.status}): ${errText.slice(0, 240)}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const text = data.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error('OpenAI-compatible API returned an empty response.');
  }
  return text;
}

export async function analyzePolicyWithAI(
  policyText: string,
  language: SupportedLanguageCode
): Promise<AnalyzeResponse> {
  const timestamp = new Date().toISOString();

  if (config.aiProvider === 'demo' || !config.aiApiKey) {
    return {
      analysis: generateMockAnalysis(policyText, language),
      language,
      mode: 'demo',
      provider: 'demo-fallback',
      demoReason:
        config.aiProvider === 'demo'
          ? 'AI_PROVIDER is set to demo mode.'
          : 'No AI_API_KEY configured on the server. Running in Demo Fallback Mode.',
      analyzedAt: timestamp,
    };
  }

  try {
    const { systemInstruction, userPrompt } = buildAnalysisPrompt(policyText, language);
    let rawText = '';

    if (config.aiProvider === 'gemini') {
      rawText = await callGemini(systemInstruction, userPrompt, true);
    } else {
      rawText = await callOpenAICompatible(
        systemInstruction,
        [{ role: 'user', content: userPrompt }],
        true
      );
    }

    const parsed = extractJsonFromText(rawText);
    return {
      analysis: sanitizeAnalysisResult(parsed),
      language,
      mode: 'ai',
      provider: `${config.aiProvider}:${config.aiModel}`,
      analyzedAt: timestamp,
    };
  } catch (error) {
    console.warn('[AI Fallback] Policy analysis failed, using demo fallback:', error);
    return {
      analysis: generateMockAnalysis(policyText, language),
      language,
      mode: 'demo',
      provider: 'demo-fallback',
      demoReason:
        error instanceof Error
          ? `AI service unavailable (${error.message}). Showing Demo Fallback analysis.`
          : 'AI service unavailable. Showing Demo Fallback analysis.',
      analyzedAt: timestamp,
    };
  }
}

export async function chatWithPolicyAI(
  question: string,
  policyText: string,
  language: SupportedLanguageCode,
  analysis?: PolicyAnalysisResult,
  history: ChatMessage[] = []
): Promise<ChatResponse> {
  if (config.aiProvider === 'demo' || !config.aiApiKey) {
    return {
      answer: generateMockChatAnswer(question, policyText, language),
      groundedInDocument: true,
      mode: 'demo',
      provider: 'demo-fallback',
      demoReason:
        config.aiProvider === 'demo'
          ? 'AI_PROVIDER is set to demo mode.'
          : 'No AI_API_KEY configured on the server. Running in Demo Fallback Mode.',
    };
  }

  try {
    const { systemInstruction, userPrompt } = buildChatPrompt(
      question,
      policyText,
      language,
      analysis
    );

    const recentHistory = history.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    let answer = '';
    if (config.aiProvider === 'gemini') {
      const historyContext =
        recentHistory.length > 0
          ? `\n\nRecent conversation:\n${recentHistory
              .map((h) => `${h.role.toUpperCase()}: ${h.content}`)
              .join('\n')}`
          : '';
      answer = await callGemini(systemInstruction, `${userPrompt}${historyContext}`, false);
    } else {
      answer = await callOpenAICompatible(
        systemInstruction,
        [...recentHistory, { role: 'user', content: userPrompt }],
        false
      );
    }

    return {
      answer: answer.trim(),
      groundedInDocument: true,
      mode: 'ai',
      provider: `${config.aiProvider}:${config.aiModel}`,
    };
  } catch (error) {
    console.warn('[AI Fallback] Chat failed, using demo fallback:', error);
    return {
      answer: generateMockChatAnswer(question, policyText, language),
      groundedInDocument: true,
      mode: 'demo',
      provider: 'demo-fallback',
      demoReason:
        error instanceof Error
          ? `AI service unavailable (${error.message}). Showing Demo Fallback answer.`
          : 'AI service unavailable. Showing Demo Fallback answer.',
    };
  }
}
