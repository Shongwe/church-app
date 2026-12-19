import React from 'react';
import { Menu, X, LogIn, LogOut, User } from 'lucide-react';
import type { Member, ModalType } from '../types';
import logo from '../assets/images/logo.jpg';

interface NavbarProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  onOpenModal: (type: ModalType) => void;
  currentMember: Member | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isMenuOpen,
  setIsMenuOpen,
  onOpenModal,
  currentMember,
  onOpenAuth,
  onLogout,
}) => {
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Ministries', href: '#ministries' },
    { name: 'Services', href: '#services' },
    { name: 'Media', href: '#media' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#141414] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="bg-white p-1 rounded-sm flex items-center justify-center">
            <img src={logo} alt="FEA Gundvwini Logo" className="w-8 h-8 object-contain" />
          </div>
          <span className="font-bold tracking-wider text-sm sm:text-base">
            <span className="text-white">FEA</span>{' '}
            <span className="text-[#c81010]">GUNDVWINI</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}

          {currentMember ? (
            <div className="flex items-center gap-3 pl-2 border-l border-white/15">
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-200">
                <User className="w-3.5 h-3.5 text-[#c81010]" />
                {currentMember.fullName}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 border border-white/25 hover:border-white text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenModal('contact')}
            className="bg-[#c81010] hover:bg-[#a50d0d] text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-gray-300 hover:text-white"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#1a1a1a] border-t border-white/10 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-200 hover:text-[#c81010] py-1.5 font-medium"
            >
              {link.name}
            </a>
          ))}

          {currentMember ? (
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onLogout();
              }}
              className="w-full inline-flex items-center justify-center gap-2 border border-white/20 text-white px-4 py-2.5 rounded text-xs font-bold uppercase tracking-wider"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out ({currentMember.fullName})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full inline-flex items-center justify-center gap-2 border border-white/25 text-white px-4 py-2.5 rounded text-xs font-bold uppercase tracking-wider"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In / Sign Up
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setIsMenuOpen(false);
              onOpenModal('contact');
            }}
            className="w-full bg-[#c81010] hover:bg-[#a50d0d] text-white px-4 py-2.5 rounded text-xs font-bold uppercase tracking-wider"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
};