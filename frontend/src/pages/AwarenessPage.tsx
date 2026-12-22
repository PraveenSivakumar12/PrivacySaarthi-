import React from 'react';
import {
  ShieldCheck,
  RefreshCw,
  CreditCard,
  Lock,
  AlertTriangle,
  Smartphone,
} from 'lucide-react';

export const AwarenessPage: React.FC = () => {
  const topics = [
    {
      title: 'Why Privacy Policies Matter',
      icon: <ShieldCheck className="h-5 w-5" />,
      accent: 'bg-teal-50 text-teal-700',
      points: [
        'Privacy policies are legally binding disclosures explaining what personal data an app collects—such as your phone number, location, contacts, or device IDs.',
        'Many free apps monetize by sharing your behavioral profile with third-party advertising networks.',
        'Reading or summarizing the policy before tapping "I Agree" helps you avoid giving unnecessary access.',
      ],
    },
    {
      title: 'Why Auto-Renewal Matters',
      icon: <RefreshCw className="h-5 w-5" />,
      accent: 'bg-amber-50 text-amber-700',
      points: [
        'Many apps offer a "7-day free trial" that automatically converts into a paid monthly or annual subscription.',
        'If you miss the cancellation deadline (often 24 hours before renewal), the next billing cycle is charged automatically.',
        'Always check whether partial refunds are denied once a renewal charge goes through.',
      ],
    },
    {
      title: 'How to Identify Recurring Payments',
      icon: <CreditCard className="h-5 w-5" />,
      accent: 'bg-indigo-50 text-indigo-700',
      points: [
        'Look for words like "automatically renews", "recurring billing", "billing cycle", or "until cancelled" in the terms.',
        'Check your UPI AutoPay mandates, Google Play Subscriptions, or Apple ID Subscriptions regularly.',
        'Be cautious when an app asks for card or UPI mandate approval just to start a free trial.',
      ],
    },
    {
      title: 'How to Protect Personal Information',
      icon: <Lock className="h-5 w-5" />,
      accent: 'bg-emerald-50 text-emerald-700',
      points: [
        'Grant only essential device permissions—for example, set Location to "While using the app" instead of "Always".',
        'Deny Contacts, Microphone, or Storage permissions if the app does not genuinely need them.',
        'Opt out of personalized ads and delete unused accounts to reduce long-term data exposure.',
      ],
    },
    {
      title: 'How to Avoid Suspicious Subscriptions',
      icon: <AlertTriangle className="h-5 w-5" />,
      accent: 'bg-red-50 text-red-600',
      points: [
        'Avoid apps with vague cancellation instructions or no clear customer support contact.',
        'Never ignore missing information—if a policy does not explain how to cancel, treat it as a warning sign.',
        'Set a calendar reminder 48 hours before any trial ends so you can decide without pressure.',
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Digital Safety &amp; Privacy Awareness
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          Understanding privacy clauses and subscription traps protects both your personal data and your money.
          Use this guide alongside PrivacySaarthi AI before accepting any app agreement.
        </p>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        {topics.map((topic) => (
          <section
            key={topic.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${topic.accent}`}>
                {topic.icon}
              </div>
              <h2 className="text-base font-bold text-navy-900">{topic.title}</h2>
            </div>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              {topic.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Future Phase Roadmap */}
      <section className="rounded-3xl border border-navy-200 bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-white shadow-card sm:p-8">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
            <Smartphone className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-teal-500/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-teal-300">
              Future Phase Roadmap
            </span>
            <h2 className="mt-1.5 text-xl font-bold">
              Planned Android Privacy Companion App
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              This current web application analyses policies that you paste directly. In future versions,
              PrivacySaarthi AI is envisioned as an installed Android privacy awareness companion that explores:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-200">
              <li>Detecting newly installed applications and reading available application metadata.</li>
              <li>Analysing app-store descriptions and privacy disclosures automatically.</li>
              <li>Reviewing Android application permissions using supported Android APIs and alerting users about risky permissions.</li>
              <li>Notifying users about subscription and auto-renewal conditions when reliable disclosure data is available.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
