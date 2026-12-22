import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppWindow,
  Database,
  Cpu,
  Share2,
  CreditCard,
  Receipt,
  ShieldAlert,
  ThumbsUp,
  ThumbsDown,
  ShieldCheck,
  HelpCircle,
  MessageSquare,
  ArrowLeft,
  RefreshCw,
  Info,
} from 'lucide-react';
import { AnalysisCard } from '../components/AnalysisCard';
import { LanguageSelector } from '../components/LanguageSelector';
import { RiskBadge } from '../components/RiskBadge';
import { VoicePlayerBar } from '../components/VoicePlayerBar';
import { usePolicyContext } from '../context/PolicyContext';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { SupportedLanguageCode } from '../types/policy';

export const AnalysisPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentResult,
    language,
    setLanguage,
    isAnalyzing,
    runAnalysis,
  } = usePolicyContext();

  const activeLang = currentResult?.language ?? language;
  const speech = useSpeechSynthesis(activeLang);

  const fullSummaryText = useMemo(() => {
    if (!currentResult) return '';
    const a = currentResult.analysis;
    return [
      `Application Overview: ${a.applicationOverview}`,
      `Personal Data Collected: ${a.dataCollected.join('. ')}`,
      `Third-Party Sharing: ${a.thirdPartySharing.join('. ')}`,
      `Subscription and Auto-Renewal: ${a.subscriptionDetails.autoRenewal}. ${a.subscriptionDetails.recurringPayments}. Cancellation: ${a.subscriptionDetails.cancellationPolicy}`,
      `Overall Assessment: ${a.overallAssessment}`,
    ].join(' ');
  }, [currentResult]);

  const handleLanguageChange = async (newLang: SupportedLanguageCode) => {
    setLanguage(newLang);
    if (currentResult) {
      speech.stop();
      await runAnalysis(undefined, newLang);
    }
  };

  if (!currentResult) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
          <Info className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-navy-900">No Policy Analysed Yet</h2>
        <p className="mt-2 text-sm text-slate-600">
          Paste a privacy policy or load the Example Policy on the Dashboard to view the 10-card breakdown.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Go to Dashboard
        </Link>
      </div>
    );
  }

  const { analysis, mode, demoReason } = currentResult;

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-navy-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Dashboard
            </button>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                mode === 'ai'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              {mode === 'ai' ? 'AI-Powered Analysis' : 'Demo Fallback Mode'}
            </span>
          </div>
          <h1 className="mt-1.5 text-2xl font-extrabold text-navy-900">
            Policy Analysis Report
          </h1>
          {mode === 'demo' && demoReason && (
            <p className="mt-1 text-xs text-amber-700">{demoReason}</p>
          )}
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div className="w-48">
            <LanguageSelector
              value={language}
              onChange={handleLanguageChange}
              disabled={isAnalyzing}
              label="Translate / Explain In"
            />
          </div>
          <button
            type="button"
            onClick={() => navigate('/chat')}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            <MessageSquare className="h-4 w-4" />
            Ask AI Assistant
          </button>
        </div>
      </div>

      {isAnalyzing && (
        <div className="flex items-center gap-2 rounded-2xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-800">
          <RefreshCw className="h-4 w-4 animate-spin" />
          Updating explanation in your selected language...
        </div>
      )}

      {/* Voice Player */}
      <VoicePlayerBar
        speech={speech}
        language={activeLang}
        summaryText={fullSummaryText}
      />

      {/* Overall Assessment Banner */}
      <div className="rounded-2xl border border-navy-200 bg-navy-50/70 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-navy-700">
          Overall Assessment
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-navy-900 font-medium">
          {analysis.overallAssessment}
        </p>
      </div>

      {/* 10 Separate Analysis Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* 1. Application Overview */}
        <AnalysisCard
          title="1. Application Overview"
          icon={<AppWindow className="h-4 w-4" />}
          onSpeak={() => speech.speak(analysis.applicationOverview, activeLang, 'card-1')}
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-1'}
          onStopSpeak={speech.stop}
        >
          <p>{analysis.applicationOverview}</p>
        </AnalysisCard>

        {/* 2. Personal Data Collected */}
        <AnalysisCard
          title="2. Personal Data Collected"
          icon={<Database className="h-4 w-4" />}
          onSpeak={() =>
            speech.speak(`Personal Data Collected: ${analysis.dataCollected.join('. ')}`, activeLang, 'card-2')
          }
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-2'}
          onStopSpeak={speech.stop}
        >
          <ul className="list-disc space-y-1.5 pl-4">
            {analysis.dataCollected.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </AnalysisCard>

        {/* 3. Data Usage */}
        <AnalysisCard
          title="3. Data Usage"
          icon={<Cpu className="h-4 w-4" />}
          onSpeak={() =>
            speech.speak(`Data Usage: ${analysis.dataUsage.join('. ')}`, activeLang, 'card-3')
          }
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-3'}
          onStopSpeak={speech.stop}
        >
          <ul className="list-disc space-y-1.5 pl-4">
            {analysis.dataUsage.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </AnalysisCard>

        {/* 4. Third-Party Sharing */}
        <AnalysisCard
          title="4. Third-Party Sharing"
          icon={<Share2 className="h-4 w-4" />}
          accentClass="bg-amber-50 text-amber-700"
          onSpeak={() =>
            speech.speak(`Third-Party Sharing: ${analysis.thirdPartySharing.join('. ')}`, activeLang, 'card-4')
          }
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-4'}
          onStopSpeak={speech.stop}
        >
          <ul className="list-disc space-y-1.5 pl-4">
            {analysis.thirdPartySharing.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </AnalysisCard>

        {/* 5. Subscription and Auto-Payments */}
        <AnalysisCard
          title="5. Subscription and Auto-Payments"
          icon={<CreditCard className="h-4 w-4" />}
          accentClass="bg-indigo-50 text-indigo-700"
          onSpeak={() =>
            speech.speak(
              `Auto Renewal: ${analysis.subscriptionDetails.autoRenewal}. Recurring Payments: ${analysis.subscriptionDetails.recurringPayments}`,
              activeLang,
              'card-5'
            )
          }
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-5'}
          onStopSpeak={speech.stop}
        >
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Automatic Renewal
              </p>
              <p className="mt-0.5">{analysis.subscriptionDetails.autoRenewal}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Recurring Payments
              </p>
              <p className="mt-0.5">{analysis.subscriptionDetails.recurringPayments}</p>
            </div>
          </div>
        </AnalysisCard>

        {/* 6. Hidden Fees and Renewal Conditions */}
        <AnalysisCard
          title="6. Hidden Fees and Renewal Conditions"
          icon={<Receipt className="h-4 w-4" />}
          accentClass="bg-amber-50 text-amber-700"
          onSpeak={() =>
            speech.speak(
              `Cancellation Policy: ${analysis.subscriptionDetails.cancellationPolicy}. Additional Fees: ${analysis.subscriptionDetails.additionalFees}`,
              activeLang,
              'card-6'
            )
          }
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-6'}
          onStopSpeak={speech.stop}
        >
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Cancellation Conditions
              </p>
              <p className="mt-0.5">{analysis.subscriptionDetails.cancellationPolicy}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Additional Fees &amp; Charges
              </p>
              <p className="mt-0.5">{analysis.subscriptionDetails.additionalFees}</p>
            </div>
          </div>
        </AnalysisCard>

        {/* 7. Privacy Risks */}
        <AnalysisCard
          title="7. Privacy Risks"
          icon={<ShieldAlert className="h-4 w-4" />}
          accentClass="bg-red-50 text-red-600"
          onSpeak={() =>
            speech.speak(
              analysis.risks.map((r) => `${r.riskLevel} Risk: ${r.title}. ${r.description}`).join(' '),
              activeLang,
              'card-7'
            )
          }
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-7'}
          onStopSpeak={speech.stop}
        >
          <div className="space-y-3">
            {analysis.risks.map((risk, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-100 bg-slate-50/80 p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-navy-900">{risk.title}</span>
                  <RiskBadge level={risk.riskLevel} />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {risk.description}
                </p>
              </div>
            ))}
          </div>
        </AnalysisCard>

        {/* 8. Advantages */}
        <AnalysisCard
          title="8. Advantages"
          icon={<ThumbsUp className="h-4 w-4" />}
          accentClass="bg-emerald-50 text-emerald-700"
          onSpeak={() =>
            speech.speak(`Advantages: ${analysis.advantages.join('. ')}`, activeLang, 'card-8')
          }
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-8'}
          onStopSpeak={speech.stop}
        >
          <ul className="list-disc space-y-1.5 pl-4">
            {analysis.advantages.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </AnalysisCard>

        {/* 9. Disadvantages */}
        <AnalysisCard
          title="9. Disadvantages"
          icon={<ThumbsDown className="h-4 w-4" />}
          accentClass="bg-red-50 text-red-600"
          onSpeak={() =>
            speech.speak(`Disadvantages: ${analysis.disadvantages.join('. ')}`, activeLang, 'card-9')
          }
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-9'}
          onStopSpeak={speech.stop}
        >
          <ul className="list-disc space-y-1.5 pl-4">
            {analysis.disadvantages.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </AnalysisCard>

        {/* 10. Safety Recommendations */}
        <AnalysisCard
          title="10. Safety Recommendations"
          icon={<ShieldCheck className="h-4 w-4" />}
          accentClass="bg-teal-50 text-teal-700"
          onSpeak={() =>
            speech.speak(
              `Safety Recommendations: ${analysis.recommendations.join('. ')}`,
              activeLang,
              'card-10'
            )
          }
          isSpeakingThis={speech.isSpeaking && speech.activeId === 'card-10'}
          onStopSpeak={speech.stop}
        >
          <ul className="list-disc space-y-1.5 pl-4">
            {analysis.recommendations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </AnalysisCard>
      </div>

      {/* Missing / Unverified Information */}
      {analysis.missingInformation.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="mb-3 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-indigo-600" />
            <h3 className="text-base font-bold text-navy-900">
              Missing or Unverified Information
            </h3>
          </div>
          <p className="mb-2.5 text-xs text-slate-500">
            Silence in a policy does not guarantee safety. The following details were not clearly stated in the provided text:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
            {analysis.missingInformation.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
