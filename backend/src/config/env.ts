import dotenv from 'dotenv';

dotenv.config();

export type AIProviderType = 'gemini' | 'openai' | 'openai-compatible' | 'demo';

export interface AppConfig {
  port: number;
  nodeEnv: string;
  frontendOrigin: string;
  aiProvider: AIProviderType;
  aiApiKey: string;
  aiModel: string;
  aiBaseUrl: string;
  maxPolicyLength: number;
  minPolicyLength: number;
}

const rawProvider = (process.env.AI_PROVIDER || 'gemini').toLowerCase();
const validProviders: AIProviderType[] = ['gemini', 'openai', 'openai-compatible', 'demo'];
const aiProvider: AIProviderType = validProviders.includes(rawProvider as AIProviderType)
  ? (rawProvider as AIProviderType)
  : 'gemini';

export const config: AppConfig = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  aiProvider,
  aiApiKey: (process.env.AI_API_KEY || '').trim(),
  aiModel: (process.env.AI_MODEL || (aiProvider === 'openai' ? 'gpt-4o-mini' : 'gemini-2.5-flash')).trim(),
  aiBaseUrl: (process.env.AI_BASE_URL || '').trim(),
  maxPolicyLength: 80000,
  minPolicyLength: 40,
};
