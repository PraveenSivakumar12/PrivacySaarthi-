import { RiskLevel } from '../types/policy';

export interface RiskBadgeStyle {
  label: string;
  badgeClass: string;
  dotClass: string;
}

export function getRiskStyle(level: RiskLevel): RiskBadgeStyle {
  switch (level) {
    case 'High':
      return {
        label: 'High Risk',
        badgeClass: 'bg-red-50 text-red-700 border-red-200',
        dotClass: 'bg-red-500',
      };
    case 'Medium':
      return {
        label: 'Medium Risk',
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
        dotClass: 'bg-amber-500',
      };
    case 'Low':
      return {
        label: 'Low Risk',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        dotClass: 'bg-emerald-500',
      };
    case 'Not Mentioned':
      return {
        label: 'Not Mentioned',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
        dotClass: 'bg-slate-400',
      };
    case 'Unclear':
    default:
      return {
        label: 'Unclear',
        badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        dotClass: 'bg-indigo-400',
      };
  }
}
