import React from 'react';
import { Volume2, Square } from 'lucide-react';

interface AnalysisCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  onSpeak?: () => void;
  isSpeakingThis?: boolean;
  onStopSpeak?: () => void;
  accentClass?: string;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({
  title,
  icon,
  children,
  onSpeak,
  isSpeakingThis = false,
  onStopSpeak,
  accentClass = 'bg-teal-50 text-teal-700',
}) => {
  return (
    <section className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card transition hover:shadow-card-hover">
      <div className="mb-3.5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accentClass}`}>
            {icon}
          </div>
          <h3 className="text-base font-bold text-navy-900">{title}</h3>
        </div>

        {onSpeak && (
          <button
            type="button"
            onClick={isSpeakingThis ? onStopSpeak : onSpeak}
            title={isSpeakingThis ? 'Stop reading' : 'Listen to this section'}
            aria-label={isSpeakingThis ? 'Stop reading' : `Listen to ${title}`}
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition ${
              isSpeakingThis
                ? 'border-red-200 bg-red-50 text-red-600 hover:bg-red-100'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700'
            }`}
          >
            {isSpeakingThis ? (
              <Square className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      <div className="text-sm leading-relaxed text-slate-700">{children}</div>
    </section>
  );
};
