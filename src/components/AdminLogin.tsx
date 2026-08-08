import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { loginAdmin } from '../firebase';
import { ShieldCheck, Lock, Mail, AlertCircle, Info, Sparkles, ArrowRight, Loader2 } from 'lucide-react';

interface AdminLoginProps {
  onSuccess: (user?: User) => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState('admin@pundalpuja.org');
  const [password, setPassword] = useState('pundal2026');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const user = await loginAdmin(email, password);
      onSuccess(user);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid email or password';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async () => {
    setEmail('admin@pundalpuja.org');
    setPassword('pundal2026');
    setLoading(true);
    setErrorMsg(null);

    try {
      const user = await loginAdmin('admin@pundalpuja.org', 'pundal2026');
      onSuccess(user);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Instant login failed';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-[#2a1a1a]/90 border border-[#D4AF37]/35 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden backdrop-blur-xl">
        
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#D4AF37] to-amber-600 p-0.5 shadow-lg mx-auto mb-3">
            <div className="w-full h-full bg-[#1a0505] rounded-[14px] flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />
            </div>
          </div>
          <h2 className="text-2xl font-extrabold font-serif text-[#f5f2ed]">
            Committee Admin Portal
          </h2>
          <p className="text-xs text-[#f5f2ed]/70 font-sans">
            Secure login for Pundal Durga Puja Committee members to upload photos and update festival information.
          </p>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-4 rounded-2xl bg-[#4a0404]/90 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2.5 font-sans">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block font-sans">
              Admin Email Address
            </label>
            <div className="relative">
              <Mail className="w-5 h-5 text-[#D4AF37]/70 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                placeholder="e.g. admin@pundalpuja.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#1a0505] border border-[#D4AF37]/30 focus:border-[#D4AF37] text-[#f5f2ed] text-sm focus:outline-none transition-colors font-sans"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block font-sans">
              Password
            </label>
            <div className="relative">
              <Lock className="w-5 h-5 text-[#D4AF37]/70 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#1a0505] border border-[#D4AF37]/30 focus:border-[#D4AF37] text-[#f5f2ed] text-sm focus:outline-none transition-colors font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#1a0505] font-bold text-sm shadow-xl shadow-[#D4AF37]/20 transition-all duration-200 flex items-center justify-center gap-2 mt-2 disabled:opacity-50 font-sans cursor-pointer"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#1a0505]" />
                <span>Authenticating...</span>
              </div>
            ) : (
              <>
                <span>Sign In to Admin Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Access Button */}
        <div className="pt-2">
          <button
            type="button"
            disabled={loading}
            onClick={handleQuickLogin}
            className="w-full py-2.5 px-4 rounded-xl bg-[#1a0505] hover:bg-[#3a1a1a] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer font-sans disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>One-Click Instant Demo Login (admin@pundalpuja.org)</span>
          </button>
        </div>

        {/* Demo / Setup Guidance Note */}
        <div className="pt-3 border-t border-[#D4AF37]/20 text-xs text-[#f5f2ed]/60 space-y-2 font-sans">
          <div className="flex items-start gap-2 text-[#D4AF37] font-semibold">
            <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <span>Admin Portal Access Credentials:</span>
          </div>
          <p className="leading-relaxed text-[11px]">
            • Email: <strong className="text-[#D4AF37] select-all">admin@pundalpuja.org</strong><br />
            • Password: <strong className="text-[#D4AF37] select-all">pundal2026</strong>
          </p>
        </div>

      </div>
    </div>
  );
};
