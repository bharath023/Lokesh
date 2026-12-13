import React, { useState } from 'react';
import { Shield, X } from 'lucide-react';
import type { SiteLang } from '../data/siteContent';

interface Props {
  lang: SiteLang;
}

export const DpdpConsentBanner: React.FC<Props> = ({ lang }) => {
  const [dismissed, setDismissed] = useState(false);
  const [analyticsAccepted, setAnalyticsAccepted] = useState(true);

  if (dismissed) return null;

  return (
    <aside
      aria-label="DPDP Act 2023 Data Consent Notice"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 rounded-2xl bg-[#1E2A5A] text-[#FBF8F2] p-4 shadow-2xl border border-[#F2A900]/40"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#F2A900]">
          <Shield className="w-4 h-4 shrink-0" />
          <span>
            {lang === 'hi'
              ? 'DPDP अधिनियम 2023 डेटा सहमति सूचना'
              : 'DPDP Act 2023 Privacy & Consent'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close consent notice"
          className="text-slate-300 hover:text-white p-1 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-slate-200 leading-relaxed mb-3">
        {lang === 'hi'
          ? 'सेवाग्रह केवल आवश्यक डेटा का उपयोग करता है। सभी डेटा भारत में सुरक्षित रहता है और कभी विज्ञापनों के लिए साझा नहीं होता।'
          : 'Sevagraha collects only essential data with purpose-specific consent. All data stays strictly in India and is never used for targeted advertising.'}
      </p>
      <label className="flex items-center gap-2 text-[11px] text-slate-300 mb-3 cursor-pointer">
        <input
          type="checkbox"
          checked={analyticsAccepted}
          onChange={(e) => setAnalyticsAccepted(e.target.checked)}
          className="accent-[#F2A900]"
        />
        <span>
          {lang === 'hi'
            ? 'प्रदर्शन सुधार हेतु अनाम GA4 एनालिटिक्स की अनुमति दें'
            : 'Allow privacy-safe performance analytics (optional)'}
        </span>
      </label>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="flex-1 py-2 px-3 rounded-xl bg-[#F2A900] text-[#151D3B] text-xs font-bold hover:brightness-105 cursor-pointer"
        >
          {lang === 'hi' ? 'स्वीकार करें' : 'Accept & Continue'}
        </button>
        <button
          type="button"
          onClick={() => {
            setAnalyticsAccepted(false);
            setDismissed(true);
          }}
          className="py-2 px-3 rounded-xl bg-white/10 text-white text-xs font-medium hover:bg-white/20 cursor-pointer"
        >
          {lang === 'hi' ? 'केवल आवश्यक' : 'Essential Only'}
        </button>
      </div>
    </aside>
  );
};
