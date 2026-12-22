import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  MessageSquare,
  ArrowLeft,
  Volume2,
  Square,
  Loader2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { LanguageSelector } from '../components/LanguageSelector';
import { usePolicyContext } from '../context/PolicyContext';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { chatPolicyRequest } from '../services/api';

const SUGGESTED_QUESTIONS = [
  'Does this application collect my location?',
  'Can this app access my contacts?',
  'Will money automatically be deducted?',
  'How can I cancel the subscription?',
  'Does this application share my data?',
  'Is it safe to accept these terms?',
];

export const ChatPage: React.FC = () => {
  const {
    policyText,
    currentResult,
    language,
    setLanguage,
    chatMessages,
    setChatMessages,
  } = usePolicyContext();

  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const speech = useSpeechSynthesis(language);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || !policyText.trim() || isSending) return;

    setChatError(null);
    const updatedHistory = [...chatMessages, { role: 'user' as const, content: trimmed }];
    setChatMessages(updatedHistory);
    setInput('');
    setIsSending(true);

    try {
      const response = await chatPolicyRequest({
        question: trimmed,
        policyText,
        analysis: currentResult?.analysis,
        language,
        history: chatMessages,
      });

      setChatMessages([
        ...updatedHistory,
        { role: 'assistant', content: response.answer },
      ]);
    } catch (err) {
      setChatError(
        err instanceof Error ? err.message : 'Could not get an answer. Please try again.'
      );
    } finally {
      setIsSending(false);
    }
  };

  if (!policyText.trim()) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
          <MessageSquare className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-navy-900">AI Chat Assistant</h2>
        <p className="mt-2 text-sm text-slate-600">
          Please paste and analyse a privacy policy first so the assistant can answer questions grounded in that document.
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

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/analysis"
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-navy-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Analysis Report
          </Link>
          <h1 className="mt-1 text-xl font-extrabold text-navy-900">
            PrivacySaarthi AI Assistant
          </h1>
          <p className="text-xs text-slate-500">
            Answers are strictly grounded in the policy you submitted. Missing details are clearly flagged.
          </p>
        </div>
        <div className="w-full sm:w-52">
          <LanguageSelector
            value={language}
            onChange={setLanguage}
            label="Reply Language"
          />
        </div>
      </div>

      {/* Suggested Questions */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
        <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-teal-600" />
          Common Questions
        </p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendQuestion(q)}
              disabled={isSending}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-navy-900 transition hover:border-teal-300 hover:bg-teal-50 disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Conversation */}
      <div className="flex min-h-[360px] flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="space-y-4 overflow-y-auto pr-1 max-h-[460px]">
          {chatMessages.length === 0 && (
            <div className="py-12 text-center text-sm text-slate-500">
              Ask any question about data collection, permissions, third-party sharing, or cancellation terms.
            </div>
          )}

          {chatMessages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            const speechId = `chat-${idx}`;
            const isSpeakingThis = speech.isSpeaking && speech.activeId === speechId;

            return (
              <div
                key={idx}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-navy-900 text-white'
                      : 'border border-slate-200 bg-slate-50 text-navy-900'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  {!isUser && speech.isSupported && (
                    <div className="mt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          isSpeakingThis
                            ? speech.stop()
                            : speech.speak(msg.content, language, speechId)
                        }
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-teal-700 hover:bg-teal-50"
                      >
                        {isSpeakingThis ? (
                          <>
                            <Square className="h-3 w-3 fill-current" /> Stop
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" /> Listen
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                <Loader2 className="h-4 w-4 animate-spin text-teal-600" />
                Checking the document...
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4">
          {chatError && (
            <div className="mb-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{chatError}</span>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about this privacy policy..."
              disabled={isSending}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
            <button
              type="submit"
              disabled={isSending || input.trim().length < 2}
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
