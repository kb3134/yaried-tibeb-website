import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  Shield, 
  KeyRound, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  HelpCircle,
  Building2,
  RefreshCw,
  LogOut
} from 'lucide-react';
import { AdminUser } from '../../types';

interface AdminLoginViewProps {
  onLoginSuccess: (user: AdminUser) => void;
  onBackToStore: () => void;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({
  onLoginSuccess,
  onBackToStore,
}) => {
  const [viewMode, setViewMode] = useState<'login' | 'forgot' | 'reset-success'>('login');
  
  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Forgot Password state
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [forgotStep, setForgotStep] = useState<1 | 2>(1); // 1 = identifier, 2 = answer & new pass
  const [forgotError, setForgotError] = useState('');
  const [forgotSuccessMessage, setForgotSuccessMessage] = useState('');

  // Quick fill helper for demo login
  const handleQuickFillDemo = () => {
    setUsername('admin');
    setPassword('admin123');
    setLoginError('');
  };

  // Handle Login Submit
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!username.trim()) {
      setLoginError('Please enter your username or email address.');
      return;
    }
    if (!password) {
      setLoginError('Please enter your password.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password })
      });

      const data = await res.json();

      if (!res.ok) {
        setLoginError(data.error || 'Invalid credentials or account inactive.');
        setIsSubmitting(false);
        return;
      }

