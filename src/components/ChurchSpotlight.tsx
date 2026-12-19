import React, { useState } from 'react';
import {
  CheckCircle2,
  Church,
  Clock,
  Compass,
  HandHeart,
  Home,
  Sparkles,
  Users,
} from 'lucide-react';
import type { ModalType } from '../types';

interface ChurchSpotlightProps {
  onOpenModal: (type: ModalType) => void;
}

const QUICK_TABS = [
  {
    id: 'homecell',
    label: 'Join a Homecell',
    subtitle: 'Midweek fellowship near you',
    icon: Home,
    headline: 'Grow in Small-Group Fellowship',
    copy: 'Connect with brethren in Gundvwini and surrounding communities for Bible study, prayer, and mutual support.',
    ctaLabel: 'Request Homecell Info',
    targetModal: 'contact' as ModalType,
  },
  {
    id: 'times',
    label: 'Service Times',
    subtitle: 'Sunday & midweek gatherings',
    icon: Clock,
    headline: 'Worship Together Every Week',
    copy: 'Main Sunday Service, Wednesday Prayer & Word, and Friday Youth gatherings—check the schedule and plan your visit.',
    ctaLabel: 'View Services',
    href: '#services',
  },
  {
    id: 'involved',
    label: 'Get Involved',
    subtitle: 'Serve in a ministry team',
    icon: Users,
    headline: 'Use Your Gifts for the Kingdom',
    copy: 'From hospitality and media to Men’s, Women’s, Youth, and Children’s ministries, there is a place for you.',
    ctaLabel: 'Explore Ministries',
    href: '#ministries',
  },
  {
    id: 'location',
    label: 'Find Our Church',
    subtitle: 'Directions & map to Gundvwini',
    icon: Compass,
    headline: 'Visit FEA Gundvwini',
    copy: 'Open the satellite map and directions to join us in person for worship and fellowship.',
    ctaLabel: 'Open Directions',
    targetModal: 'directions' as ModalType,
  },
] as const;

export const ChurchSpotlight: React.FC<ChurchSpotlightProps> = ({ onOpenModal }) => {
  const [activeTabId, setActiveTabId] = useState<(typeof QUICK_TABS)[number]['id']>('homecell');
  const [showPrayerBox, setShowPrayerBox] = useState(false);
  const [prayerSent, setPrayerSent] = useState(false);

  const activeTab = QUICK_TABS.find((t) => t.id === activeTabId) ?? QUICK_TABS[0];
  const ActiveIcon = activeTab.icon;

  return (
    <section className="bg-white py-20 space-y-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* 1. Quick-Action Split Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            {QUICK_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all flex items-center gap-3.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#141414] text-white border-[#c81010] shadow-md'
                      : 'bg-gray-50 text-[#141414] border-gray-200 hover:border-[#c81010]/50'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-[#c81010] text-white' : 'bg-white text-[#c81010] border border-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs uppercase tracking-wider">{tab.label}</p>
                    <p className={`text-[11px] truncate ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
                      {tab.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 relative rounded-xl overflow-hidden bg-[#111111] text-white min-h-[300px] flex items-end border border-gray-200 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1400&q=80"
              alt="FEA Gundvwini worship gathering"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="relative z-10 p-6 sm:p-10 w-full bg-gradient-to-t from-[#111111] via-[#111111]/85 to-transparent">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#ff5c5c] mb-2">
                <ActiveIcon className="w-3.5 h-3.5" />
                {activeTab.label}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mb-2">{activeTab.headline}</h3>
              <p className="text-sm text-gray-300 max-w-2xl mb-6 leading-relaxed">
                {activeTab.copy}
              </p>

              {'href' in activeTab ? (
                <a
                  href={activeTab.href}
                  className="inline-flex items-center justify-center bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-widest px-6 py-3 rounded transition-colors"
                >
                  {activeTab.ctaLabel}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenModal(activeTab.targetModal)}
                  className="inline-flex items-center justify-center bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-widest px-6 py-3 rounded transition-colors cursor-pointer"
                >
                  {activeTab.ctaLabel}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2. Salvation / Prayer Banner */}
        <div className="rounded-xl bg-gradient-to-r from-[#141414] via-[#2a0909] to-[#c81010] text-white p-7 sm:p-10 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-200">
                <HandHeart className="w-4 h-4" />
                Say Yes to Jesus
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">Give Your Heart to the Lord</h3>
              <p className="text-xs sm:text-sm text-gray-100/90 leading-relaxed">
                God loves you and desires a personal relationship with you. If you are making a
                decision for Christ today or need prayer, our pastoral team is ready to stand with
                you.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPrayerSent(false);
                setShowPrayerBox((prev) => !prev);
              }}
              className="shrink-0 bg-white text-[#141414] hover:bg-gray-100 font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-md transition-colors cursor-pointer self-start md:self-center"
            >
              {showPrayerBox ? 'Close Prayer' : 'Pray With Us'}
            </button>
          </div>

          {showPrayerBox && (
            <div className="mt-6 pt-6 border-t border-white/15 text-xs sm:text-sm text-gray-100 space-y-4">
              {prayerSent ? (
                <div className="inline-flex items-center gap-2 text-emerald-300 font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Amen. Reach out via the Contact button if you would like a pastor to follow up.
                </div>
              ) : (
                <>
                  <p className="italic text-rose-100">
                    “Lord Jesus, I believe You died and rose for me. I turn from my sin and
                    receive You as my Lord and Savior. Lead me by Your Spirit all the days of my
                    life. Amen.”
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setPrayerSent(true)}
                      className="bg-[#141414] hover:bg-black text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded cursor-pointer"
                    >
                      I Prayed This Today
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal('contact')}
                      className="border border-white/40 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded cursor-pointer"
                    >
                      Connect With Leadership
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* 3. Leadership Spotlight */}
        <div className="rounded-xl bg-[#111111] text-white p-7 sm:p-10 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#c81010]">
                <Church className="w-4 h-4" />
                Our Leadership
              </div>
              <h3 className="text-2xl font-bold">Pastoral Oversight</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                FEA Gundvwini is committed to biblical preaching, sound doctrine, and servant
                leadership that equips families and raises disciples in Eswatini.
              </p>
              <button
                type="button"
                onClick={() => onOpenModal('visit')}
                className="inline-flex items-center gap-2 bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Plan a Visit
              </button>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden h-56 sm:h-64 bg-[#1c1c1c] border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1000&q=80"
                  alt="Church ministry preaching moment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="rounded-lg overflow-hidden h-36 bg-[#1c1c1c] border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80"
                  alt="Congregation worship lights"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Through Christ-centered teaching and community care, we desire every generation to
                walk in faith and purpose.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};