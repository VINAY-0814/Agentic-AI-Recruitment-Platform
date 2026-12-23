import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export interface AuthSuccessPayload {
  portal: 'HR & Team' | 'Candidate';
  action: 'Login' | 'Sign Up';
  identifier: string;
  provider: string;
}

interface AuthCardProps {
  portal: 'HR & Team' | 'Candidate';
  subtitle: string;
  accentHex: string;
  emailPlaceholder: string;
  onForgotPassword: (portal: 'HR & Team' | 'Candidate') => void;
  onAuthenticated: (payload: AuthSuccessPayload) => void;
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 5.04c1.64 0 3.11.56 4.27 1.67l3.2-3.2C17.53 1.71 14.99.6 12 .6 7.45.6 3.52 3.21 1.62 7.01l3.73 2.9C6.24 7.25 8.88 5.04 12 5.04Z"
      />
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.7 2.87c2.16-1.99 3.72-4.93 3.72-8.69Z"
      />
      <path
        fill="#FBBC05"
        d="M5.35 14.09a7.17 7.17 0 0 1-.37-2.09c0-.73.13-1.43.37-2.09l-3.73-2.9A11.4 11.4 0 0 0 .4 12c0 1.84.44 3.58 1.22 5.12l3.73-3.03Z"
      />
      <path
        fill="#34A853"
        d="M12 23.4c3.24 0 5.96-1.07 7.95-2.91l-3.7-2.87c-1.07.72-2.45 1.15-4.25 1.15-3.12 0-5.76-2.21-6.65-5.18l-3.73 3.03C3.52 20.79 7.45 23.4 12 23.4Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M7.85 9.65h2.5v7.95h-2.5V9.65ZM9.1 5.75c.8 0 1.45.65 1.45 1.45S9.9 8.65 9.1 8.65 7.65 8 7.65 7.2 8.3 5.75 9.1 5.75ZM11.9 9.65h2.4v1.1h.03c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.66 3 3.83v4.32h-2.5v-3.83c0-.91-.02-2.09-1.27-2.09-1.28 0-1.47 1-1.47 2.02v3.9H11.9V9.65Z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
      <path
        fill="#0C3246"
        d="M12 .75C5.65.75.5 5.9.5 12.25c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.18-.02-2.14-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55a11.51 11.51 0 0 0 7.85-10.91C23.5 5.9 18.35.75 12 .75Z"
      />
    </svg>
  );
}