      // Success
      setIsSubmitting(false);
      onLoginSuccess(data.user);
    } catch (err) {
      console.error('Login request failed:', err);
      setLoginError('Unable to connect to server. Please try again.');
      setIsSubmitting(false);
    }
  };

  // Handle Initiate Forgot Password
  const handleInitiateForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotError('');

    if (!forgotIdentifier.trim()) {
      setForgotError('Please enter your username or email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/admin/forgot-password/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usernameOrEmail: forgotIdentifier.trim() })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setForgotError(data.error || 'No matching active admin account found.');
        setIsSubmitting(false);
        return;
      }

      setSecurityQuestion(data.securityQuestion || 'What is your security verification answer?');
      setForgotStep(2);
      setIsSubmitting(false);
    } catch (err) {
      console.error('Initiate forgot password error:', err);
      setForgotError('Server communication error. Please try again.');
      setIsSubmitting(false);
    }
  };

  // Handle Reset Password Submit
  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotError('');

    if (!securityAnswer.trim()) {
      setForgotError('Please provide your security answer or master key.');
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      setForgotError('New password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setForgotError('New passwords do not match.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/admin/forgot-password/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usernameOrEmail: forgotIdentifier.trim(),
          securityAnswer: securityAnswer.trim(),
          newPassword
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setForgotError(data.error || 'Incorrect security verification answer.');
        setIsSubmitting(false);
        return;
      }

      // Pre-fill username and password for smooth sign-in
      if (forgotIdentifier.trim()) {
        setUsername(forgotIdentifier.trim());
      }
      setPassword(newPassword);

      setForgotSuccessMessage('Your password has been successfully updated. Your new credentials have been pre-filled for immediate login.');
      setViewMode('reset-success');
      setIsSubmitting(false);
    } catch (err) {
      console.error('Password reset error:', err);
      setForgotError('Server communication error. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-[#14100D] text-[#E5DFD3] relative overflow-hidden">
      {/* Background Subtle Heritage Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.07)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-12 left-12 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-80 h-80 bg-[#B8860B]/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        {/* Top Header Card Frame */}
        <div className="bg-[#1C1612] border border-[#D4AF37]/40 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/80 backdrop-blur-xl relative">
          
          {/* Top Brand Emblem Badge */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 via-[#1C1612] to-[#231B15] border border-[#D4AF37]/60 flex items-center justify-center mb-4 shadow-lg shadow-[#D4AF37]/10 group">
              <Shield className="w-8 h-8 text-[#D4AF37] group-hover:scale-110 transition duration-300" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[11px] font-mono font-bold tracking-widest text-[#D4AF37] uppercase mb-2">
              <Sparkles className="w-3 h-3" />
              <span>Yared Tibeb Studio</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-wide">
              Executive Portal
            </h2>
            <p className="text-xs text-[#A89885] mt-1 max-w-xs">
              Secure authentication for authorized administrators and studio management
            </p>
          </div>

          <AnimatePresence mode="wait">
            {/* 1. LOGIN VIEW */}
            {viewMode === 'login' && (
              <motion.form 
                key="login-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleLoginSubmit}
                className="space-y-5"
              >
                {loginError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{loginError}</span>
                  </motion.div>
                )}

                {/* Username Input */}
                <div>
                  <label className="block text-xs font-serif font-semibold text-[#D4AF37] uppercase tracking-wider mb-2">
                    Username or Email
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#A89885] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. admin or admin@yaredtibeb.com"
                      className="w-full bg-[#120E0C] border border-[#3D332A] focus:border-[#D4AF37] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-serif font-semibold text-[#D4AF37] uppercase tracking-wider">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotIdentifier(username);
                        setForgotError('');
                        setForgotStep(1);
                        setViewMode('forgot');
                      }}
                      className="text-xs text-[#A89885] hover:text-[#D4AF37] transition font-sans underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#A89885] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full bg-[#120E0C] border border-[#3D332A] focus:border-[#D4AF37] rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#D4AF37] transition cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B] text-[#14100D] font-serif font-bold text-sm tracking-wider uppercase hover:brightness-110 active:scale-[0.99] transition shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#14100D]" />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4 text-[#14100D]" />
                      <span>Sign In to Admin Panel</span>
                    </>
                  )}
                </button>

                {/* Quick Fill Demo Banner */}
                <div className="p-3 rounded-xl bg-[#231B15]/80 border border-[#D4AF37]/30 text-xs flex items-center justify-between gap-2">
                  <div className="text-left">
                    <span className="text-[#D4AF37] font-semibold block text-[11px] font-mono uppercase">Demo Account:</span>
                    <span className="text-gray-400 text-[10px]">admin / admin123</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleQuickFillDemo}
                    className="px-2.5 py-1 bg-[#D4AF37]/20 hover:bg-[#D4AF37] hover:text-black border border-[#D4AF37]/50 text-[#D4AF37] rounded-lg text-[10px] font-serif font-bold uppercase transition cursor-pointer shrink-0"
                  >
                    ⚡ Auto-Fill Demo
                  </button>
                </div>

                <div className="pt-4 border-t border-[#3D332A]/60 flex items-center justify-between text-xs text-[#A89885]">
                  <button
                    type="button"
                    onClick={onBackToStore}
                    className="flex items-center gap-1.5 hover:text-white transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Return to Storefront</span>
                  </button>
                  <span className="font-mono text-[10px] text-gray-500">v2.6 Secure SSL</span>
                </div>
              </motion.form>
            )}

            {/* 2. FORGOT PASSWORD VIEW */}
            {viewMode === 'forgot' && (
              <motion.div
                key="forgot-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div className="flex items-center gap-2 pb-2 border-b border-[#3D332A]">
                  <button
                    type="button"
                    onClick={() => {
                      setForgotStep(1);
                      setViewMode('login');
                    }}
                    className="p-1 rounded-lg hover:bg-[#3D332A] text-gray-400 hover:text-white transition cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <h3 className="font-serif font-bold text-base text-white">
                    Reset Admin Password
                  </h3>
                </div>

                {forgotError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{forgotError}</span>
                  </motion.div>
                )}

                {forgotStep === 1 && (
                  <form onSubmit={handleInitiateForgot} className="space-y-4">
                    <p className="text-xs text-[#A89885] leading-relaxed">
                      Enter your admin username or registered email address to locate your security verification settings.
                    </p>

                    <div>
                      <label className="block text-xs font-serif font-semibold text-[#D4AF37] uppercase tracking-wider mb-2">
                        Admin Username or Email
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#A89885] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={forgotIdentifier}
                          onChange={(e) => setForgotIdentifier(e.target.value)}
                          placeholder="e.g. admin or admin@yaredtibeb.com"
                          className="w-full bg-[#120E0C] border border-[#3D332A] focus:border-[#D4AF37] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-6 rounded-xl bg-[#D4AF37] text-[#14100D] font-serif font-bold text-xs uppercase tracking-wider hover:brightness-110 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Searching Account...</span>
                        </>
                      ) : (
                        <span>Verify Admin Account</span>
                      )}
                    </button>
                  </form>
                )}

                {forgotStep === 2 && (
                  <form onSubmit={handleResetSubmit} className="space-y-4">
                    <div className="p-3 rounded-xl bg-[#231B15] border border-[#D4AF37]/30 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 text-[#D4AF37] font-semibold">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Security Verification Question</span>
                      </div>
                      <p className="text-gray-300 font-serif italic">"{securityQuestion}"</p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-serif font-semibold text-[#D4AF37] uppercase tracking-wider">
                          Security Answer or Studio Master Key
                        </label>
                      </div>
                      <input
                        type="text"
                        value={securityAnswer}
                        onChange={(e) => setSecurityAnswer(e.target.value)}
                        placeholder="Enter answer (e.g. Gondar) or Master Key"
                        className="w-full bg-[#120E0C] border border-[#3D332A] focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none"
                        required
                      />
                      
                      {/* Quick fill chips */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-2">
                        <span className="text-[10px] text-gray-400 font-mono">Quick Fill:</span>
                        <button
                          type="button"
                          onClick={() => setSecurityAnswer('Gondar')}
                          className="px-2 py-0.5 rounded bg-[#D4AF37]/20 hover:bg-[#D4AF37] hover:text-black border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-mono transition cursor-pointer"
                        >
                          "Gondar"
                        </button>
                        <button
                          type="button"
                          onClick={() => setSecurityAnswer('YARED-GOLD-2026')}
                          className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-400 hover:text-black border border-amber-500/40 text-amber-300 text-[10px] font-mono transition cursor-pointer"
                        >
                          "YARED-GOLD-2026"
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-serif font-semibold text-[#D4AF37] uppercase tracking-wider mb-1.5">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showNewPassword ? 'text' : 'password'}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="At least 6 characters"
                          className="w-full bg-[#120E0C] border border-[#3D332A] focus:border-[#D4AF37] rounded-xl pl-4 pr-10 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-serif font-semibold text-[#D4AF37] uppercase tracking-wider mb-1.5">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full bg-[#120E0C] border border-[#3D332A] focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-[#14100D] font-serif font-bold text-xs uppercase tracking-wider hover:brightness-110 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Updating Password...</span>
                        </>
                      ) : (
                        <span>Save & Reset Password</span>
                      )}
                    </button>
                  </form>
                )}
              </motion.div>
            )}

            {/* 3. RESET SUCCESS VIEW */}
            {viewMode === 'reset-success' && (
              <motion.div
                key="reset-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4 space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-900/40 border border-emerald-500/50 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-xl text-white">
                  Password Reset Complete
                </h3>
                <p className="text-xs text-[#A89885] leading-relaxed max-w-xs mx-auto">
                  {forgotSuccessMessage || 'Your password has been securely updated. You can now log into the executive portal with your new credentials.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('login');
                    setLoginError('');
                  }}
                  className="w-full py-3 px-6 rounded-xl bg-[#D4AF37] text-[#14100D] font-serif font-bold text-xs uppercase tracking-wider hover:brightness-110 transition cursor-pointer"
                >
                  Proceed to Sign In
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </motion.div>
    </div>
  );
};
