'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight, ShieldCheck, Sparkles, KeyRound, Eye, EyeOff, UserCheck } from 'lucide-react';
import { useToast } from '@/components/ui/ToastContext';
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (data.success) {
        showToast('Login successful! Welcome back.', 'success');
        router.push('/admin');
        router.refresh();
      } else {
        setErrorMsg(data.error || 'Invalid credentials');
        showToast(data.error || 'Login failed', 'error');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const fillOwnerCredentials = () => {
    setEmail('ainews833@gmail.com');
    setPassword('admin123');
    showToast('Admin credentials filled (ainews833@gmail.com). Click Sign In!', 'info');
  };

  const fillDefaultCredentials = () => {
    setEmail('admin@affilivault.com');
    setPassword('admin123');
    showToast('Default credentials filled (admin@affilivault.com). Click Sign In!', 'info');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-slate-100 font-sans">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6">
        {/* Brand Logo & Heading */}
        <div className="text-center flex flex-col items-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white flex items-center justify-center font-black text-2xl shadow-lg border border-indigo-400/30 mb-3">
            <span className="text-amber-400">A</span>
            <span>V</span>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            AffiliVault CMS Login
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Sign in to manage Amazon affiliate products, categories &amp; analytics
          </p>
        </div>

        {/* Quick Credentials Ready Card */}
        <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 flex flex-col gap-2.5 text-xs">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-indigo-400 shrink-0" />
            <div className="flex flex-col text-[11px] text-slate-300">
              <span className="font-bold text-white">Direct Admin Access Credentials:</span>
              <span className="text-slate-400">Password: <strong className="text-amber-400 font-mono">admin123</strong></span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              id="fill-owner-btn"
              onClick={fillOwnerCredentials}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold px-2.5 py-2 rounded-xl transition-colors text-center flex items-center justify-center gap-1.5 shadow-sm"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Fill My Account</span>
            </button>
            <button
              type="button"
              id="fill-default-btn"
              onClick={fillDefaultCredentials}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold px-2.5 py-2 rounded-xl transition-colors text-center shadow-sm"
            >
              <span>admin@affilivault.com</span>
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800/60 text-rose-300 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">
              Email Address / Username
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                id="admin-email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ainews833@gmail.com or admin@affilivault.com"
                className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-300 block">
                Password
              </label>
              <span className="text-[11px] text-slate-400 font-mono">
                Default: admin123
              </span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                id="admin-password-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl pl-10 pr-10 py-2.5 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button
                type="button"
                id="toggle-password-visibility-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-2.5 p-1 text-slate-400 hover:text-slate-200 transition-colors rounded"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            id="admin-login-submit-btn"
            disabled={loading}
            className="mt-2 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/30 disabled:opacity-50 active:scale-[0.99]"
          >
            <span>{loading ? 'Signing in...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Back link */}
        <div className="pt-2 text-center border-t border-slate-800 text-xs text-slate-500">
          <Link href="/" className="hover:text-white transition-colors">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
