import { useEffect, useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock, Mail, PawPrint, Sparkles, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { PetTypePreference } from '../types/auth';

export function AuthModal() {
  const {
    isAuthModalOpen,
    authModalMode,
    closeAuthModal,
    setAuthModalMode,
    login,
    signUp,
  } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState<PetTypePreference>('dog');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setErrorMessage(null);
  }, [authModalMode, isAuthModalOpen]);

  useEffect(() => {
    if (!isAuthModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAuthModal();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  const isSignup = authModalMode === 'signup';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (isSignup) {
      const result = signUp({
        fullName,
        email,
        password,
        petName,
        petType,
      });
      if (!result.ok && result.error) {
        setErrorMessage(result.error);
      }
      return;
    }

    const result = login({ email, password });
    if (!result.ok && result.error) {
      setErrorMessage(result.error);
    }
  };

  const handleDemoFill = () => {
    setAuthModalMode('login');
    setEmail('priya@pawora.in');
    setPassword('pawora123');
    setErrorMessage(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isSignup ? 'Create PAWORA Account' : 'Sign In to PAWORA'}
    >
      {/* Backdrop */}
      <div
        className="animate-fade-in fixed inset-0 bg-[#122215]/60 backdrop-blur-[3px]"
        onClick={closeAuthModal}
      />

      {/* Modal Card */}
      <div className="animate-modal-in relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-[#1B3320]/12 bg-white shadow-2xl">
        {/* Top Accent Banner */}
        <div className="flex items-center justify-between bg-[#1B3320] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E5A93C] text-[#122215]">
              <PawPrint className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-white">
                {isSignup ? 'Join the PAWORA Pack' : 'Welcome Back'}
              </h2>
              <p className="text-[11px] text-[#E4ECE0]">
                {isSignup
                  ? 'Save your pet profile & track every play box'
                  : 'Sign in to manage orders & subscriptions'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeAuthModal}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
            aria-label="Close authentication modal"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 border-b border-[#1B3320]/10 bg-[#F8F9F6] p-1.5">
          <button
            type="button"
            onClick={() => setAuthModalMode('login')}
            className={`cursor-pointer rounded-xl py-2 text-xs font-bold transition ${
              !isSignup
                ? 'bg-white text-[#1B3320] shadow-xs'
                : 'text-[#556258] hover:text-[#1B3320]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setAuthModalMode('signup')}
            className={`cursor-pointer rounded-xl py-2 text-xs font-bold transition ${
              isSignup
                ? 'bg-white text-[#1B3320] shadow-xs'
                : 'text-[#556258] hover:text-[#1B3320]'
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 p-6">
          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-[#E07A5F]/40 bg-[#E07A5F]/10 px-3.5 py-2.5 text-xs font-semibold text-[#9e3d24]"
            >
              {errorMessage}
            </div>
          )}

          {isSignup && (
            <div>
              <label
                htmlFor="auth-fullname"
                className="mb-1 block text-xs font-bold text-[#1B3320]"
              >
                Full Name
              </label>
              <div className="relative">
                <User
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#556258]"
                  aria-hidden="true"
                />
                <input
                  id="auth-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aanya Kapoor"
                  className="w-full rounded-xl border border-[#1B3320]/15 bg-[#F8F9F6] py-2.5 pl-9 pr-3.5 text-sm text-[#1C241D] focus:border-[#1B3320] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1 block text-xs font-bold text-[#1B3320]"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#556258]"
                aria-hidden="true"
              />
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#1B3320]/15 bg-[#F8F9F6] py-2.5 pl-9 pr-3.5 text-sm text-[#1C241D] focus:border-[#1B3320] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-1 block text-xs font-bold text-[#1B3320]"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#556258]"
                aria-hidden="true"
              />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full rounded-xl border border-[#1B3320]/15 bg-[#F8F9F6] py-2.5 pl-9 pr-10 text-sm text-[#1C241D] focus:border-[#1B3320] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[#556258] hover:text-[#1B3320]"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {isSignup && (
            <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#1B3320]/10 bg-[#F4F7F2] p-3">
              <div>
                <label
                  htmlFor="auth-petname"
                  className="mb-1 block text-[11px] font-bold text-[#1B3320]"
                >
                  Pet&apos;s Name
                </label>
                <input
                  id="auth-petname"
                  type="text"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  placeholder="Leo"
                  className="w-full rounded-lg border border-[#1B3320]/15 bg-white px-2.5 py-1.5 text-xs focus:border-[#1B3320] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-pettype"
                  className="mb-1 block text-[11px] font-bold text-[#1B3320]"
                >
                  Pet Type
                </label>
                <select
                  id="auth-pettype"
                  value={petType}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === 'dog' || v === 'cat' || v === 'both') {
                      setPetType(v);
                    }
                  }}
                  className="w-full rounded-lg border border-[#1B3320]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1B3320] focus:border-[#1B3320] focus:outline-none"
                >
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="both">Dog &amp; Cat</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B3320] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#25462C] active:scale-[0.98]"
          >
            <span>{isSignup ? 'Create Free Account' : 'Sign In Securely'}</span>
          </button>

          {!isSignup && (
            <button
              type="button"
              onClick={handleDemoFill}
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#1B3320]/15 bg-[#F4F7F2] px-4 py-2 text-xs font-bold text-[#4A6B36] transition hover:border-[#4A6B36] hover:text-[#1B3320]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E5A93C]" aria-hidden="true" />
              <span>Fill Demo Member (priya@pawora.in)</span>
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
