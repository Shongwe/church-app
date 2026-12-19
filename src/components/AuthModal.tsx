import React, { useState } from 'react';
import { X, LogIn, UserPlus, CheckCircle2 } from 'lucide-react';
import type { Member } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (member: Member) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();
    const isAdmin =
      mode === 'login' &&
      normalizedEmail === 'admin@feagundvwini.org' &&
      password === 'admin123';

    const member: Member = {
      fullName: isAdmin
        ? 'Church Admin'
        : mode === 'signup' && fullName.trim()
          ? fullName.trim()
          : email.split('@')[0],
      email: normalizedEmail,
      phone: phone.trim() || undefined,
      role: isAdmin ? 'admin' : 'member',
    };

    localStorage.setItem('fea_member', JSON.stringify(member));
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      onAuthSuccess(member);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="bg-[#141414] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {mode === 'login' ? (
              <LogIn className="w-4 h-4 text-[#c81010]" />
            ) : (
              <UserPlus className="w-4 h-4 text-[#c81010]" />
            )}
            <h3 className="font-bold text-sm tracking-wide">
              {mode === 'login' ? 'Brethren Sign In' : 'Create Member Account'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 border-b border-gray-200 text-xs font-bold uppercase tracking-wider">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`py-3 transition-colors cursor-pointer ${
              mode === 'login'
                ? 'text-[#c81010] border-b-2 border-[#c81010] bg-gray-50'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`py-3 transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'text-[#c81010] border-b-2 border-[#c81010] bg-gray-50'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {success ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <p className="font-bold text-gray-900 mb-1">
                {mode === 'login' ? 'Welcome back!' : 'Account created!'}
              </p>
              <p className="text-xs text-gray-500">Signing you in...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#c81010]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="member@example.com"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#c81010]"
                />
              </div>

              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +268 7600 0000"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#c81010]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  minLength={6}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#c81010]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-wider py-3 rounded transition-colors cursor-pointer"
              >
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>

              {mode === 'login' && (
                <p className="text-[11px] text-center text-gray-400">
                  Admin demo: <span className="font-mono">admin@feagundvwini.org</span> /{' '}
                  <span className="font-mono">admin123</span>
                </p>
              )}

              <p className="text-[11px] text-center text-gray-500 pt-1">
                {mode === 'login' ? (
                  <>
                    New member?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('signup')}
                      className="text-[#c81010] font-semibold hover:underline cursor-pointer"
                    >
                      Sign up here
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="text-[#c81010] font-semibold hover:underline cursor-pointer"
                    >
                      Sign in
                    </button>
                  </>
                )}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};