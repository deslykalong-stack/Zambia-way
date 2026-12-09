import React, { useEffect, useState } from 'react';
import { Mail, User, X } from 'lucide-react';

export interface TravelerProfile {
  fullName: string;
  email: string;
  signedInAt: string;
}

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignIn: (profile: TravelerProfile) => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({
  isOpen,
  onClose,
  onSignIn,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    onSignIn({
      fullName: trimmedName,
      email: trimmedEmail,
      signedInAt: new Date().toISOString(),
    });
    setFullName('');
    setEmail('');
    setError(null);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in to ZambiaWay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-black/10">
        <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-full bg-[#34E0A1] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="8.5" cy="11" r="2.75" fill="#002B11" />
                <circle cx="15.5" cy="11" r="2.75" fill="#002B11" />
                <path d="M12 14.5L9.8 17.5H14.2L12 14.5Z" fill="#002B11" />
                <path
                  d="M5.5 7.5C7.5 6 10 5.5 12 6.5C14 5.5 16.5 6 18.5 7.5"
                  stroke="#002B11"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <h2 className="text-lg font-display font-extrabold text-[#002B11]">
              Sign in to ZambiaWay
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="w-9 h-9 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] flex items-center justify-center text-[#002B11] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#002B11]/70 leading-relaxed">
            Save your traveler name and email on this browser to personalize your Trip Bill quotes and saved favourites.
          </p>

          <div>
            <label
              htmlFor="signin-fullname"
              className="block text-xs font-bold text-[#002B11] mb-1.5"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#00AA6C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signin-fullname"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Chanda Mwansa"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-black/15 text-sm text-[#002B11] placeholder:text-[#002B11]/40 focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="signin-email"
              className="block text-xs font-bold text-[#002B11] mb-1.5"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#00AA6C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-black/15 text-sm text-[#002B11] placeholder:text-[#002B11]/40 focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="text-xs font-semibold text-[#B91C1C] bg-[#FFF2F2] border border-[#FECACA] rounded-xl px-3.5 py-2"
            >
              {error}
            </p>
          )}

          <div className="pt-1 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] text-xs font-bold text-[#002B11] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