export function AuthCard({
  portal,
  subtitle,
  accentHex,
  emailPlaceholder,
  onForgotPassword,
  onAuthenticated,
}: AuthCardProps) {
  const [mode, setMode] = useState<'Login' | 'Sign Up'>('Login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTabChange = (nextMode: 'Login' | 'Sign Up') => {
    setMode(nextMode);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'Sign Up' && !fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError(null);
    onAuthenticated({
      portal,
      action: mode,
      identifier: email.trim(),
      provider: mode === 'Login' ? 'Email & Password' : 'New Account Registration',
    });
  };

  const handleProvider = (provider: string) => {
    setError(null);
    onAuthenticated({
      portal,
      action: mode,
      identifier:
        portal === 'HR & Team'
          ? 'hr-user@nakshatrait.in'
          : 'candidate@example.in',
      provider: `Continue with ${provider}`,
    });
  };

  const isHr = portal === 'HR & Team';
  const showSignUpTab = !isHr;
  const activeMode = isHr ? 'Login' : mode;

  return (
    <section aria-label={`${portal} ${activeMode} Card`} className="w-full max-w-[420px] flex flex-col mx-auto">
      {/* Portal Heading */}
      <div className="mb-3.5 px-1 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-[20px] font-bold tracking-tight text-[#0c3246]">{portal}</h2>
          <p className="text-[13px] text-[#4e6a7c]">{subtitle}</p>
        </div>
        <span
          className="w-3 h-3 rounded-full shrink-0"
          style={{ backgroundColor: accentHex }}
          aria-hidden="true"
        />
      </div>

      {/* Tab Header: HR & Team is Login-only; Candidate has Login & Sign Up */}
      {showSignUpTab ? (
        <div
          role="tablist"
          aria-label={`${portal} authentication mode`}
          className="grid grid-cols-2 items-end relative z-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'Login'}
            onClick={() => handleTabChange('Login')}
            className={`relative py-3.5 text-[16px] font-bold rounded-t-2xl transition-colors ${
              mode === 'Login'
                ? 'bg-white/95 text-[#0c3246] border-t border-l border-r border-[#d1e1ec] -mb-[1px] pb-[15px]'
                : 'bg-[#e7f0f6]/85 text-[#0c3246]/80 hover:text-[#0c3246] border-t border-l border-[#d5e3ed] mt-1.5'
            }`}
          >
            <span>Login</span>
            {mode === 'Login' && (
              <span
                aria-hidden="true"
                className="block w-8 h-[2.5px] rounded-full mx-auto mt-1.5"
                style={{ backgroundColor: accentHex }}
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'Sign Up'}
            onClick={() => handleTabChange('Sign Up')}
            className={`relative py-3.5 text-[16px] font-bold rounded-t-2xl transition-colors ${
              mode === 'Sign Up'
                ? 'bg-white/95 text-[#0c3246] border-t border-l border-r border-[#d1e1ec] -mb-[1px] pb-[15px]'
                : 'bg-[#e7f0f6]/85 text-[#0c3246]/80 hover:text-[#0c3246] border-t border-r border-[#d5e3ed] mt-1.5'
            }`}
          >
            <span>Sign Up</span>
            {mode === 'Sign Up' && (
              <span
                aria-hidden="true"
                className="block w-8 h-[2.5px] rounded-full mx-auto mt-1.5"
                style={{ backgroundColor: accentHex }}
              />
            )}
          </button>
        </div>
      ) : (
        <div className="relative z-10 bg-white/95 border-t border-l border-r border-[#d1e1ec] rounded-t-2xl -mb-[1px] pt-5 pb-3.5 text-center">
          <div className="text-[16px] font-bold text-[#0c3246]">Login</div>
          <span
            aria-hidden="true"
            className="block w-8 h-[2.5px] rounded-full mx-auto mt-1.5"
            style={{ backgroundColor: accentHex }}
          />
        </div>
      )}

      {/* Frosted Glass Card Body */}
      <div
        className={`relative bg-white/95 backdrop-blur-md border border-[#d1e1ec] shadow-[0_18px_42px_-16px_rgba(12,50,70,0.2)] px-6 sm:px-7 pt-5 pb-7 rounded-b-2xl ${
          !showSignUpTab
            ? 'border-t-0'
            : activeMode === 'Login'
              ? 'rounded-tr-none'
              : 'rounded-tl-none'
        }`}
      >
        {error && (
          <div
            role="alert"
            className="mb-4 px-3.5 py-2.5 rounded-xl bg-[#fce8e9] border border-[#de1e26]/30 text-[12.5px] text-[#a6141a]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {activeMode === 'Sign Up' && (
            <input
              id={`${portal}-name`}
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name"
              aria-label="Full Name"
              className="w-full px-4 py-3 text-[15px] bg-[#f8fbfd] border border-[#ccdde8] rounded-xl text-[#0c3246] placeholder:text-[#355365] focus:bg-white focus:border-[#0098d6] transition-colors"
            />
          )}

          <input
            id={`${portal}-email`}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={emailPlaceholder}
            aria-label="Email Address"
            className="w-full px-4 py-3 text-[15px] bg-[#f8fbfd] border border-[#ccdde8] rounded-xl text-[#0c3246] placeholder:text-[#355365] focus:bg-white focus:border-[#0098d6] transition-colors"
          />

          <div className="relative">
            <input
              id={`${portal}-password`}
              type={showPassword ? 'text' : 'password'}
              autoComplete={activeMode === 'Login' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              aria-label="Password"
              className="w-full pl-4 pr-11 py-3 text-[15px] bg-[#f8fbfd] border border-[#ccdde8] rounded-xl text-[#0c3246] placeholder:text-[#355365] focus:bg-white focus:border-[#0098d6] transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="p-1.5 text-[#5b7788] hover:text-[#0c3246] absolute right-2.5 top-1/2 -translate-y-1/2"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {activeMode === 'Login' ? (
            <div className="flex items-center justify-between gap-2 pt-0.5 text-[13.5px]">
              <label className="flex items-center gap-2 text-[#0c3246] font-medium cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0098d6]"
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => onForgotPassword(portal)}
                className="font-medium text-[#0c3246] hover:text-[#0098d6] transition-colors"
              >
                Forgot Password?
              </button>
            </div>
          ) : (
            <p className="text-[12px] text-[#556f80] leading-relaxed pt-0.5">
              Purpose-specific consent applies. Update or withdraw anytime.
            </p>
          )}

          {/* Deep Navy Petrol Login Button matching screenshot */}
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl text-[15.5px] font-semibold text-white bg-gradient-to-b from-[#0f4057] to-[#082434] hover:from-[#134e69] hover:to-[#0c3246] shadow-[0_6px_16px_-6px_rgba(12,50,70,0.55)] transition-all"
          >
            {activeMode === 'Login' ? 'Login' : 'Sign Up'}
          </button>
        </form>

        {/* Social login row — Candidate only (HR & Team uses Email ID only) */}
        {!isHr && (
          <>
            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-[#c7d9e5]" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white/95 px-3 text-[13.5px] font-semibold text-[#0c3246]">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-7">
              <button
                type="button"
                onClick={() => handleProvider('Google')}
                aria-label={`Continue with Google (${portal})`}
                className="p-2 rounded-xl hover:bg-[#edf4f8] transition-colors"
              >
                <GoogleIcon />
              </button>
              <button
                type="button"
                onClick={() => handleProvider('LinkedIn')}
                aria-label={`Continue with LinkedIn (${portal})`}
                className="p-2 rounded-xl hover:bg-[#edf4f8] transition-colors"
              >
                <LinkedInIcon />
              </button>
              <button
                type="button"
                onClick={() => handleProvider('GitHub')}
                aria-label={`Continue with GitHub (${portal})`}
                className="p-2 rounded-xl hover:bg-[#edf4f8] transition-colors"
              >
                <GitHubIcon />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
