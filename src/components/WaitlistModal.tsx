import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, ShieldCheck, X } from 'lucide-react';
import type { SiteLang } from '../data/siteContent';

interface Props {
  open: boolean;
  presetRole?: string;
  lang: SiteLang;
  onClose: () => void;
}

export const WaitlistModal: React.FC<Props> = ({ open, presetRole, lang, onClose }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [role, setRole] = useState(presetRole || 'Citizen / Donor / Shopper');
  const [digipin, setDigipin] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (presetRole) setRole(presetRole);
  }, [presetRole]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1736]/75 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-[#FBF8F2] text-[#151D3B] p-6 sm:p-8 shadow-2xl border border-[#1E2A5A]/15 max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          aria-label="Close registration modal"
          className="absolute top-4 right-4 p-2 rounded-xl bg-[#F3EDE1] text-[#1E2A5A] hover:bg-[#e7decb] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2E8B57] mb-2">
              <ShieldCheck className="w-4 h-4" />
              {lang === 'hi' ? 'सेवाग्रह अर्ली एक्सेस' : 'Sevagraha Early Access & Onboarding'}
            </div>
            <h3 id="waitlist-modal-title" className="font-display text-2xl font-bold text-[#1E2A5A] mb-1">
              {lang === 'hi' ? 'अपना स्थान सुरक्षित करें' : 'Join India’s Unified Seva & Livelihood Platform'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-5">
              {lang === 'hi'
                ? 'नागरिक, NGO, स्थानीय विक्रेता, स्वयंसेवक, CSR या सरकारी साझेदार के रूप में जुड़ें।'
                : 'Register for early app access or partner onboarding. Your data is protected under DPDP Act 2023.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  {lang === 'hi' ? 'पूरा नाम / संस्था का नाम' : 'Full Name or Organisation *'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Asha Devi / Annapurna Trust"
                  className="w-full rounded-xl bg-white border border-[#1E2A5A]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E2A5A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  {lang === 'hi' ? 'मोबाइल नंबर (+91) या ईमेल' : 'Mobile Number (+91) or Email *'}
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98XXXXXXXX or name@domain.in"
                  className="w-full rounded-xl bg-white border border-[#1E2A5A]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E2A5A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  {lang === 'hi' ? 'पंजीकरण श्रेणी' : 'Onboarding Track'}
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#1E2A5A]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E2A5A]"
                >
                  <option>Citizen / Donor / Shopper</option>
                  <option>NGO / Trust / Community Cause (Sevartha)</option>
                  <option>Local Seller / Artisan / Farmer / SHG (Lokartha)</option>
                  <option>Volunteer / Student</option>
                  <option>Corporate CSR / Foundation</option>
                  <option>Government / Municipal Partner</option>
                  <option>Mobile App Early Access (iOS)</option>
                  <option>Mobile App Early Access (Android)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  PIN Code / DIGIPIN (Optional)
                </label>
                <input
                  type="text"
                  value={digipin}
                  onChange={(e) => setDigipin(e.target.value)}
                  placeholder="e.g., 560011 or 4P3-JL7-M7PJ"
                  className="w-full rounded-xl bg-white border border-[#1E2A5A]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1E2A5A]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#1E2A5A] text-white font-bold text-sm hover:bg-[#152048] transition-colors cursor-pointer min-h-[48px]"
              >
                {lang === 'hi' ? 'पंजीकरण पूरा करें' : 'Complete Early-Access Request'}
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#2E8B57]/15 text-[#2E8B57] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display text-2xl font-bold text-[#1E2A5A]">
              {lang === 'hi' ? 'धन्यवाद! आपका अनुरोध दर्ज हुआ।' : 'Thank You — Request Recorded'}
            </h4>
            <p className="text-sm text-slate-600">
              <strong>{name}</strong> ({role}) has been queued for pre-launch onboarding.
              {digipin ? ` LOKATION anchor noted: ${digipin}.` : ''}
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <a
                href="https://wa.me/919999999999?text=Namaste%20Sevagraha%20Team%2C%20I%20joined%20Early%20Access"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2E8B57] text-white text-xs font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                Connect on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-4 py-2.5 rounded-xl bg-[#F3EDE1] text-[#1E2A5A] text-xs font-bold cursor-pointer"
              >
                Back to Site
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
