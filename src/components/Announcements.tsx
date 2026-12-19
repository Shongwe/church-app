import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Megaphone } from 'lucide-react';
import type { AnnouncementItem } from '../types';

interface AnnouncementsProps {
  announcements: AnnouncementItem[];
}

export const Announcements: React.FC<AnnouncementsProps> = ({ announcements }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -320 : 320;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="announcements"
      className="relative overflow-hidden bg-[#2b2929] py-16 sm:py-20 border-t border-white/15"
    >
      {/* Hero Background Image & Lighter Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-55"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1920&q=80")',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2b2929]/70 via-[#2b2929]/50 to-[#2b2929]/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(200,16,16,0.16),transparent_65%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="hidden sm:block h-px bg-gradient-to-r from-transparent to-[#c81010] w-24" />
          <h2 className="text-xl sm:text-2xl font-bold text-white inline-flex items-center gap-2.5 tracking-tight drop-shadow-xs">
            <span className="w-8 h-8 rounded-lg bg-[#c81010]/25 border border-[#c81010]/45 text-[#ff8585] flex items-center justify-center">
              <Megaphone className="w-4 h-4" />
            </span>
            Weekly Announcements
          </h2>
          <div className="hidden sm:block h-px bg-gradient-to-l from-transparent to-[#c81010] w-24" />
        </div>

        {/* Scrollable Cards with Edge Fades */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#2b2929]/65 to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#2b2929]/65 to-transparent z-10"
          />

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-2 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {announcements.map((item, idx) => (
              <article
                key={item.id}
                className="group snap-start w-[280px] sm:w-[310px] bg-white/95 backdrop-blur-sm border border-white/30 border-t-[3px] border-t-[#c81010] rounded-xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col justify-between shrink-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#c81010] bg-[#c81010]/10 px-2 py-0.5 rounded-full">
                      {idx === 0 ? 'Latest' : 'Notice'}
                    </span>
                    {item.createdAt && (
                      <span className="text-[11px] text-gray-400">
                        {item.createdAt}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-base text-[#141414] group-hover:text-[#c81010] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.body}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
                  <span>FEA Gundvwini</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c81010]/60" />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Arrow Controls */}
        <div className="flex items-center justify-center gap-3 mt-7">
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll announcements left"
            className="w-10 h-10 rounded-full border border-white/30 bg-[#3a3636]/90 flex items-center justify-center text-white shadow-sm hover:bg-[#c81010] hover:border-[#c81010] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Scroll announcements right"
            className="w-10 h-10 rounded-full border border-white/30 bg-[#3a3636]/90 flex items-center justify-center text-white shadow-sm hover:bg-[#c81010] hover:border-[#c81010] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};