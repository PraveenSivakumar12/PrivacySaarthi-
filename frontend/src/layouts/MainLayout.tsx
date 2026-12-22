import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  FileSearch,
  Home,
  MessageSquare,
  BookOpen,
  Menu,
  X,
  Shield,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { checkBackendHealth } from '../services/api';

export const MainLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [backendStatus, setBackendStatus] = useState<'checking' | 'ai' | 'demo' | 'offline'>('checking');

  useEffect(() => {
    let mounted = true;
    checkBackendHealth()
      .then((res) => {
        if (!mounted) return;
        setBackendStatus(res.aiConfigured ? 'ai' : 'demo');
      })
      .catch(() => {
        if (!mounted) return;
        setBackendStatus('offline');
      });
    return () => {
      mounted = false;
    };
  }, []);

  const navItems = [
    { to: '/', label: 'Dashboard', icon: Home },
    { to: '/analysis', label: 'Analysis', icon: FileSearch },
    { to: '/chat', label: 'AI Assistant', icon: MessageSquare },
    { to: '/awareness', label: 'Awareness', icon: BookOpen },
  ];

  const statusBadge = {
    checking: { text: 'Connecting...', cls: 'bg-slate-100 text-slate-600' },
    ai: { text: 'AI Engine Ready', cls: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
    demo: { text: 'Demo Fallback Mode', cls: 'bg-amber-50 text-amber-800 border border-amber-200' },
    offline: { text: 'Backend Offline', cls: 'bg-red-50 text-red-700 border border-red-200' },
  }[backendStatus];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-navy-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="focus:outline-none">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadge.cls}`}>
              {statusBadge.text}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-900 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-navy-900 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </NavLink>
              ))}
              <div className="mt-2 pt-2 border-t border-slate-100">
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusBadge.cls}`}>
                  {statusBadge.text}
                </span>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-teal-600" />
            <span>
              <strong className="text-navy-900">PrivacySaarthi AI</strong> — Digital Safety &amp; Privacy Policy Explainer
            </span>
          </div>
          <p>Informational aid only; does not replace formal legal advice.</p>
        </div>
      </footer>
    </div>
  );
};
