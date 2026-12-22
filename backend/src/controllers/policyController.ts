import { NextFunction, Request, Response } from 'express';
import { config } from '../config/env';
import { SUPPORTED_LANGUAGES } from '../config/languages';
import { analyzePolicyWithAI, chatWithPolicyAI } from '../services/aiService';
import { AnalyzeRequest, ChatRequest } from '../types/policy';

export async function analyzePolicy(
  req: Request<unknown, unknown, AnalyzeRequest>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { policyText, language } = req.body;
    const result = await analyzePolicyWithAI(policyText, language);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function chatWithPolicy(
  req: Request<unknown, unknown, ChatRequest>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { question, policyText, analysis, language, history } = req.body;
    const result = await chatWithPolicyAI(question, policyText, language, analysis, history);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export function healthCheck(_req: Request, res: Response): void {
  res.status(200).json({
    status: 'ok',
    service: 'PrivacySaarthi AI Backend',
    aiConfigured: Boolean(config.aiApiKey) && config.aiProvider !== 'demo',
    provider: config.aiProvider,
    model: config.aiModel,
    supportedLanguages: Object.values(SUPPORTED_LANGUAGES),
    timestamp: new Date().toISOString(),
  });
}
