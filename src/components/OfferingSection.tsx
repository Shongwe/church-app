import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Coins,
  HeartHandshake,
  History,
  Lock,
  ShieldCheck,
  Split,
} from 'lucide-react';
import type {
  Member,
  OfferingAllocation,
  OfferingCategory,
  OfferingRecord,
} from '../types';

interface OfferingSectionProps {
  currentMember: Member | null;
  onOpenAuth: () => void;
}

const BUNDLED_CATEGORY: OfferingCategory = 'Monthly Bundled Offering';

const OFFERING_CATEGORIES: { id: OfferingCategory; code: string; hint: string }[] = [
  { id: 'Monthly Bundled Offering', code: '01', hint: 'Equal split across all 11 offerings' },
  { id: 'Tithe', code: '02', hint: 'Tenth of income (Malachi 3:10)' },
  { id: 'Free Will', code: '03', hint: 'Spontaneous thanksgiving gift' },
  { id: 'Bible College Offering', code: '04', hint: 'Training ministers & leaders' },
  { id: 'Goshen Offering', code: '05', hint: 'Convention & regional gathering' },
  { id: 'Children Ministry', code: '06', hint: 'Sunday school & youth resources' },
  { id: 'Fathers Ministry', code: '07', hint: 'Men & fathers fellowship support' },
  { id: 'Ladies Ministry', code: '08', hint: 'Women’s fellowship & outreach' },
  { id: 'Gentlemen Ministry', code: '09', hint: 'Young men & gentlemen discipleship' },
  { id: 'Direct Project Offering', code: '10', hint: 'Sanctuary & building projects' },
  { id: 'Pastors Offering', code: '11', hint: 'Appreciation & pastoral care' },
];

const ALL_OFFERING_CATEGORIES: OfferingCategory[] = OFFERING_CATEGORIES.map(
  (item) => item.id
);

const QUICK_AMOUNTS = [50, 100, 250, 500, 1000];

function getBreakdownCategories(
  selectedCategories: OfferingCategory[]
): OfferingCategory[] {
  if (selectedCategories.includes(BUNDLED_CATEGORY)) {
    return ALL_OFFERING_CATEGORIES;
  }
  return selectedCategories;
}

function calculateEqualBreakdown(
  categories: OfferingCategory[],
  totalAmount: number
): OfferingAllocation[] {
  const count = categories.length;
  if (count === 0) return [];

  const totalCents = Math.round(totalAmount * 100);
  const baseCents = Math.floor(totalCents / count);
  const remainderCents = totalCents - baseCents * count;

  return categories.map((category, index) => {
    const cents = baseCents + (index < remainderCents ? 1 : 0);
    return {
      category,
      amount: cents / 100,
    };
  });
}

function normalizeHistory(raw: unknown): OfferingRecord[] {
  if (!Array.isArray(raw)) return [];

  return raw.map((item) => {
    const entry = item as Partial<OfferingRecord> & {
      category?: OfferingCategory;
      amount?: number;
    };

    if (Array.isArray(entry.breakdown) && entry.breakdown.length > 0) {
      const normalizedBreakdown = entry.breakdown.map((part) => ({
        category: part.category,
        amount: typeof part.amount === 'number' ? part.amount : 0,
      }));
      const computedTotal = normalizedBreakdown.reduce((sum, part) => sum + part.amount, 0);

      return {
        id: entry.id ?? `FEA-${Date.now().toString().slice(-6)}`,
        categories: entry.categories ?? normalizedBreakdown.map((part) => part.category),
        breakdown: normalizedBreakdown,
        totalAmount: typeof entry.totalAmount === 'number' ? entry.totalAmount : computedTotal,
        currency: entry.currency === 'ZAR' ? 'ZAR' : 'SZL',
        method: entry.method ?? 'Mobile Money',
        referenceNote: entry.referenceNote,
        createdAt: entry.createdAt ?? new Date().toLocaleString(),
      };
    }

    const fallbackCategory: OfferingCategory = entry.category ?? BUNDLED_CATEGORY;
    const fallbackAmount = typeof entry.amount === 'number' ? entry.amount : 0;
    const breakdownCategories = getBreakdownCategories([fallbackCategory]);
    const fallbackBreakdown =
      fallbackCategory === BUNDLED_CATEGORY
        ? calculateEqualBreakdown(breakdownCategories, fallbackAmount)
        : [{ category: fallbackCategory, amount: fallbackAmount }];

    return {
      id: entry.id ?? `FEA-${Date.now().toString().slice(-6)}`,
      categories: [fallbackCategory],
      breakdown: fallbackBreakdown,
      totalAmount: fallbackAmount,
      currency: entry.currency === 'ZAR' ? 'ZAR' : 'SZL',
      method: entry.method ?? 'Mobile Money',
      referenceNote: entry.referenceNote,
      createdAt: entry.createdAt ?? new Date().toLocaleString(),
    };
  });
}

