import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  FileText,
  Trash2,
  Clock,
  ShieldAlert,
  Languages,
  Volume2,
  MessageSquare,
  ArrowRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { LanguageSelector } from '../components/LanguageSelector';
import { usePolicyContext } from '../context/PolicyContext';
import { getLanguageOption } from '../utils/languages';
import { SAMPLE_POLICY_TEXT } from '../utils/samplePolicy';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    policyText,
    setPolicyText,
    language,
    setLanguage,
    isAnalyzing,
    analyzeError,
    history,
    clearHistory,
    runAnalysis,
    loadSavedRecord,
  } = usePolicyContext();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await runAnalysis();
    if (ok) {
      navigate('/analysis');
    }
  };

  const handleLoadExample = () => {
    setPolicyText(SAMPLE_POLICY_TEXT);
  };

  return (
    <div className="space-y-8">
      {/* Hero + Input Section */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8 lg:p-10">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
            <Sparkles className="h-3.5 w-3.5 text-teal-600" />
            AI-Powered Privacy &amp; Subscription Explainer
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Understand Before You Accept.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Paste any app&apos;s privacy policy, terms &amp; conditions, or subscription agreement.
            PrivacySaarthi AI translates complex legal clauses into plain, honest explanations
            in your preferred language.
          </p>
        </div>

        <form onSubmit={handleAnalyze} className="mt-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="policy-input"
              className="flex items-center gap-2 text-sm font-semibold text-navy-900"
            >
              <FileText className="h-4 w-4 text-teal-600" />
              Paste Privacy Policy or Terms &amp; Conditions
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLoadExample}
                disabled={isAnalyzing}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-100 disabled:opacity-50"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Example Policy
              </button>
              {policyText && (
                <button
                  type="button"
                  onClick={() => setPolicyText('')}
                  disabled={isAnalyzing}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>
          </div>

          <textarea
            id="policy-input"
            rows={10}
            value={policyText}
            onChange={(e) => setPolicyText(e.target.value)}
            placeholder="Paste the privacy policy, terms of service, or subscription renewal clauses here..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full sm:w-64">
              <LanguageSelector
                value={language}
                onChange={setLanguage}
                disabled={isAnalyzing}
              />
            </div>

            <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
              <span className="text-xs text-slate-400 sm:mr-2">
                {policyText.trim().length.toLocaleString()} characters
              </span>
              <button
                type="submit"
                disabled={isAnalyzing || policyText.trim().length < 40}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500/40 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analysing Policy...
                  </>
                ) : (
                  <>
                    Analyse Policy
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          {analyzeError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{analyzeError}</span>
            </div>
          )}
        </form>
      </section>

      {/* Feature Highlights / Awareness Stats */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-bold text-navy-900">Spot Hidden Auto-Renewals</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Quickly detect free trials that convert into recurring monthly charges and strict cancellation windows.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Languages className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-bold text-navy-900">6 Indian Languages</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Read plain-language explanations in English, Tamil, Hindi, Telugu, Malayalam, and Kannada.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
            <MessageSquare className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-bold text-navy-900">Document-Grounded Chat</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Ask follow-up questions like &ldquo;Can this app access my contacts?&rdquo; without guesswork.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Volume2 className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-bold text-navy-900">Voice Explanations</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Listen to any policy summary or section read aloud using built-in browser speech synthesis.
          </p>
        </div>
      </section>

      {/* Recent Analysis Section */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-teal-600" />
            <h2 className="text-lg font-bold text-navy-900">Recent Analyses</h2>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              className="text-xs font-medium text-slate-500 hover:text-red-600"
            >
              Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
            No policies analysed yet. Click <strong>Example Policy</strong> above and hit{' '}
            <strong>Analyse Policy</strong> to test immediately.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {history.map((item) => {
              const lang = getLanguageOption(item.language);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    loadSavedRecord(item);
                    navigate('/analysis');
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-4 text-left transition hover:border-teal-300 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-navy-100 px-2 py-0.5 text-[11px] font-semibold text-navy-800">
                        {lang.name}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                          item.mode === 'ai'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {item.mode === 'ai' ? 'AI' : 'Demo'}
                      </span>
                    </div>
                    <h3 className="mt-2 line-clamp-2 text-sm font-bold text-navy-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[11px] text-slate-400">
                    {new Date(item.analyzedAt).toLocaleString()}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
