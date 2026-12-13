import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Shield, Sparkles, X } from 'lucide-react';
import { BHANDARS } from '../data/sevagrahaData';

interface Props {
  open: boolean;
  onClose: () => void;
}

type EntityType = 'Individual' | 'Community (Unregistered)' | 'Institution' | 'Government Body';
type ActionMode = 'Offer (Output)' | 'Require (Input)';
type WingType = 'Sevartha (Charity / CIISR)' | 'Lokartha (Commerce / C-Commerce)';

export const MatcherSimulatorModal: React.FC<Props> = ({ open, onClose }) => {
  const [entity, setEntity] = useState<EntityType>('Individual');
  const [action, setAction] = useState<ActionMode>('Offer (Output)');
  const [wing, setWing] = useState<WingType>('Lokartha (Commerce / C-Commerce)');
  const [bhandarId, setBhandarId] = useState<string>('udyam');
  const [locationTier, setLocationTier] = useState<string>('Hamlet / Thanda (Rural)');

  if (!open) return null;

  const selectedBhandar = BHANDARS.find((b) => b.id === bhandarId) || BHANDARS[0];
  const isSevartha = wing.startsWith('Sevartha');
  const isOffering = action.startsWith('Offer');

  const requiredLevel =
    !isOffering
      ? 'Level 1 (Mobile OTP)'
      : selectedBhandar.tierRule.includes('Level 3')
      ? 'Level 3 (DigiLocker + Regulated Licence/Credential)'
      : 'Level 2 (DigiLocker Identity Verified)';

  const ledgerRoute = isSevartha
    ? 'CIISR Ledger (0% Platform Fee • Instant App/Portal Visibility • Judge-Panel Outflow Governance)'
    : selectedBhandar.id === 'nyaya'
    ? 'Statutory Zero-Fee Directory (0% Fee, No Ratings/Certification per BCI Rules)'
    : 'Community Commerce Ledger (RBI-Authorised Payment Aggregator Split Settlement + GST Invoice)';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-3xl glass-panel rounded-3xl p-6 sm:p-8 border border-amber-400/30 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close matcher"
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-xs font-tech uppercase tracking-widest text-amber-300 mb-2">
          <Sparkles className="w-4 h-4" />
          4ALL Solutions • Live Routing Simulator
        </div>
        <h3 className="font-display text-2xl font-bold text-white mb-1">
          Test Any Entity, Any Need, Any Offering
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mb-6">
          See how Sevagraha routes an Individual, Community, Institution, or Government Body across
          verification, LOKESHAN geo-mapping, Bot+Human screening, and ledgers.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-[11px] font-tech uppercase text-slate-400 mb-1.5">
              1. Entity Category
            </label>
            <select
              value={entity}
              onChange={(e) => setEntity(e.target.value as EntityType)}
              className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            >
              <option>Individual</option>
              <option>Community (Unregistered)</option>
              <option>Institution</option>
              <option>Government Body</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-tech uppercase text-slate-400 mb-1.5">
              2. Input / Output Direction
            </label>
            <select
              value={action}
              onChange={(e) => setAction(e.target.value as ActionMode)}
              className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            >
              <option>Offer (Output)</option>
              <option>Require (Input)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-tech uppercase text-slate-400 mb-1.5">
              3. Wing (Sevartha vs Lokartha)
            </label>
            <select
              value={wing}
              onChange={(e) => setWing(e.target.value as WingType)}
              className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            >
              <option>Lokartha (Commerce / C-Commerce)</option>
              <option>Sevartha (Charity / CIISR)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-tech uppercase text-slate-400 mb-1.5">
              4. Target Bhandar
            </label>
            <select
              value={bhandarId}
              onChange={(e) => setBhandarId(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            >
              {BHANDARS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.sanskritSub})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[11px] font-tech uppercase text-slate-400 mb-1.5">
              5. LOKESHAN / DIGIPIN Geography Tier
            </label>
            <select
              value={locationTier}
              onChange={(e) => setLocationTier(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
            >
              <option>Hamlet / Thanda (Rural)</option>
              <option>Sub-ward / Ward (Urban)</option>
              <option>Gram Panchayat / Assembly Constituency</option>
              <option>Taluka / District</option>
              <option>State / National (India)</option>
              <option>Global Diaspora Chapter (ISO 3166)</option>
            </select>
          </div>
        </div>

        {/* Computed Blueprint Output */}
        <div className="rounded-2xl bg-slate-950/90 border border-teal-500/35 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-tech uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
              <Shield className="w-4 h-4" />
              Resolved Sevagraha Pipeline
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
              {selectedBhandar.name}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-slate-400 mb-0.5">Verification Gate</div>
              <div className="text-white font-semibold">{requiredLevel}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-slate-400 mb-0.5">Geo &amp; Cultural Anchor</div>
              <div className="text-cyan-200 font-semibold">
                {locationTier} • DIGIPIN + LGD
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <div className="text-slate-400 mb-1">Trust &amp; Approval Path</div>
            <div className="flex items-center gap-1.5 text-slate-200 flex-wrap">
              <span>{entity}</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              <span>Bot AI Screen</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              <span>
                {selectedBhandar.tierRule.includes('Level 3')
                  ? 'Reviewer + Category Admin + Certification Officer'
                  : 'Admin / Human Scrutineer'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-teal-300 font-semibold">Published Live</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-teal-950/30 border border-teal-500/30 text-xs text-teal-100 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
            <div>
              <strong>Transaction Ledger:</strong> {ledgerRoute}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
