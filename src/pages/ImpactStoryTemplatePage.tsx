import React from 'react';
import { ArrowLeft, CheckCircle2, Compass, MapPin, ShieldCheck } from 'lucide-react';
import type { SiteLang } from '../data/siteContent';

interface Props {
  lang: SiteLang;
  onBack: () => void;
  onOpenWaitlist: (role?: string) => void;
}

export const ImpactStoryTemplatePage: React.FC<Props> = ({
  lang,
  onBack,
  onOpenWaitlist,
}) => {
  return (
    <main className="min-h-screen bg-[#FBF8F2] pt-24 pb-20 px-4 sm:px-6 motif-handloom">
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E2A5A] hover:text-[#C85A32] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'hi' ? 'मुख्य पृष्ठ पर लौटें' : 'Back to Sevagraha Home'}
        </button>

        <div className="mb-6 rounded-xl bg-[#1E2A5A]/10 border border-[#1E2A5A]/20 px-4 py-2.5 text-xs font-medium text-[#1E2A5A]">
          <strong>Impact Story Template (Illustrative Pre-Launch Blueprint):</strong> Published stories require verified consent from participants and real DIGIPIN audit trails.
        </div>

        <article className="ivory-card rounded-3xl overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/farmer-shg.jpg`}
            alt="Smiling Indian farmers and cooperative members inspecting fresh organic harvest"
            className="w-full h-72 sm:h-[420px] object-cover"
          />

          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#2E8B57]/12 text-[#2E8B57] font-bold">
                FPO &amp; Community Impact Blueprint
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F3EDE1] text-[#1E2A5A] font-tech">
                <MapPin className="w-3.5 h-3.5 text-[#C85A32]" />
                Mulshi Taluka • DIGIPIN4 4FM-6FT-JPCJ
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2A5A] leading-tight">
              From Harvest Surplus to Neighbourhood Tables: Connecting Smallholder Farmers via
              Lokartha &amp; Sevartha
            </h1>

            <p className="text-slate-700 text-base leading-relaxed">
              In rural clusters across India, smallholder farmers often face two opposite problems at
              once: distress pricing from local middlemen for premium organic crops, and zero
              structured channels to donate surplus perishables to nearby hostels and community
              kitchens.
            </p>

            {/* Before / After Progress Visual */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div className="rounded-2xl bg-[#FBF8F2] border border-[#C85A32]/25 p-5">
                <div className="text-xs font-tech uppercase text-[#C85A32] font-bold mb-2">
                  Before Unified Platform
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li>• Fragmented WhatsApp lists with unreliable delivery addresses</li>
                  <li>• Middlemen absorbing margins between farm gate and city ward</li>
                  <li>• Unsold seasonal harvest spoiling without local kitchen links</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-[#2E8B57]/8 border border-[#2E8B57]/30 p-5">
                <div className="text-xs font-tech uppercase text-[#2E8B57] font-bold mb-2">
                  With Sevagraha (LOKATION + Dual Wings)
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#1E2A5A]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2E8B57] shrink-0 mt-0.5" />
                    <span>DIGIPIN-mapped weekly harvest baskets sold directly via Lokartha</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2E8B57] shrink-0 mt-0.5" />
                    <span>Surplus greens routed via Sevartha to verified nearby kitchens</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2E8B57] shrink-0 mt-0.5" />
                    <span>Every farmer &amp; donor receives verified CIISR/Commerce receipts</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-[#1E2A5A] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F2A900]">
                  <ShieldCheck className="w-4 h-4" />
                  Consent &amp; Verification Standard
                </div>
                <p className="text-xs text-slate-200">
                  Real live stories are published only with documented participant consent and
                  audited geo-tagged milestones.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenWaitlist('Corporate CSR / Foundation')}
                className="magnetic-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F2A900] text-[#151D3B] text-xs font-bold shrink-0 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                Partner With Us
              </button>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
};
