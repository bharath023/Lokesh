import React from 'react';
import {
  Baby,
  Ban,
  Gavel,
  Landmark,
  Lock,
  Rocket,
  Scale,
  ShieldCheck,
  UserCheck2,
} from 'lucide-react';

export const TrustGovernanceSection: React.FC = () => {
  return (
    <section
      id="governance"
      className="relative py-24 px-4 sm:px-6 bg-gradient-to-b from-[#040711] via-[#070d1e] to-[#040711] border-t border-slate-800/60"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/25 text-teal-300 text-xs font-tech uppercase tracking-widest mb-4">
            <Scale className="w-3.5 h-3.5" />
            Governance, Judicial Oversight &amp; Statutory Compliance
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
            Built for{' '}
            <span className="bg-gradient-to-r from-teal-300 via-amber-300 to-rose-300 bg-clip-text text-transparent">
              Unshakeable Public Trust
            </span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg">
            Zero-conflict charity outflows, three-tier DigiLocker verification, child safety, India
            data residency, and phased roll-out engineered without database migration.
          </p>
        </div>

        {/* Sevartha Judicial Outflow Governance Highlight */}
        <div className="glass-panel-gold rounded-3xl p-6 sm:p-8 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-tech uppercase tracking-wider text-amber-300">
              <Gavel className="w-4 h-4" />
              Sevartha Checks &amp; Balances • Zero Insider Outflow
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Independent Judicial Outflow Panel
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              While Sevagraha&apos;s team raises awareness and connects donors to causes,{' '}
              <strong>founders and operational staff are never signatories to charity outflows</strong>.
              Every rupee spent under Sevartha undergoes scrutiny and release approval by an
              independent panel including{' '}
              <strong>retired High Court &amp; Supreme Court judges</strong> — completely
              ring-fenced from team salaries or private infrastructure.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-slate-950/75 border border-amber-400/25">
              <div className="text-2xl font-display font-bold text-amber-300">0%</div>
              <div className="text-xs text-slate-300 mt-1">
                Platform fee on all CIISR donations, volunteering &amp; free offerings
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/75 border border-teal-400/25">
              <div className="text-2xl font-display font-bold text-teal-300">&lt; 5s</div>
              <div className="text-xs text-slate-300 mt-1">
                Instant app &amp; portal visibility after a Sevartha contribution
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/75 border border-sky-400/25">
              <div className="text-2xl font-display font-bold text-sky-300">99.9%</div>
              <div className="text-xs text-slate-300 mt-1">
                Target uptime • &lt;3s 4G load • 15m RPO / 4h RTO
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/75 border border-purple-400/25">
              <div className="text-2xl font-display font-bold text-purple-300">2+</div>
              <div className="text-xs text-slate-300 mt-1">
                Super-Admins + separation of Reviewer, Certifier &amp; Auditor
              </div>
            </div>
          </div>
        </div>

        {/* 3 Verification Levels & Child Safety */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-10">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-tech uppercase text-cyan-300 mb-3">
              <UserCheck2 className="w-4 h-4" />
              3 Verification Levels (Section S7)
            </div>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-semibold text-white">Level 1 — Mobile OTP</div>
                <p className="text-slate-400 mt-0.5">
                  Browse, post, chat, vote, buy, avail services &amp; join communities. Aadhaar is
                  never stored.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-semibold text-amber-300">Level 2 — DigiLocker Identity</div>
                <p className="text-slate-400 mt-0.5">
                  Required to offer any product/service, become Admin or Guardian, create a
                  community, or launch initiatives.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-semibold text-teal-300">Level 3 — Regulated Credentials</div>
                <p className="text-slate-400 mt-0.5">
                  Mandatory for Health (NMC/AYUSH), Vet (VCI), Legal (BCI), Finance (SEBI),
                  Seeds/Fertilisers/Pesticides &amp; child-facing roles.
                </p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-tech uppercase text-pink-300 mb-3">
              <Baby className="w-4 h-4" />
              Guardians &amp; Supervised Minors (Section AO)
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <strong className="text-white">Under 13:</strong> Child profile inside a verified
                Level 2 Guardian&apos;s account (no independent login; tutoring/health bookings
                only).
              </li>
              <li className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <strong className="text-white">Ages 13 – 17 (Supervised Minor):</strong> Own login
                linked to Guardian. Zero payments, zero ads/profiling, DMs restricted to
                Guardian-approved contacts, youth polls only, auto-converts at 18 with fresh
                consent.
              </li>
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-tech uppercase text-rose-300 mb-3">
              <Ban className="w-4 h-4" />
              Prohibited vs. Restricted (Section AP)
            </div>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-rose-950/25 border border-rose-500/25">
                <div className="font-semibold text-rose-300 mb-1">Strictly Prohibited</div>
                <p className="text-slate-300">
                  Medicines, alcohol, tobacco, weapons, wildlife articles, hazardous chemicals,
                  counterfeit goods, P2P lending, chit funds &amp; collective investment schemes.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/25">
                <div className="font-semibold text-amber-300 mb-1">
                  Restricted (Level 3 + Certified Required)
                </div>
                <p className="text-slate-300">
                  Seeds, fertilisers, pesticides, health, veterinary, legal, financial &amp;
                  child-facing offerings.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Strip + Launch Phasing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-tech uppercase text-sky-300 mb-3">
              <Lock className="w-4 h-4" />
              Legal, Security &amp; Accessibility Stack (Sections AH – AJ)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300">
              <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
                <strong>DPDP Act 2023 &amp; Rules 2025:</strong> India DPO, DPIA, multilingual
                consent &amp; data stored strictly in India.
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
                <strong>IT Rules 2021 &amp; CERT-In:</strong> SSMI compliance, Grievance Officer,
                appeals &amp; India-hosted audit logs.
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
                <strong>RBI PA + GST + Income Tax:</strong> Split settlement, CGST Sec 52 TCS &amp;
                no-inventory FDI compliance.
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800">
                <strong>WCAG 2.1 AA + GIGW 3.0 + Bhashini:</strong> Voice-first low-literacy UX
                tuned for low-end 4G smartphones.
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-tech uppercase text-amber-300 mb-3">
              <Rocket className="w-4 h-4" />
              Zero-Migration Launch Phasing (Section AQ)
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-teal-950/25 border border-teal-500/30">
                <div className="font-semibold text-teal-300 flex items-center justify-between">
                  <span>Phase 1 — National Core Launch</span>
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <p className="text-slate-300 mt-1">
                  Adults (18+), Services (incl. IT Services), Digital Goods &amp; Local Pickup
                  Products, CIISR &amp; C-Commerce ledgers, Listed &amp; Certified tiers, all 12
                  Bhandars.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-sky-950/25 border border-sky-500/30">
                <div className="font-semibold text-sky-300 flex items-center justify-between">
                  <span>Phase 2 — Full Expansion</span>
                  <Landmark className="w-4 h-4" />
                </div>
                <p className="text-slate-300 mt-1">
                  Supervised Minors (post DPDP legal &amp; child-safety audit), nationwide courier
                  logistics &amp; licensed products — supported natively in the Phase 1 schema.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
