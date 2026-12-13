import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  Layers3,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { BHANDARS, type BhandarItem } from '../data/sevagrahaData';
import type { WingFilter } from './three/SevagrahaUniverseCanvas';

interface Props {
  selectedBhandar: BhandarItem;
  onSelectBhandar: (item: BhandarItem) => void;
  wingFilter: WingFilter;
  onChangeWingFilter: (filter: WingFilter) => void;
}

export const BhandarExplorerSection: React.FC<Props> = ({
  selectedBhandar,
  onSelectBhandar,
  wingFilter,
  onChangeWingFilter,
}) => {
  const [tierPreview, setTierPreview] = useState<'listed' | 'certified'>('certified');

  const filtered = BHANDARS.filter((b) => {
    if (wingFilter === 'all') return true;
    return b.wing === 'both' || b.wing === wingFilter;
  });

  return (
    <section id="bhandars" className="relative py-24 px-4 sm:px-6 bg-slate-950/40 border-y border-slate-800/60">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-tech uppercase tracking-widest mb-3">
              <Layers3 className="w-3.5 h-3.5" />
              12 Themed Repositories (Sections G – R)
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              The Twelve{' '}
              <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">
                Bhandars
              </span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
              Every product, service, scheme, community, and volunteering initiative resides in its
              dedicated Bhandar — synced directly with the 3D Constellation above.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All 12 Bhandars' },
                { id: 'sevartha', label: 'Sevartha (CIISR)' },
                { id: 'lokartha', label: 'Lokartha (C-Commerce)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeWingFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  wingFilter === tab.id
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 12 Bhandar Selector Grid + Detailed Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Crystal Selector Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
            {filtered.map((item) => {
              const isSelected = item.id === selectedBhandar.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectBhandar(item)}
                  style={{
                    borderColor: isSelected ? item.color : undefined,
                    boxShadow: isSelected ? `0 0 28px ${item.glowColor}` : undefined,
                  }}
                  className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900/95 translate-y-[-2px]'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-600 hover:bg-slate-900/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[10px] font-tech text-slate-400">
                      Sec. {item.section}
                    </span>
                  </div>
                  <div className="font-display font-bold text-sm text-white leading-tight">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                    {item.sanskritSub} • {item.englishTitle.split(',')[0]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Deep Dive Panel */}
          <div
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border"
            style={{ borderColor: `${selectedBhandar.color}55` }}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-tech uppercase font-semibold"
                    style={{
                      backgroundColor: `${selectedBhandar.color}22`,
                      color: selectedBhandar.color,
                      border: `1px solid ${selectedBhandar.color}55`,
                    }}
                  >
                    Section {selectedBhandar.section} • {selectedBhandar.sanskritSub}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-slate-800 text-slate-300 border border-slate-700">
                    {selectedBhandar.tierRule}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {selectedBhandar.name}
                </h3>
                <p className="text-sm text-slate-400 mt-0.5">{selectedBhandar.englishTitle}</p>
              </div>

              {/* Listed vs Sevagraha Certified Preview Toggle */}
              <div className="flex flex-col items-end gap-1.5">
                <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setTierPreview('listed')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
                      tierPreview === 'listed'
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Listed Tier
                  </button>
                  <button
                    type="button"
                    onClick={() => setTierPreview('certified')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1 cursor-pointer ${
                      tierPreview === 'certified'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Award className="w-3 h-3" />
                    Sevagraha Certified
                  </button>
                </div>
              </div>
            </div>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed my-5">
              {selectedBhandar.summary}
            </p>

            {/* Sample Offer / Require Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <div className="p-3.5 rounded-xl bg-teal-950/25 border border-teal-500/25">
                <div className="text-[10px] font-tech uppercase tracking-wider text-teal-300 mb-1">
                  Sample Offer (Output)
                </div>
                <div className="text-xs sm:text-sm text-slate-100 font-medium">
                  {selectedBhandar.sampleOffer}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-sky-950/25 border border-sky-500/25">
                <div className="text-[10px] font-tech uppercase tracking-wider text-sky-300 mb-1">
                  Sample Require (Input)
                </div>
                <div className="text-xs sm:text-sm text-slate-100 font-medium">
                  {selectedBhandar.sampleRequire}
                </div>
              </div>
            </div>

            {/* Highlights & Safeguards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <div>
                <h4 className="text-xs font-tech uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Core Capabilities
                </h4>
                <ul className="space-y-2">
                  {selectedBhandar.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-tech uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                  Statutory Safeguards
                </h4>
                <ul className="space-y-2">
                  {selectedBhandar.safeguards.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-2" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Integrations & Certification Disclaimer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-slate-400 mr-1 flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" /> Integrations:
                </span>
                {selectedBhandar.integrations.map((intg) => (
                  <span
                    key={intg}
                    className="px-2 py-0.5 rounded-md text-[11px] bg-slate-800/90 text-cyan-200 border border-slate-700"
                  >
                    {intg}
                  </span>
                ))}
              </div>
            </div>

            {tierPreview === 'certified' && (
              <div className="mt-4 p-3 rounded-xl bg-amber-950/20 border border-amber-500/25 text-[11px] text-amber-200/90">
                <strong>Sevagraha Certified (Section AN):</strong>{' '}
                {selectedBhandar.id === 'nyaya'
                  ? 'Note: Advocates under Nyaya Bhandar are exempt from certification badges, ratings, and platform fees per Bar Council of India rules (O6, AN10).'
                  : 'Granted free of charge by an independent Certification Officer (Level 2/3 verified, 4.0+ rating, 10+ completed bookings or third-party BIS/FSSAI/AGMARK/GI check, valid 12 months): "Sevagraha has verified the provider\'s identity and the documents listed. Sevagraha does not guarantee the outcome of the offering."'}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
