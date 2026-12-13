import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { HeroEffects } from '../components/HeroEffects';

const AuthLayout = ({ mode, children }) => (
  <section className="relative min-h-[calc(100vh-140px)] bg-[#090408] overflow-hidden flex items-center py-12 sm:py-16">
    <img
      src="/images/studio-banner.jpg"
      alt="Studio microphone and headphones"
      className="absolute inset-0 w-full h-full object-cover object-right opacity-90 animate-fls-bg-pan"
    />
    <div
      className="absolute inset-0"
      style={{
        background:
          'linear-gradient(90deg, rgba(16,4,12,0.88) 0%, rgba(28,5,18,0.68) 48%, rgba(45,6,26,0.38) 100%)',
      }}
    />

    <HeroEffects />

    <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-10 lg:pl-12">
      <div
        key={mode}
        className="w-full max-w-[460px] bg-white rounded-[24px] p-7 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.65)] animate-fls-fade-up"
      >
        <div className="grid grid-cols-2 p-1 rounded-full bg-[#fdf2f7] border border-[#f5d5e4] mb-6">
          <Link
            to="/signin"
            className={`text-center py-2 rounded-full text-xs font-bold transition-all ${
              mode === 'login'
                ? 'bg-[#ee1f71] text-white shadow-sm'
                : 'text-[#5a5a68] hover:text-[#111111]'
            }`}
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className={`text-center py-2 rounded-full text-xs font-bold transition-all ${
              mode === 'signup'
                ? 'bg-[#ee1f71] text-white shadow-sm'
                : 'text-[#5a5a68] hover:text-[#111111]'
            }`}
          >
            Sign Up
          </Link>
        </div>

        {children}
      </div>

      <div className="hidden xl:flex flex-col items-end text-right text-white/80 max-w-xs animate-fls-float">
        <div className="flex items-end gap-1.5 h-8 mb-4">
          {[0, 0.25, 0.1, 0.35, 0.15, 0.4].map((delay, i) => (
            <span
              key={i}
              className="w-1.5 h-full rounded-full bg-gradient-to-t from-[#ee1f71] to-[#ff7db2] eq-bar"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </div>
        <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff5ea0]">
          100+ Streaming Stores
        </div>
        <p className="mt-1.5 text-sm text-white/75 leading-relaxed">
          Distribute tracks, monitor real-time streams, and withdraw royalties in one place.
        </p>
      </div>
    </div>
  </section>
);

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/music-distribution/dashboard';
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotSent, setForgotSent] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await signIn(email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('arjun@futurelabstudio.com');
    setPassword('futurelab123');
    setError('');
  };

  return (
    <AuthLayout mode="login">
      <div className="text-center mb-5">
        <h1 className="text-3xl sm:text-[34px] font-extrabold text-[#111111] tracking-tight">
          Welcome <span className="text-[#ee1f71]">Back</span>
        </h1>
        <p className="mt-2 text-sm text-[#4f4f5a]">
          Sign in to your Future Lab Studio account.
        </p>
      </div>

      {location.state?.from && !error && (
        <div className="mb-4 rounded-xl bg-[#fdf2f7] border border-[#f5c8dc] px-4 py-2.5 text-xs text-[#9d124a] font-medium animate-fls-fade-up">
          Please sign in to access your Artist Dashboard.
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-700 font-medium animate-fls-fade-up">
          {error}
        </div>
      )}

      {forgotSent && (
        <div className="mb-4 rounded-xl bg-[#fdf2f7] border border-[#f5c8dc] px-4 py-2.5 text-xs text-[#9d124a] flex items-center gap-2 animate-fls-fade-up">
          <CheckCircle2 className="w-4 h-4 text-[#ee1f71] shrink-0" />
          <span>Password reset link sent if an account matches your email.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Mail className="w-4 h-4 text-[#7c7c8a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full rounded-xl bg-[#f9fafb] border border-gray-200 pl-11 pr-4 py-3 text-sm text-[#111111] placeholder:text-[#7c7c8a] focus:outline-none focus:bg-white focus:border-[#ee1f71] focus:ring-2 focus:ring-[#ee1f71]/15 transition-all"
          />
        </div>

        <div className="relative">
          <Lock className="w-4 h-4 text-[#7c7c8a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type={showPassword ? 'text' : 'password'}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full rounded-xl bg-[#f9fafb] border border-gray-200 pl-11 pr-11 py-3 text-sm text-[#111111] placeholder:text-[#7c7c8a] focus:outline-none focus:bg-white focus:border-[#ee1f71] focus:ring-2 focus:ring-[#ee1f71]/15 transition-all"
          />
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7c7c8a] hover:text-[#111111] cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between pt-0.5 text-xs sm:text-[13px]">
          <button
            type="button"
            onClick={() => setRememberMe((v) => !v)}
            className="inline-flex items-center gap-2 text-[#33333d] cursor-pointer select-none"
          >
            <span
              className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                rememberMe
                  ? 'bg-[#ee1f71] border-[#ee1f71] text-white'
                  : 'border-gray-300 bg-white'
              }`}
            >
              {rememberMe && <Check className="w-3 h-3" strokeWidth={3} />}
            </span>
            <span>Remember me</span>
          </button>

          <button
            type="button"
            onClick={() => setForgotSent(true)}
            className="font-semibold text-[#ee1f71] hover:underline cursor-pointer"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-semibold text-white fls-gradient-btn cursor-pointer disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <div className="text-center">
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="text-[11.5px] font-medium text-[#646473] hover:text-[#ee1f71] underline cursor-pointer"
          >
            Use Demo Artist Account (arjun@futurelabstudio.com)
          </button>
        </div>
      </form>

      <p className="mt-6 text-center text-xs sm:text-[13px] text-[#4f4f5a]">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="font-bold text-[#ee1f71] hover:underline">
          Sign Up
        </Link>
      </p>
    </AuthLayout>
  );
};

export const SignUpPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/music-distribution/dashboard';
  const { signUp } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!agreed) {
      setError('Please agree to the Terms of Service and Privacy Policy.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      await signUp(fullName, email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout mode="signup">
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-[32px] font-extrabold text-[#111111] tracking-tight">
          Create Your <span className="text-[#ee1f71]">Account</span>
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#4f4f5a]">
          Join Future Lab Studio and start your music journey.
        </p>
      </div>

      {location.state?.from && !error && (
        <div className="mb-4 rounded-xl bg-[#fdf2f7] border border-[#f5c8dc] px-4 py-2.5 text-xs text-[#9d124a] font-medium animate-fls-fade-up">
          Please sign in to access your Artist Dashboard.
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-700 font-medium animate-fls-fade-up">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="relative">
          <User className="w-4 h-4 text-[#7c7c8a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-xl bg-[#f9fafb] border border-gray-200 pl-11 pr-4 py-3 text-sm text-[#111111] placeholder:text-[#7c7c8a] focus:outline-none focus:bg-white focus:border-[#ee1f71] focus:ring-2 focus:ring-[#ee1f71]/15 transition-all"
          />
        </div>

        <div className="relative">
          <Mail className="w-4 h-4 text-[#7c7c8a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full rounded-xl bg-[#f9fafb] border border-gray-200 pl-11 pr-4 py-3 text-sm text-[#111111] placeholder:text-[#7c7c8a] focus:outline-none focus:bg-white focus:border-[#ee1f71] focus:ring-2 focus:ring-[#ee1f71]/15 transition-all"
          />
        </div>

        <div className="relative">
          <Lock className="w-4 h-4 text-[#7c7c8a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type={showPassword ? 'text' : 'password'}
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min. 6 chars)"
            className="w-full rounded-xl bg-[#f9fafb] border border-gray-200 pl-11 pr-11 py-3 text-sm text-[#111111] placeholder:text-[#7c7c8a] focus:outline-none focus:bg-white focus:border-[#ee1f71] focus:ring-2 focus:ring-[#ee1f71]/15 transition-all"
          />
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7c7c8a] hover:text-[#111111] cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <div className="relative">
          <Lock className="w-4 h-4 text-[#7c7c8a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type={showConfirm ? 'text' : 'password'}
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            className="w-full rounded-xl bg-[#f9fafb] border border-gray-200 pl-11 pr-11 py-3 text-sm text-[#111111] placeholder:text-[#7c7c8a] focus:outline-none focus:bg-white focus:border-[#ee1f71] focus:ring-2 focus:ring-[#ee1f71]/15 transition-all"
          />
          <button
            type="button"
            aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
            onClick={() => setShowConfirm((v) => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7c7c8a] hover:text-[#111111] cursor-pointer"
          >
            {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <div className="pt-0.5 flex items-start gap-2.5 text-xs text-[#33333d]">
          <button
            type="button"
            aria-label="Agree to terms"
            onClick={() => setAgreed((v) => !v)}
            className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors cursor-pointer ${
              agreed
                ? 'bg-[#ee1f71] border-[#ee1f71] text-white'
                : 'border-gray-300 bg-white'
            }`}
          >
            {agreed && <Check className="w-3 h-3" strokeWidth={3} />}
          </button>
          <span className="leading-snug">
            I agree to the{' '}
            <span className="text-[#ee1f71] font-semibold">Terms of Service</span> and{' '}
            <span className="text-[#ee1f71] font-semibold">Privacy Policy</span>
          </span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-semibold text-white fls-gradient-btn cursor-pointer disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <span>Sign Up</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-xs sm:text-[13px] text-[#4f4f5a]">
        Already have an account?{' '}
        <Link to="/signin" className="font-bold text-[#ee1f71] hover:underline">
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
};
