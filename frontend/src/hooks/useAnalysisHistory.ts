import { useCallback, useState } from 'react';
import { SavedAnalysisRecord } from '../types/policy';

const STORAGE_KEY = 'privacysaarthi_recent_analyses_v1';
const MAX_RECORDS = 8;

function readStorage(): SavedAnalysisRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function extractPolicyTitle(policyText: string): string {
  const firstLine = policyText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.length > 0);

  if (!firstLine) return 'Untitled Policy Document';
  return firstLine.length > 64 ? `${firstLine.slice(0, 61)}...` : firstLine;
}

export function useAnalysisHistory() {
  const [history, setHistory] = useState<SavedAnalysisRecord[]>(() => readStorage());

  const saveAnalysis = useCallback((record: SavedAnalysisRecord) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.id !== record.id);
      const updated = [record, ...filtered].slice(0, MAX_RECORDS);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return { history, saveAnalysis, clearHistory };
}
