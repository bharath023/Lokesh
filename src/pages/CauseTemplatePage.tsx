import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import type { SiteLang } from '../data/siteContent';

interface Props {
  lang: SiteLang;
  onBack: () => void;
  onOpenWaitlist: (role?: string) => void;
}

export const CauseTemplatePage: React.FC<Props> = ({ lang, onBack, onOpenWaitlist }) => {
  const [amount, setAmount] = useState<number>(500);
  const [rippleSuccess, setRippleSuccess] = useState(false);

  const handleDonateSim = () => {
    setRippleSuccess(true);
    setTimeout(() => setRippleSuccess(false), 2600);
  };

  return (
    <main className="min-h-screen bg-[#FBF8F2] pt-24 pb-20 px-4 sm:px-6 motif-handloom">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E2A5A] hover:text-[#C85A32] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'hi' ? 'मुख्य पृष्ठ पर लौटें' : 'Back to Sevagraha Home'}
        </button>

        {/* Template Notice */}
        <div className="mb-6 rounded-xl bg-[#F2A900]/15 border border-[#F2A900]/40 px-4 py-2.5 text-xs font-medium text-[#1E2A5A]">
          <strong>Cause Page Template (Illustrative Pre-Launch Sample):</strong> Demonstrates how verified NGOs &amp; community causes appear inside Sevartha + LOKATION.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-[#1E2A5A]/10 bg-white">
              <img
                src={`${import.meta.env.BASE_URL}images/sevartha-kitchen.jpg`}
                alt="Smiling community kitchen volunteers serving warm meals"
                className="w-full h-72 sm:h-96 object-cover"
              />
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E8B57]/12 text-[#2E8B57] text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Level 2 + Document Verified NGO (Sample)
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#1E2A5A]/10 text-[#1E2A5A] text-xs font-tech">
                    <MapPin className="w-3.5 h-3.5 text-[#C85A32]" />
                    DIGIPIN4: 4P3-JL7-M7PJ
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2A5A] mb-3">
                  Annapurna Neighbourhood Community Kitchen
                </h1>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  Serving fresh, nutritious hot lunches daily to elderly residents, daily-wage
                  workers, and students across Ward 154. Verified via DigiLocker admin identity and
                  site audit, with real-time meal-count logs published after every service.
                </p>

                {/* Milestone Tracker */}
                <div className="rounded-2xl bg-[#FBF8F2] border border-[#1E2A5A]/10 p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1E2A5A]">
                    <span>Illustrative Monthly Ration &amp; Kitchen Milestone</span>
                    <span className="text-[#2E8B57]">Transparent Outflow Tracked</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#1E2A5A]/10 overflow-hidden">
                    <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#2E8B57] to-[#F2A900]" />
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-2 text-xs">
                    <div>
                      <div className="text-slate-500">Contribution Types</div>
                      <div className="font-bold text-[#1E2A5A]">Money, Grains, Time</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Platform Fee</div>
                      <div className="font-bold text-[#2E8B57]">0% (CIISR)</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Tax Document</div>
                      <div className="font-bold text-[#1E2A5A]">80G Where Eligible</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Volunteer Shift Card */}
            <div className="ivory-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C85A32]">
                  <Users className="w-4 h-4" />
                  In-Person Volunteering Opportunity
                </div>
                <h2 className="font-display text-xl font-bold text-[#1E2A5A]">
                  Sunday Meal Prep &amp; Courtyard Service (QR Check-In)
                </h2>
                <p className="text-xs text-slate-600 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Every Sunday • 08:30 AM – 11:30 AM • Jayanagar Block 4
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenWaitlist('Volunteer / Student')}
                className="magnetic-btn px-5 py-3 rounded-xl bg-[#1E2A5A] text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                Sign Up to Volunteer
              </button>
            </div>
          </div>

          {/* Right Sticky Give Box */}
          <div className="lg:col-span-5">
            <div className="ivory-card rounded-3xl p-6 sm:p-8 border-t-4 border-t-[#2E8B57] sticky top-24 space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2E8B57]">
                  <HeartHandshake className="w-4 h-4" />
                  Sevartha Instant Give
                </span>
                <span className="text-[11px] font-tech bg-[#2E8B57]/10 text-[#2E8B57] px-2.5 py-0.5 rounded-full font-semibold">
                  0% Fee
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold text-[#1E2A5A]">
                Support This Community Kitchen
              </h2>

              <div className="grid grid-cols-3 gap-2.5">
                {[250, 500, 1500].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val)}
                    className={`py-3 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                      amount === val
                        ? 'bg-[#2E8B57] text-white border-[#2E8B57] shadow-md'
                        : 'bg-[#FBF8F2] text-[#1E2A5A] border-[#1E2A5A]/15 hover:border-[#2E8B57]'
                    }`}
                  >
                    &#8377;{val}
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-[#FBF8F2] p-3.5 text-xs text-slate-600 space-y-1.5">
                <div className="flex items-center gap-2 text-[#1E2A5A] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#2E8B57]" />
                  Instant UPI Receipt + Milestone Tracking
                </div>
                <p>
                  Outflow released only upon verified milestone documentation; funds never mix with
                  platform operations.
                </p>
              </div>

              <button
                type="button"
                onClick={handleDonateSim}
                className="relative overflow-hidden w-full py-3.5 rounded-xl bg-[#2E8B57] text-white font-bold text-sm shadow-lg shadow-[#2E8B57]/25 hover:brightness-110 transition-all cursor-pointer min-h-[48px]"
              >
                {rippleSuccess ? (
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Preview Donation Ripple Triggered (&#8377;{amount})!
                  </span>
                ) : (
                  `Preview Give ₹${amount} via UPI →`
                )}
              </button>

              {rippleSuccess && (
                <div className="p-3 rounded-xl bg-[#2E8B57]/10 border border-[#2E8B57]/30 text-xs text-[#1E2A5A]">
                  <strong>Sevartha Receipt Preview:</strong> In the live app, this contribution
                  immediately appears on your Impact Ledger and triggers a milestone update once
                  disbursed.
                </div>
              )}

              <button
                type="button"
                onClick={() => onOpenWaitlist('NGO / Trust / Community Cause (Sevartha)')}
                className="w-full py-2.5 rounded-xl border border-[#1E2A5A]/20 text-[#1E2A5A] text-xs font-bold hover:bg-[#F3EDE1] transition-colors cursor-pointer"
              >
                Run an NGO? Register Your Cause
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
