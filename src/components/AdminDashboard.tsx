import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Megaphone,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
  Users,
  Wallet,
} from 'lucide-react';
import type {
  AnnouncementItem,
  EventItem,
  MediaItem,
  Member,
  OfferingCategory,
  OfferingRecord,
} from '../types';

interface AdminDashboardProps {
  currentMember: Member | null;
  announcements: AnnouncementItem[];
  onAddAnnouncement: (title: string, body: string) => void;
  onDeleteAnnouncement: (id: string) => void;
  events: EventItem[];
  onAddEvent: (event: Omit<EventItem, 'id'>) => void;
  onDeleteEvent: (id: string) => void;
  mediaItems: MediaItem[];
  onAddMedia: (item: Omit<MediaItem, 'id'>) => void;
  onDeleteMedia: (id: string) => void;
}

interface AdminOfferingEntry extends OfferingRecord {
  memberEmail: string;
}

const BUNDLED_CATEGORY: OfferingCategory = 'Monthly Bundled Offering';

function loadAllOfferings(): AdminOfferingEntry[] {
  const entries: AdminOfferingEntry[] = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || !key.startsWith('fea_offerings_')) continue;

    const memberEmail = key.replace('fea_offerings_', '');
    try {
      const raw = JSON.parse(localStorage.getItem(key) || '[]');
      if (!Array.isArray(raw)) continue;

      raw.forEach((item) => {
        const entry = item as Partial<OfferingRecord> & {
          category?: OfferingCategory;
          amount?: number;
        };

        const breakdown =
          Array.isArray(entry.breakdown) && entry.breakdown.length > 0
            ? entry.breakdown
            : [
                {
                  category: entry.category ?? BUNDLED_CATEGORY,
                  amount: typeof entry.amount === 'number' ? entry.amount : 0,
                },
              ];

        const totalAmount =
          typeof entry.totalAmount === 'number'
            ? entry.totalAmount
            : breakdown.reduce((sum, p) => sum + (p.amount || 0), 0);

        entries.push({
          id: entry.id ?? `FEA-${Math.random().toString().slice(2, 8)}`,
          categories: entry.categories ?? breakdown.map((b) => b.category),
          breakdown,
          totalAmount,
          currency: entry.currency === 'ZAR' ? 'ZAR' : 'SZL',
          method: entry.method ?? 'Mobile Money',
          referenceNote: entry.referenceNote,
          createdAt: entry.createdAt ?? '',
          memberEmail,
        });
      });
    } catch {
      // Skip malformed entries
    }
  }

  return entries.sort((a, b) => (b.id > a.id ? 1 : -1));
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentMember,
  announcements,
  onAddAnnouncement,
  onDeleteAnnouncement,
  events,
  onAddEvent,
  onDeleteEvent,
  mediaItems,
  onAddMedia,
  onDeleteMedia,
}) => {
  const [activeSection, setActiveSection] = useState<'treasury' | 'content'>('treasury');
  const [contentTab, setContentTab] = useState<'announcements' | 'events' | 'media'>('announcements');
  const [search, setSearch] = useState('');

  // Announcement form state
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementBody, setAnnouncementBody] = useState('');

  // Event form state
  const [eventTitle, setEventTitle] = useState('');
  const [eventMonth, setEventMonth] = useState('JAN');
  const [eventDay, setEventDay] = useState('15');
  const [eventLocation, setEventLocation] = useState('FEA Gundvwini Sanctuary');
  const [eventTime, setEventTime] = useState('09:30 SAST');
  const [eventDescription, setEventDescription] = useState('');

  // Media form state
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaCategory, setMediaCategory] = useState('Sunday Word');
  const [mediaDateLabel, setMediaDateLabel] = useState('December 2026');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaSummary, setMediaSummary] = useState('');

  const allOfferings = useMemo(() => loadAllOfferings(), [currentMember]);

  const filteredOfferings = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allOfferings;
    return allOfferings.filter(
      (o) =>
        o.memberEmail.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q) ||
        o.method.toLowerCase().includes(q) ||
        o.breakdown.some((b) => b.category.toLowerCase().includes(q))
    );
  }, [allOfferings, search]);

  const stats = useMemo(() => {
    const totalAmount = allOfferings.reduce((sum, o) => sum + o.totalAmount, 0);
    const uniqueMembers = new Set(allOfferings.map((o) => o.memberEmail)).size;
    const byCategory = new Map<string, number>();

    allOfferings.forEach((o) => {
      o.breakdown.forEach((part) => {
        byCategory.set(
          part.category,
          (byCategory.get(part.category) ?? 0) + (part.amount || 0)
        );
      });
    });

    return {
      totalAmount,
      count: allOfferings.length,
      uniqueMembers,
      byCategory: Array.from(byCategory.entries()).sort((a, b) => b[1] - a[1]),
    };
  }, [allOfferings]);

  if (!currentMember || currentMember.role !== 'admin') {
    return null;
  }

  const handlePublishAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementTitle.trim() || !announcementBody.trim()) return;
    onAddAnnouncement(announcementTitle.trim(), announcementBody.trim());
    setAnnouncementTitle('');
    setAnnouncementBody('');
  };

  const handlePublishEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim() || !eventDescription.trim()) return;
    onAddEvent({
      title: eventTitle.trim(),
      month: eventMonth.trim().toUpperCase() || 'TBD',
      day: eventDay.trim() || '01',
      location: eventLocation.trim() || 'FEA Gundvwini',
      time: eventTime.trim() || 'TBD',
      description: eventDescription.trim(),
    });
    setEventTitle('');
    setEventDescription('');
  };

  const handlePublishMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaTitle.trim() || !mediaSummary.trim()) return;
    onAddMedia({
      title: mediaTitle.trim(),
      speakerOrCategory: mediaCategory.trim() || 'Sermon',
      dateLabel: mediaDateLabel.trim() || new Date().toLocaleDateString(),
      mediaUrl: mediaUrl.trim() || undefined,
      summary: mediaSummary.trim(),
    });
    setMediaTitle('');
    setMediaUrl('');
    setMediaSummary('');
  };

  return (
    <section id="admin" className="bg-[#0d0d0d] text-white py-20 border-t border-[#c81010]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#c81010] mb-2">
              <ShieldAlert className="w-4 h-4" />
              Admin Console
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              {activeSection === 'treasury'
                ? 'FEA Gundvwini Treasury Overview'
                : 'Site Content Manager'}
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              {activeSection === 'treasury'
                ? 'Viewing local offerings across all registered brethren accounts.'
                : 'Publish and manage announcements, upcoming events, and media for all users.'}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 bg-[#c81010]/15 border border-[#c81010]/40 text-[#ff6b6b] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full self-start">
            Role: Admin
          </span>
        </div>

        {/* Top-Level Section Switcher */}
        <div className="inline-flex bg-[#181818] border border-white/10 rounded-xl p-1 gap-1">
          <button
            type="button"
            onClick={() => setActiveSection('treasury')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeSection === 'treasury'
                ? 'bg-[#c81010] text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Wallet className="w-4 h-4" />
            Treasury
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('content')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeSection === 'content'
                ? 'bg-[#c81010] text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            Site Content
          </button>
        </div>

        {/* TREASURY VIEW */}
        {activeSection === 'treasury' && (
          <div className="space-y-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-[#181818] border border-white/10 rounded-xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#c81010]/15 text-[#c81010] flex items-center justify-center">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400">
                    Total Recorded
                  </p>
                  <p className="text-xl font-bold font-mono text-emerald-400">
                    SZL {stats.totalAmount.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="bg-[#181818] border border-white/10 rounded-xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#c81010]/15 text-[#c81010] flex items-center justify-center">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400">
                    Transactions
                  </p>
                  <p className="text-xl font-bold text-white">{stats.count}</p>
                </div>
              </div>

              <div className="bg-[#181818] border border-white/10 rounded-xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#c81010]/15 text-[#c81010] flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400">
                    Contributors
                  </p>
                  <p className="text-xl font-bold text-white">{stats.uniqueMembers}</p>
                </div>
              </div>
            </div>

            {/* Category Rollup */}
            <div className="bg-[#181818] border border-white/10 rounded-xl p-6">
              <h3 className="font-bold text-sm uppercase tracking-wider mb-4">
                Allocation Totals by Category
              </h3>
              {stats.byCategory.length === 0 ? (
                <p className="text-xs text-gray-400">No offerings recorded yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  {stats.byCategory.map(([category, amount]) => (
                    <div
                      key={category}
                      className="flex items-center justify-between bg-[#111111] border border-white/5 rounded-lg px-4 py-3"
                    >
                      <span className="text-gray-200 truncate pr-2">{category}</span>
                      <span className="font-mono font-bold text-emerald-400 shrink-0">
                        SZL {amount.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Ledger Table */}
            <div className="bg-[#181818] border border-white/10 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="font-bold text-sm uppercase tracking-wider">
                  All Member Offerings
                </h3>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search email, ref, or category..."
                    className="w-full bg-[#111111] border border-white/15 rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#c81010]"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-white/10 text-gray-400 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 pr-4">Ref</th>
                      <th className="py-3 pr-4">Member</th>
                      <th className="py-3 pr-4">Type</th>
                      <th className="py-3 pr-4">Method</th>
                      <th className="py-3 pr-4 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredOfferings.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-gray-500">
                          No matching offering records found.
                        </td>
                      </tr>
                    ) : (
                      filteredOfferings.map((o) => {
                        const isBundled = o.categories?.includes(BUNDLED_CATEGORY);
                        return (
                          <tr key={`${o.memberEmail}-${o.id}`} className="hover:bg-white/[0.02]">
                            <td className="py-3 pr-4 font-mono text-gray-300">#{o.id}</td>
                            <td className="py-3 pr-4 text-white">{o.memberEmail}</td>
                            <td className="py-3 pr-4 text-gray-300">
                              {isBundled
                                ? `Bundled (${o.breakdown.length} split)`
                                : o.breakdown.length > 1
                                  ? `Multi (${o.breakdown.length} split)`
                                  : o.breakdown[0]?.category}
                            </td>
                            <td className="py-3 pr-4 text-gray-400">{o.method}</td>
                            <td className="py-3 text-right font-mono font-bold text-emerald-400">
                              {o.currency} {o.totalAmount.toFixed(2)}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SITE CONTENT MANAGER VIEW */}
        {activeSection === 'content' && (
          <div className="bg-[#181818] border border-white/10 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-[#c81010]" />
                <h3 className="font-bold text-sm uppercase tracking-wider">Manage Content</h3>
              </div>
              <div className="flex gap-2 text-xs">
                {(['announcements', 'events', 'media'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setContentTab(tab)}
                    className={`px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider cursor-pointer ${
                      contentTab === tab
                        ? 'bg-[#c81010] text-white'
                        : 'bg-[#111111] text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {contentTab === 'announcements' && (
              <>
                <form onSubmit={handlePublishAnnouncement} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      required
                      type="text"
                      value={announcementTitle}
                      onChange={(e) => setAnnouncementTitle(e.target.value)}
                      placeholder="Announcement title"
                      className="bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      required
                      type="text"
                      value={announcementBody}
                      onChange={(e) => setAnnouncementBody(e.target.value)}
                      placeholder="Announcement message for all users..."
                      className="md:col-span-2 bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Publish Announcement
                  </button>
                </form>

                <ul className="space-y-2 max-h-64 overflow-y-auto pr-1 border-t border-white/10 pt-4">
                  {announcements.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 bg-[#111111] border border-white/5 rounded-lg px-4 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-white truncate">{item.title}</p>
                        <p className="text-[11px] text-gray-400 truncate">{item.body}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteAnnouncement(item.id)}
                        className="text-gray-500 hover:text-[#ff6b6b] p-1 cursor-pointer"
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {contentTab === 'events' && (
              <>
                <form onSubmit={handlePublishEvent} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <input
                      required
                      type="text"
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                      placeholder="Event title"
                      className="lg:col-span-2 bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      required
                      type="text"
                      maxLength={3}
                      value={eventMonth}
                      onChange={(e) => setEventMonth(e.target.value)}
                      placeholder="Month (e.g. JAN)"
                      className="bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      required
                      type="text"
                      maxLength={2}
                      value={eventDay}
                      onChange={(e) => setEventDay(e.target.value)}
                      placeholder="Day (e.g. 15)"
                      className="bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      required
                      type="text"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="Location"
                      className="lg:col-span-2 bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      required
                      type="text"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      placeholder="Time"
                      className="lg:col-span-2 bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      required
                      type="text"
                      value={eventDescription}
                      onChange={(e) => setEventDescription(e.target.value)}
                      placeholder="Event description..."
                      className="sm:col-span-2 lg:col-span-4 bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Event
                  </button>
                </form>

                <ul className="space-y-2 max-h-64 overflow-y-auto pr-1 border-t border-white/10 pt-4">
                  {events.map((ev) => (
                    <li
                      key={ev.id}
                      className="flex items-start justify-between gap-3 bg-[#111111] border border-white/5 rounded-lg px-4 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-white truncate">
                          {ev.month} {ev.day} — {ev.title}
                        </p>
                        <p className="text-[11px] text-gray-400 truncate">
                          {ev.location} · {ev.time}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteEvent(ev.id)}
                        className="text-gray-500 hover:text-[#ff6b6b] p-1 cursor-pointer"
                        aria-label={`Delete ${ev.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {contentTab === 'media' && (
              <>
                <form onSubmit={handlePublishMedia} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <input
                      required
                      type="text"
                      value={mediaTitle}
                      onChange={(e) => setMediaTitle(e.target.value)}
                      placeholder="Sermon or media title"
                      className="lg:col-span-2 bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      required
                      type="text"
                      value={mediaCategory}
                      onChange={(e) => setMediaCategory(e.target.value)}
                      placeholder="Speaker / Category"
                      className="bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      required
                      type="text"
                      value={mediaDateLabel}
                      onChange={(e) => setMediaDateLabel(e.target.value)}
                      placeholder="Date label"
                      className="bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      type="url"
                      value={mediaUrl}
                      onChange={(e) => setMediaUrl(e.target.value)}
                      placeholder="Optional video/stream URL (https://...)"
                      className="sm:col-span-2 bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                    <input
                      required
                      type="text"
                      value={mediaSummary}
                      onChange={(e) => setMediaSummary(e.target.value)}
                      placeholder="Short summary..."
                      className="sm:col-span-2 bg-[#111111] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#c81010]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Media Item
                  </button>
                </form>

                <ul className="space-y-2 max-h-64 overflow-y-auto pr-1 border-t border-white/10 pt-4">
                  {mediaItems.map((m) => (
                    <li
                      key={m.id}
                      className="flex items-start justify-between gap-3 bg-[#111111] border border-white/5 rounded-lg px-4 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-white truncate">{m.title}</p>
                        <p className="text-[11px] text-gray-400 truncate">
                          {m.speakerOrCategory} · {m.dateLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteMedia(m.id)}
                        className="text-gray-500 hover:text-[#ff6b6b] p-1 cursor-pointer"
                        aria-label={`Delete ${m.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};