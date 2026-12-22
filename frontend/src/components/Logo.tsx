import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface LogoProps {
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ compact = false }) => {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-teal-600 text-white shadow-sm">
        <ShieldCheck className="h-5 w-5" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="text-base font-bold tracking-tight text-navy-900">
              PrivacySaarthi
            </span>
            <span className="rounded-md bg-teal-50 px-1.5 py-0.5 text-[11px] font-semibold text-teal-700 border border-teal-200">
              AI
            </span>
          </div>
          <p className="text-[11px] font-medium text-slate-500">
            Understand Before You Accept
          </p>
        </div>
      )}
    </div>
  );
};
