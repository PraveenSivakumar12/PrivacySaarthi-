import React, { createContext, useContext, useState } from 'react';
import {
  AnalyzeResponse,
  ChatMessage,
  SavedAnalysisRecord,
  SupportedLanguageCode,
} from '../types/policy';
import { extractPolicyTitle, useAnalysisHistory } from '../hooks/useAnalysisHistory';
import { analyzePolicyRequest } from '../services/api';

interface PolicyContextValue {
  policyText: string;
  setPolicyText: (text: string) => void;
  language: SupportedLanguageCode;
  setLanguage: (lang: SupportedLanguageCode) => void;
  currentResult: AnalyzeResponse | null;
  isAnalyzing: boolean;
  analyzeError: string | null;
  chatMessages: ChatMessage[];
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  history: SavedAnalysisRecord[];
  clearHistory: () => void;
  runAnalysis: (textOverride?: string, langOverride?: SupportedLanguageCode) => Promise<boolean>;
  loadSavedRecord: (record: SavedAnalysisRecord) => void;
}

const PolicyContext = createContext<PolicyContextValue | undefined>(undefined);

export const PolicyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [policyText, setPolicyText] = useState('');
  const [language, setLanguage] = useState<SupportedLanguageCode>('en');
  const [currentResult, setCurrentResult] = useState<AnalyzeResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  const { history, saveAnalysis, clearHistory } = useAnalysisHistory();

  const runAnalysis = async (
    textOverride?: string,
    langOverride?: SupportedLanguageCode
  ): Promise<boolean> => {
    const targetText = (textOverride ?? policyText).trim();
    const targetLang = langOverride ?? language;

    if (targetText.length < 40) {
      setAnalyzeError('Please paste at least 40 characters of a privacy policy or terms document.');
      return false;
    }

    setIsAnalyzing(true);
    setAnalyzeError(null);

    try {
      const result = await analyzePolicyRequest(targetText, targetLang);
      setPolicyText(targetText);
      setLanguage(targetLang);
      setCurrentResult(result);
      setChatMessages([]);

      saveAnalysis({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: extractPolicyTitle(targetText),
        policyText: targetText,
        language: targetLang,
        mode: result.mode,
        provider: result.provider,
        demoReason: result.demoReason,
        analyzedAt: result.analyzedAt,
        analysis: result.analysis,
      });

      return true;
    } catch (err) {
      setAnalyzeError(
        err instanceof Error ? err.message : 'Unable to analyze the policy. Please check backend connection.'
      );
      return false;
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadSavedRecord = (record: SavedAnalysisRecord) => {
    setPolicyText(record.policyText);
    setLanguage(record.language);
    setCurrentResult({
      analysis: record.analysis,
      language: record.language,
      mode: record.mode,
      provider: record.provider,
      demoReason: record.demoReason,
      analyzedAt: record.analyzedAt,
    });
    setChatMessages([]);
    setAnalyzeError(null);
  };

  return (
    <PolicyContext.Provider
      value={{
        policyText,
        setPolicyText,
        language,
        setLanguage,
        currentResult,
        isAnalyzing,
        analyzeError,
        chatMessages,
        setChatMessages,
        history,
        clearHistory,
        runAnalysis,
        loadSavedRecord,
      }}
    >
      {children}
    </PolicyContext.Provider>
  );
};

export function usePolicyContext(): PolicyContextValue {
  const ctx = useContext(PolicyContext);
  if (!ctx) {
    throw new Error('usePolicyContext must be used inside PolicyProvider');
  }
  return ctx;
}