export const OfferingSection: React.FC<OfferingSectionProps> = ({
  currentMember,
  onOpenAuth,
}) => {
  const [selectedCategories, setSelectedCategories] = useState<OfferingCategory[]>([
    BUNDLED_CATEGORY,
  ]);
  const [amount, setAmount] = useState<string>('250');
  const [currency, setCurrency] = useState<'SZL' | 'ZAR'>('SZL');
  const [method, setMethod] = useState<'Mobile Money' | 'EFT / Bank Transfer' | 'Card'>(
    'Mobile Money'
  );
  const [referenceNote, setReferenceNote] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState<OfferingRecord | null>(null);

  const storageKey = useMemo(
    () => (currentMember ? `fea_offerings_${currentMember.email.toLowerCase()}` : null),
    [currentMember]
  );

  const [history, setHistory] = useState<OfferingRecord[]>(() => {
    if (!currentMember) return [];
    const saved = localStorage.getItem(
      `fea_offerings_${currentMember.email.toLowerCase()}`
    );
    if (!saved) return [];
    try {
      return normalizeHistory(JSON.parse(saved));
    } catch {
      return [];
    }
  });

  if (!currentMember) {
    return null;
  }

  const isBundledSelected = selectedCategories.includes(BUNDLED_CATEGORY);
  const numericAmount = Math.max(0, Number(amount) || 0);
  const breakdownCategories = getBreakdownCategories(selectedCategories);
  const liveBreakdown = calculateEqualBreakdown(breakdownCategories, numericAmount);

  const toggleCategory = (category: OfferingCategory) => {
    setSubmittedReceipt(null);

    setSelectedCategories((prev) => {
      if (category === BUNDLED_CATEGORY) {
        return prev.length === 1 && prev[0] === BUNDLED_CATEGORY ? prev : [BUNDLED_CATEGORY];
      }

      const withoutBundled = prev.filter((item) => item !== BUNDLED_CATEGORY);
      if (withoutBundled.includes(category)) {
        if (withoutBundled.length === 1) return withoutBundled;
        return withoutBundled.filter((item) => item !== category);
      }

      return [...withoutBundled, category];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (numericAmount <= 0 || selectedCategories.length === 0) return;

    const breakdown = calculateEqualBreakdown(breakdownCategories, numericAmount);
    const record: OfferingRecord = {
      id: `FEA-${Date.now().toString().slice(-6)}`,
      categories: [...selectedCategories],
      breakdown,
      totalAmount: numericAmount,
      currency,
      method,
      referenceNote: referenceNote.trim() || undefined,
      createdAt: new Date().toLocaleString(),
    };

    const updated = [record, ...history];
    setHistory(updated);
    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    }
    setSubmittedReceipt(record);
    setReferenceNote('');
  };

  const symbol = currency === 'SZL' ? 'E' : 'R';

  return (
    <section id="offering" className="bg-[#141414] text-white py-20 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#c81010] mb-2">
              <HeartHandshake className="w-4 h-4" />
              Brethren Portal
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">Make an Offering</h2>
            <p className="text-sm text-gray-400 mt-1">
              Signed in as <span className="text-white font-semibold">{currentMember.fullName}</span>{' '}
              ({currentMember.email})
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-gray-300 bg-white/5 border border-white/10 rounded-full px-4 py-2 self-start md:self-auto">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Member Giving Enabled
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Columns: Multi-select Categories + Equal Split Breakdown + Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-[#1c1c1c] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6"
          >
            {/* Step 1: Categories */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">
                  1. Select Offering Type(s)
                </label>
                <span className="text-[11px] text-gray-400">
                  {isBundledSelected
                    ? `Bundled mode · equal split across all ${ALL_OFFERING_CATEGORIES.length} offerings`
                    : `${selectedCategories.length} selected · equal split`}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                {OFFERING_CATEGORIES.map((item) => {
                  const active = selectedCategories.includes(item.id);
                  const isBundled = item.id === BUNDLED_CATEGORY;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleCategory(item.id)}
                      className={`text-left p-3 rounded-lg border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#c81010]/15 border-[#c81010] text-white shadow-sm'
                          : 'bg-[#141414] border-white/10 text-gray-300 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold text-[#c81010]">
                          #{item.code}
                        </span>
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            active
                              ? 'bg-[#c81010] border-[#c81010] text-white'
                              : 'border-white/25 text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      </div>
                      <p className="text-xs font-bold leading-snug">{item.id}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-1">
                        {isBundled ? 'Standalone · splits across all 11' : item.hint}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Currency & Amount */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                  Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as 'SZL' | 'ZAR')}
                  className="w-full bg-[#141414] border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#c81010]"
                >
                  <option value="SZL">SZL (Eswatini Lilangeni)</option>
                  <option value="ZAR">ZAR (South African Rand)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                  Total Amount
                </label>
                <div className="relative">
                  <Coins className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter total amount"
                    className="w-full bg-[#141414] border border-white/15 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#c81010]"
                  />
                </div>
                <div className="flex flex-wrap gap-2 mt-2.5">
                  {QUICK_AMOUNTS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(String(preset))}
                      className={`px-3 py-1 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                        Number(amount) === preset
                          ? 'bg-white text-[#141414] border-white'
                          : 'bg-transparent text-gray-300 border-white/15 hover:border-white/40'
                      }`}
                    >
                      {symbol}
                      {preset.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Breakdown Preview */}
            {liveBreakdown.length > 0 && (
              <div className="bg-[#141414] border border-white/10 rounded-lg p-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-300">
                    <Split className="w-3.5 h-3.5 text-[#c81010]" />
                    {isBundledSelected
                      ? `Bundled Allocation Breakdown (${liveBreakdown.length} Offerings)`
                      : 'Allocation Breakdown'}
                  </span>
                  <span className="text-xs font-mono text-gray-400">
                    Total: {currency} {numericAmount.toFixed(2)}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {liveBreakdown.map((row) => (
                    <div
                      key={row.category}
                      className="flex items-center justify-between bg-[#1c1c1c] border border-white/5 rounded px-3 py-2"
                    >
                      <span className="text-gray-200 truncate pr-2">{row.category}</span>
                      <span className="font-mono font-semibold text-emerald-400 shrink-0">
                        {currency} {row.amount.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Method & Optional Note */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                  Payment Method
                </label>
                <select
                  value={method}
                  onChange={(e) =>
                    setMethod(
                      e.target.value as 'Mobile Money' | 'EFT / Bank Transfer' | 'Card'
                    )
                  }
                  className="w-full bg-[#141414] border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#c81010]"
                >
                  <option value="Mobile Money">Mobile Money (MTN MoMo / Instacash)</option>
                  <option value="EFT / Bank Transfer">EFT / Bank Transfer</option>
                  <option value="Card">Debit / Credit Card</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                  Reference / Note (Optional)
                </label>
                <input
                  type="text"
                  value={referenceNote}
                  onChange={(e) => setReferenceNote(e.target.value)}
                  placeholder="e.g. December pledge or family name"
                  className="w-full bg-[#141414] border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#c81010]"
                />
              </div>
            </div>

            {/* Confirmation Banner */}
            {submittedReceipt && (
              <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-lg p-4 flex items-start gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-emerald-200">
                    Offering Recorded — Ref #{submittedReceipt.id}
                  </p>
                  <p className="text-xs text-emerald-100/80 mt-0.5">
                    {submittedReceipt.currency} {submittedReceipt.totalAmount.toFixed(2)} split across{' '}
                    {(submittedReceipt.breakdown ?? []).length}{' '}
                    {(submittedReceipt.breakdown ?? []).length === 1 ? 'offering' : 'offerings'} via{' '}
                    {submittedReceipt.method}.
                  </p>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#c81010] hover:bg-[#a50d0d] text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-lg transition-colors cursor-pointer"
            >
              {isBundledSelected
                ? `Submit Bundled Offering (${ALL_OFFERING_CATEGORIES.length} split)`
                : selectedCategories.length > 1
                  ? `Submit Multi-Offering (${selectedCategories.length} split)`
                  : `Submit ${selectedCategories[0]}`}
            </button>
          </form>

          {/* Right Column: Recent Multi-Offerings + Breakdown */}
       {/* Right Column: Recent Multi-Offerings + Breakdown */}
          <aside className="bg-[#1c1c1c] border border-white/10 rounded-xl p-6 flex flex-col lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)]">
            <div className="flex items-center justify-between gap-2 mb-4 shrink-0">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-[#c81010]" />
                <h3 className="font-bold text-sm uppercase tracking-wider">Recent Offerings</h3>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-gray-400">
                Multi-Offering Log
              </span>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto pr-2 [scrollbar-gutter:stable] [scrollbar-width:thin] [scrollbar-color:#3a3a3a_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20 hover:[&::-webkit-scrollbar-thumb]:bg-white/35">
              {history.length === 0 ? (
                <p className="text-xs text-gray-400 leading-relaxed">
                  No offerings recorded yet for this account. Select Monthly Bundled Offering (splits
                  across all 11 offerings) or choose multiple specific offerings to see the
                  breakdown here.
                </p>
              ) : (
                <ul className="space-y-3">
                  {history.map((entry) => {
                    const breakdown = entry.breakdown ?? [];
                    const totalAmount =
                      typeof entry.totalAmount === 'number'
                        ? entry.totalAmount
                        : breakdown.reduce((sum, part) => sum + part.amount, 0);
                    const isBundledEntry = entry.categories?.includes(BUNDLED_CATEGORY);
                    const isMulti = breakdown.length > 1;

                    return (
                      <li
                        key={entry.id}
                        className="bg-[#141414] border border-white/10 rounded-lg p-3.5 text-xs space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#c81010]/20 text-[#ff6b6b] mb-1">
                              {isBundledEntry
                                ? `Bundled (${breakdown.length} Split)`
                                : isMulti
                                  ? `Multi-Offering (${breakdown.length})`
                                  : 'Single Offering'}
                            </span>
                            <p className="font-bold text-white">
                              {isBundledEntry
                                ? BUNDLED_CATEGORY
                                : isMulti
                                  ? `${breakdown.length} Selected Offerings`
                                  : breakdown[0]?.category ?? BUNDLED_CATEGORY}
                            </p>
                          </div>
                          <span className="font-mono font-bold text-emerald-400 shrink-0">
                            {entry.currency} {totalAmount.toFixed(2)}
                          </span>
                        </div>

                        {/* Breakdown list */}
                        <div className="border-t border-white/10 pt-2 space-y-1">
                          {breakdown.map((part) => (
                            <div
                              key={part.category}
                              className="flex items-center justify-between text-[11px] text-gray-300"
                            >
                              <span className="truncate pr-2">• {part.category}</span>
                              <span className="font-mono text-gray-200 shrink-0">
                                {entry.currency} {part.amount.toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-gray-400 pt-0.5">
                          <span>{entry.method}</span>
                          <span>#{entry.id}</span>
                        </div>

                        {entry.referenceNote && (
                          <p className="text-[11px] text-gray-500 italic truncate">
                            {entry.referenceNote}
                          </p>
                        )}
                        <p className="text-[10px] text-gray-500">{entry.createdAt}</p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400 shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#c81010]" />
                Member session active
              </span>
              <button
                type="button"
                onClick={onOpenAuth}
                className="text-white hover:text-[#c81010] underline cursor-pointer"
              >
                Switch account
              </button>
            </div>
          </aside>
                  
        </div>
      </div>
    </section>
  );
};