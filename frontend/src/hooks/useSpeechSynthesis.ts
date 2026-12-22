import { useCallback, useEffect, useState } from 'react';
import { SupportedLanguageCode } from '../types/policy';
import { getLanguageOption } from '../utils/languages';

export interface SpeechSynthesisState {
  isSupported: boolean;
  isSpeaking: boolean;
  isPaused: boolean;
  activeId: string | null;
  hasMatchingVoice: boolean;
  voiceNotice: string | null;
  speak: (text: string, language: SupportedLanguageCode, id?: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

export function useSpeechSynthesis(language: SupportedLanguageCode): SpeechSynthesisState {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

  const findVoice = useCallback(
    (langCode: SupportedLanguageCode): SpeechSynthesisVoice | undefined => {
      const option = getLanguageOption(langCode);
      const exact = voices.find(
        (v) => v.lang.toLowerCase() === option.speechLocale.toLowerCase()
      );
      if (exact) return exact;

      const prefix = voices.find((v) =>
        v.lang.toLowerCase().startsWith(langCode.toLowerCase())
      );
      return prefix;
    },
    [voices]
  );

  const hasMatchingVoice = Boolean(findVoice(language));

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    setActiveId(null);
  }, [isSupported]);

  const pause = useCallback(() => {
    if (!isSupported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, [isSupported]);

  const resume = useCallback(() => {
    if (!isSupported) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  }, [isSupported]);

  const speak = useCallback(
    (text: string, langCode: SupportedLanguageCode, id = 'global') => {
      if (!isSupported || !text.trim()) return;

      window.speechSynthesis.cancel();
      const option = getLanguageOption(langCode);
      const matchedVoice = findVoice(langCode);

      if (!matchedVoice && voices.length > 0) {
        setVoiceNotice(
          `Your browser/OS does not have a dedicated ${option.name} voice installed. Using default system voice.`
        );
      } else {
        setVoiceNotice(null);
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = option.speechLocale;
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
      utterance.rate = 0.98;

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
        setActiveId(id);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setActiveId(null);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setActiveId(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [findVoice, isSupported, voices.length]
  );

  return {
    isSupported,
    isSpeaking,
    isPaused,
    activeId,
    hasMatchingVoice,
    voiceNotice,
    speak,
    pause,
    resume,
    stop,
  };
}
