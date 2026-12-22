import React from 'react';
import { Volume2, Pause, Play, Square, AlertCircle } from 'lucide-react';
import { SupportedLanguageCode } from '../types/policy';
import { SpeechSynthesisState } from '../hooks/useSpeechSynthesis';
import { getLanguageOption } from '../utils/languages';

interface VoicePlayerBarProps {
  speech: SpeechSynthesisState;
  language: SupportedLanguageCode;
  summaryText: string;
}

export const VoicePlayerBar: React.FC<VoicePlayerBarProps> = ({
  speech,
  language,
  summaryText,
}) => {
  const langOption = getLanguageOption(language);
  const isPlayingGlobal = speech.isSpeaking && speech.activeId === 'full-summary';

  if (!speech.isSupported) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
        <AlertCircle className="h-4 w-4 text-slate-400 shrink-0" />
        <span>Voice playback is not supported in this browser.</span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-teal-200/80 bg-gradient-to-r from-navy-900 to-navy-800 p-4 text-white shadow-card">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
            <Volume2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">Voice Explanation ({langOption.name})</p>
            <p className="text-xs text-slate-300">
              {speech.isSpeaking
                ? speech.isPaused
                  ? 'Playback paused'
                  : 'Reading explanation aloud...'
                : 'Listen to a plain-language audio summary of this policy'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!speech.isSpeaking ? (
            <button
              type="button"
              onClick={() => speech.speak(summaryText, language, 'full-summary')}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2 text-xs font-semibold text-navy-950 transition hover:bg-teal-400"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Listen to Summary
            </button>
          ) : (
            <>
              {speech.isPaused ? (
                <button
                  type="button"
                  onClick={speech.resume}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500 px-3.5 py-2 text-xs font-semibold text-navy-950 transition hover:bg-teal-400"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Resume
                </button>
              ) : (
                <button
                  type="button"
                  onClick={speech.pause}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/25"
                >
                  <Pause className="h-3.5 w-3.5" />
                  Pause
                </button>
              )}
              <button
                type="button"
                onClick={speech.stop}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-500/20 px-3.5 py-2 text-xs font-semibold text-red-200 transition hover:bg-red-500/30"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                Stop
              </button>
            </>
          )}
        </div>
      </div>

      {(speech.voiceNotice || (!speech.hasMatchingVoice && !isPlayingGlobal)) && (
        <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-teal-200/90">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {speech.voiceNotice ||
            `Note: ${langOption.name} speech output depends on your device having a ${langOption.name} system voice installed.`}
        </p>
      )}
    </div>
  );
};
