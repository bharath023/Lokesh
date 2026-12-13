import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Bot,
  Building2,
  Cpu,
  HeartHandshake,
  Layers,
  ShieldCheck,
  ShoppingBag,
  UserCheck,
  Users,
} from 'lucide-react';
import { DualEngineCanvas } from './three/DualEngineCanvas';

export const WorldFrameworkSection: React.FC = () => {
  const [activeWing, setActiveWing] = useState<'sevartha' | 'lokartha'>('sevartha');

  return (
    <section id="ontology" className="relative py-24 px-4 sm:px-6 overflow-hidden">
      {/* Ambient radial light */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-gradient-to-r from-teal-500/10 via-amber-500/10 to-sky-500/10 blur-3xl rounded-full" />

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-300 text-xs font-tech uppercase tracking-widest mb-4">
            <Layers className="w-3.5 h-3.5" />
            The 4ALL World Ontology
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Two Entities. Input &amp; Output.{' '}
            <span className="bg-gradient-to-r from-teal-300 via-amber-300 to-sky-400 bg-clip-text text-transparent">
              Infinite Solutions.
            </span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Every participant in society — from an individual citizen to a gram panchayat, an
            unregistered community, or a global corporation — both <strong>offers</strong> and{' '}
            <strong>requires</strong> products or services across Charity (
            <span className="text-teal-300 font-semibold">Sevartha</span>) and Commerce (
            <span className="text-sky-300 font-semibold">Lokartha</span>).
          </p>
        </div>

        {/* 3-Layer World Decomposition Pyramid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          <div className="glass-panel perspective-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-tech uppercase tracking-wider text-amber-300">
                Layer 01 • Root Entities
              </span>
              <Users className="w-5 h-5 text-amber-400" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-2">
              Individuals &amp; Institutions
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              The entire world maps into two root categories: <strong>Individuals</strong> (18+,
              plus Guardian-linked Supervised Minors) and <strong>Institutions</strong> — both
              registered organisations (NGOs, companies, schools, hospitals, government bodies) and
              unregistered <strong>Communities</strong>.
            </p>
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-200 border border-slate-700">
                Guest &amp; Member
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-200 border border-slate-700">
                Communities (Unregistered)
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-200 border border-slate-700">
                Institutions &amp; Govt
              </span>
            </div>
          </div>

          <div className="glass-panel perspective-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-tech uppercase tracking-wider text-cyan-300">
                Layer 02 • Input / Output
              </span>
              <ArrowLeftRight className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-2">
              Offer &#8596; Require (Product or Service)
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Every entity is simultaneously a <strong>Giver</strong> and a <strong>Taker</strong>.
              Offerings span <strong>Physical Goods</strong> (local pickup &amp; Phase 2 courier),{' '}
              <strong>Digital Goods</strong>, <strong>Licensed Products</strong>, and full{' '}
              <strong>Services</strong> — including end-to-end <strong>IT Services</strong>.
            </p>
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="px-2.5 py-1 rounded-lg bg-cyan-950/60 text-cyan-200 border border-cyan-500/30">
                Physical &amp; Digital Goods
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-cyan-950/60 text-cyan-200 border border-cyan-500/30">
                IT &amp; Field Services
              </span>
            </div>
          </div>

          <div className="glass-panel perspective-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-tech uppercase tracking-wider text-teal-300">
                Layer 03 • Dual Purpose
              </span>
              <HeartHandshake className="w-5 h-5 text-teal-400" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-2">
              Charity (Sevartha) or Commerce (Lokartha)
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Just as nature gives air and water freely while structured farming involves commerce,
              Sevagraha separates every exchange cleanly into <strong>CIISR (0% fee)</strong> and{' '}
              <strong>C-Commerce (Community Commerce)</strong>.
            </p>
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="px-2.5 py-1 rounded-lg bg-teal-950/60 text-teal-200 border border-teal-500/30">
                Sevartha • 0% Fee
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-sky-950/60 text-sky-200 border border-sky-500/30">
                Lokartha • Split Settlement
              </span>
            </div>
          </div>
        </div>

        {/* Interactive 3D Dual Engine + Bot/Human Buffer Showcase */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full rounded-2xl bg-slate-950/70 border border-slate-800/80 overflow-hidden relative">
              <DualEngineCanvas activeMode={activeWing} />
              <div className="absolute top-3 left-3 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveWing('sevartha')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeWing === 'sevartha'
                      ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/30'
                      : 'bg-slate-900/90 text-slate-300 border border-slate-700'
                  }`}
                >
                  Sevartha (CIISR)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveWing('lokartha')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeWing === 'lokartha'
                      ? 'bg-sky-400 text-slate-950 shadow-lg shadow-sky-400/30'
                      : 'bg-slate-900/90 text-slate-300 border border-slate-700'
                  }`}
                >
                  Lokartha (C-Commerce)
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {activeWing === 'sevartha' ? (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-tech uppercase tracking-widest text-teal-300">
                  <HeartHandshake className="w-4 h-4" />
                  Sevartha • Community, Institution &amp; Individual Social Responsibility (CIISR)
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Instant Charity Visibility — Zero Platform Fee
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Anyone — not just corporations — can contribute money, kind, space, or time to
                  schools, temples, lakes, roads, water treatment plants, forests, and graveyards.
                  Within seconds of giving, the contribution appears on the app &amp; portal with
                  optional donor photo proof and verified CIISR certificates.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-teal-950/30 border border-teal-500/25">
                    <div className="text-xs font-semibold text-teal-300 mb-1">
                      Free, In-Kind &amp; Volunteering
                    </div>
                    <p className="text-xs text-slate-300">
                      Every non-commercial exchange is logged on the public CIISR recognition ledger
                      with dual-party confirmation.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-amber-950/25 border border-amber-500/25">
                    <div className="text-xs font-semibold text-amber-300 mb-1">
                      Complements Government &amp; Fills Gaps
                    </div>
                    <p className="text-xs text-slate-300">
                      Collaborates with government bodies and NGOs — and steps in wherever no
                      institution is serving a local need.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-tech uppercase tracking-widest text-sky-300">
                  <ShoppingBag className="w-4 h-4" />
                  Lokartha • Community Commerce (C-Commerce)
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Products, Local Services &amp; Full-Spectrum IT Services
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Unlike conventional marketplaces that only sell physical goods,{' '}
                  <strong>Lokartha</strong> enables commerce in physical, digital, and licensed
                  products <em>plus</em> services — including <strong>IT Services</strong> from
                  solo rural/urban freelancers right up to global enterprises, with RBI-authorised
                  split settlement.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-xl bg-sky-950/30 border border-sky-500/25 flex gap-2.5">
                    <Cpu className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-sky-200 mb-0.5">
                        Solo Freelancer to Enterprise IT
                      </div>
                      <p className="text-xs text-slate-300">
                        Milestone-based contracts, GST invoicing, and transparent platform fees
                        disclosed before listing.
                      </p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/25 flex gap-2.5">
                    <Building2 className="w-4 h-4 text-indigo-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-indigo-200 mb-0.5">
                        Zero Inventory Marketplace
                      </div>
                      <p className="text-xs text-slate-300">
                        FDI &amp; E-Commerce Rules compliant: Sevagraha never owns or prices
                        inventory.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Dual-Layer Bot + Human Trust Buffer */}
            <div className="rounded-2xl bg-slate-900/75 border border-amber-400/25 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex items-center gap-2 shrink-0">
                <span className="p-2 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-400/30">
                  <Bot className="w-4 h-4" />
                </span>
                <span className="text-slate-500 font-bold">+</span>
                <span className="p-2 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                  <UserCheck className="w-4 h-4" />
                </span>
              </div>
              <div className="text-xs sm:text-sm text-slate-300">
                <span className="font-semibold text-amber-200 flex items-center gap-1.5 mb-0.5">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  Pre-Publish Dual Trust Buffer (Bot AI + Human Scrutineer)
                </span>
                Unlike open social feeds that only delete blatantly abusive posts after damage is
                done, Sevagraha screens listings and posts through an automated Bot layer + Human
                reviewers so users can trust every offering without blinking.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
