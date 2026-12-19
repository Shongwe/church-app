import React from 'react';
import { CalendarDays, Megaphone, ShieldAlert, Video, Wallet } from 'lucide-react';
import type { Member } from '../types';

interface PortalJumpBarProps {
  currentMember: Member;
}

export const PortalJumpBar: React.FC<PortalJumpBarProps> = ({ currentMember }) => {
  const isAdmin = currentMember.role === 'admin';

  const links = [
    ...(isAdmin
      ? [
          {
            href: '#admin',
            label: 'Admin Console',
            icon: ShieldAlert,
            accent: true,
          },
        ]
      : []),
    { href: '#offering', label: 'Offering', icon: Wallet, accent: false },
    { href: '#announcements', label: 'Announcements', icon: Megaphone, accent: false },
    { href: '#calendar', label: 'Calendar', icon: CalendarDays, accent: false },
    { href: '#media', label: 'Media', icon: Video, accent: false },
  ];

  return (
    <div className="bg-[#111111] border-b border-white/10 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <p className="text-xs sm:text-sm truncate">
            Welcome back,{' '}
            <span className="font-bold text-white">{currentMember.fullName}</span>
            <span className="text-gray-400 ml-2 hidden md:inline">
              ({currentMember.email})
            </span>
          </p>
          {isAdmin && (
            <span className="text-[10px] font-bold uppercase tracking-widest bg-[#c81010]/20 border border-[#c81010]/40 text-[#ff7b7b] px-2.5 py-0.5 rounded-full shrink-0">
              Admin
            </span>
          )}
        </div>

        <nav
          aria-label="Portal sections"
          className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {links.map(({ href, label, icon: Icon, accent }) => (
            <a
              key={href}
              href={href}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                accent
                  ? 'bg-[#c81010] text-white hover:bg-[#a50d0d]'
                  : 'bg-[#1b1b1b] text-gray-200 border border-white/10 hover:border-[#c81010]/60 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};