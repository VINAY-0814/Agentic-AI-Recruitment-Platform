import React, { useState } from 'react';
import { CheckCircle2, LogOut, X } from 'lucide-react';
import { AuthCard, type AuthSuccessPayload } from './components/AuthCard';

const NISI_LOGO_URL = '/assets/aistudio/Screenshot_2026-12-23_094432_1942a537.png';

export default function App() {
  const [activePortal, setActivePortal] = useState<'HR & Team' | 'Candidate'>('HR & Team');
  const [signedIn, setSignedIn] = useState<AuthSuccessPayload | null>(null);
  const [forgotPortal, setForgotPortal] = useState<'HR & Team' | 'Candidate' | null>(null);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const openForgot = (portal: 'HR & Team' | 'Candidate') => {
    setForgotPortal(portal);
    setResetEmail('');
    setResetSent(false);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim() || !resetEmail.includes('@')) return;
    setResetSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f1f6f9] text-[#0c3246]">
      {/* Narrow mobile-only compact brand strip (<768px) */}
      <header className="md:hidden bg-[#0c3246] px-5 pt-4 pb-3 flex items-center justify-between gap-3">
        <img
          src={NISI_LOGO_URL}
          alt="NISI — Nakshatra IT Solutions India Pvt. Ltd."
          referrerPolicy="no-referrer"
          className="h-10 w-auto object-contain block"
        />
        <div className="grid grid-cols-4 h-[3px] w-16 shrink-0" aria-hidden="true">
          <div className="bg-[#de1e26]" />
          <div className="bg-[#0098d6]" />
          <div className="bg-[#6cac44]" />
          <div className="bg-[#fcbe12]" />
        </div>
      </header>

      {/* Left Side Seamless Brand Panel (#0c3246 matches uploaded NISI PNG background) */}
      <aside className="hidden md:flex md:w-[40%] lg:w-[44%] xl:w-[46%] bg-[#0c3246] text-white flex-col justify-between relative overflow-hidden md:p-8 lg:p-12 xl:p-16 shrink-0">
        {/* Subtle geometric rings echoing the 4 NISI circle marks */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-[380px] lg:w-[440px] h-[380px] lg:h-[440px] opacity-[0.1]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="130" cy="250" r="92" stroke="#de1e26" strokeWidth="18" />
          <circle cx="215" cy="195" r="92" stroke="#0098d6" strokeWidth="18" />
          <circle cx="285" cy="255" r="92" stroke="#6cac44" strokeWidth="18" />
          <circle cx="205" cy="310" r="92" stroke="#fcbe12" strokeWidth="18" />
        </svg>

        {/* Centered Lockup: Logo + Brand Strip + Concise Portal Intro */}
        <div className="relative z-10 flex-1 flex flex-col justify-center items-start max-w-md mx-auto w-full space-y-5">
          <img
            src={NISI_LOGO_URL}
            alt="NISI — Nakshatra IT Solutions India Pvt. Ltd."
            referrerPolicy="no-referrer"
            className="w-[210px] lg:w-[270px] xl:w-[300px] h-auto object-contain block"
          />
          <div className="grid grid-cols-4 h-[3px] w-[210px] lg:w-[270px] xl:w-[300px]" aria-hidden="true">
            <div className="bg-[#de1e26]" />
            <div className="bg-[#0098d6]" />
            <div className="bg-[#6cac44]" />
            <div className="bg-[#fcbe12]" />
          </div>
          <div className="space-y-2.5 pt-2">
            <h1 className="text-[22px] lg:text-[29px] xl:text-[32px] font-bold tracking-tight leading-snug text-white">
              Recruitment Automation & Talent Intelligence
            </h1>
            <p className="text-[13.5px] lg:text-[15px] leading-relaxed text-white/75">
              {activePortal === 'HR & Team'
                ? 'Secure work email sign-in for recruiters, hiring managers, and admins.'
                : 'Sign in or create an account to track applications and interview updates.'}
            </p>
          </div>
        </div>

        {/* Quiet Footer inside Side Panel */}
        <div className="relative z-10 text-[12px] text-white/55">
          © 2026 Nakshatra IT Solutions India Pvt. Ltd.
        </div>
      </aside>

      {/* Subtle Vertical 4-Color Divider */}
      <div className="hidden md:grid grid-rows-4 w-[4px] shrink-0" aria-hidden="true">
        <div className="bg-[#de1e26]" />
        <div className="bg-[#0098d6]" />
        <div className="bg-[#6cac44]" />
        <div className="bg-[#fcbe12]" />
      </div>

      {/* Right Authentication Area */}
      <div className="flex-1 flex flex-col relative min-h-[calc(100vh-68px)] md:min-h-screen overflow-hidden">
        {/* Subtle cool ambient wash matching frosted card aesthetic */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(0, 152, 214, 0.08), transparent 40%), radial-gradient(circle at 85% 82%, rgba(108, 172, 68, 0.08), transparent 40%)',
          }}
        />

        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 sm:px-10 py-10">
          {signedIn ? (
            <div className="w-full max-w-[440px] rounded-2xl border border-[#cfe0eb] bg-white shadow-[0_14px_38px_-14px_rgba(12,50,70,0.16)] overflow-hidden">
              <div className="grid grid-cols-4 h-[3px]" aria-hidden="true">
                <div className="bg-[#de1e26]" />
                <div className="bg-[#0098d6]" />
                <div className="bg-[#6cac44]" />
                <div className="bg-[#fcbe12]" />
              </div>
              <div className="p-8 space-y-5">
                <CheckCircle2 className="w-10 h-10 text-[#6cac44]" />
                <div>
                  <div className="text-[12.5px] font-semibold text-[#3e6f1f]">
                    Frontend preview — validated
                  </div>
                  <h2 className="text-[24px] font-bold text-[#0c3246] mt-1">
                    {signedIn.action === 'Login' ? 'Signed in successfully' : 'Account created'}
                  </h2>
                  <p className="text-[13.5px] text-[#556f80] mt-1">
                    No backend is connected. Return anytime to inspect either login card.
                  </p>
                </div>
                <div className="border border-[#e1ebf2] rounded-xl divide-y divide-[#edf3f7] text-[13px]">
                  <div className="px-4 py-2.5 flex justify-between gap-3">
                    <span className="text-[#647a89]">Portal</span>
                    <span className="font-semibold text-[#0c3246]">{signedIn.portal}</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between gap-3">
                    <span className="text-[#647a89]">Account</span>
                    <span className="font-medium text-[#0c3246] truncate">
                      {signedIn.identifier}
                    </span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between gap-3">
                    <span className="text-[#647a89]">Method</span>
                    <span className="text-[#3f5868] text-right">{signedIn.provider}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSignedIn(null)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-[14.5px] font-semibold bg-[#0c3246] text-white hover:bg-[#13445e] transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Back to Login</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-[420px] space-y-6">
              {/* Portal Switcher — One Centered Card at a Time */}
              <div
                role="tablist"
                aria-label="Choose portal"
                className="grid grid-cols-2 p-1 bg-[#e1ecf3] border border-[#cde0ec] rounded-xl"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePortal === 'HR & Team'}
                  onClick={() => setActivePortal('HR & Team')}
                  className={`py-2.5 text-[14px] font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    activePortal === 'HR & Team'
                      ? 'bg-[#0c3246] text-white shadow-sm'
                      : 'text-[#355365] hover:text-[#0c3246]'
                  }`}
                >
                  HR & Team
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePortal === 'Candidate'}
                  onClick={() => setActivePortal('Candidate')}
                  className={`py-2.5 text-[14px] font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    activePortal === 'Candidate'
                      ? 'bg-[#0c3246] text-white shadow-sm'
                      : 'text-[#355365] hover:text-[#0c3246]'
                  }`}
                >
                  Candidate
                </button>
              </div>

              {activePortal === 'HR & Team' ? (
                <AuthCard
                  key="hr"
                  portal="HR & Team"
                  subtitle="Sign in with your work email ID"
                  accentHex="#0098d6"
                  emailPlaceholder="Work Email Address"
                  onForgotPassword={openForgot}
                  onAuthenticated={setSignedIn}
                />
              ) : (
                <AuthCard
                  key="candidate"
                  portal="Candidate"
                  subtitle="Applicants tracking roles & interviews"
                  accentHex="#6cac44"
                  emailPlaceholder="Email Address"
                  onForgotPassword={openForgot}
                  onAuthenticated={setSignedIn}
                />
              )}
            </div>
          )}
        </main>

        {/* Quiet Footer on Right Side */}
        <footer className="relative z-10 px-6 py-4 text-[12px] text-[#647a89] flex items-center justify-between border-t border-[#dde7ee]">
          <span className="md:hidden">© 2026 NISI</span>
          <span className="hidden md:inline">Hyderabad · Bengaluru · Pune</span>
          <span>Privacy Notice · Help & Support</span>
        </footer>
      </div>

      {/* Forgot Password Modal */}
      {forgotPortal && (
        <div className="fixed inset-0 z-50 bg-[#082434]/55 flex items-center justify-center p-4">
          <div className="w-full max-w-[400px] bg-white rounded-2xl border border-[#cfe0eb] shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#e5eef4] flex items-center justify-between">
              <h2 className="text-[16.5px] font-bold text-[#0c3246]">
                Reset Password ({forgotPortal})
              </h2>
              <button
                type="button"
                onClick={() => setForgotPortal(null)}
                className="p-1 text-[#647a89] hover:text-[#0c3246]"
                aria-label="Close reset dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              {resetSent ? (
                <div className="space-y-4">
                  <CheckCircle2 className="w-8 h-8 text-[#6cac44]" />
                  <p className="text-[13.5px] text-[#3f5868] leading-relaxed">
                    If an account exists for <strong className="text-[#0c3246]">{resetEmail}</strong>, a recovery link will be sent shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setForgotPortal(null)}
                    className="w-full py-2.5 rounded-xl text-[14px] font-semibold bg-[#0c3246] text-white hover:bg-[#13445e]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleResetSubmit} className="space-y-4">
                  <p className="text-[13px] text-[#556f80]">
                    Enter your registered email address and we will send a password reset link.
                  </p>
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full px-4 py-2.5 text-[14px] border border-[#cddde7] rounded-xl text-[#0c3246] focus:border-[#0098d6]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl text-[14px] font-semibold bg-[#de1e26] text-white hover:bg-[#be171e]"
                  >
                    Send Reset Link
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
