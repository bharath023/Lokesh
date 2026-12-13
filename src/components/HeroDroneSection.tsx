import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Download,
  MapPin,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { SITE_COPY, type SiteLang } from '../data/siteContent';

interface Props {
  lang: SiteLang;
  onOpenWaitlist: (presetRole?: string) => void;
  onScrollToLokation: () => void;
}

export const HeroDroneSection: React.FC<Props> = ({
  lang,
  onOpenWaitlist,
  onScrollToLokation,
}) => {
  const copy = SITE_COPY[lang].hero;
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      // Slow photorealistic drone-descent zoom over India neighbourhood
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.16, yPercent: -3 },
          { scale: 1.0, yPercent: 0, duration: 11, ease: 'power1.out' }
        );
      }

      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[92vh] pt-24 pb-16 flex flex-col justify-between overflow-hidden bg-[#111838]"
    >
      {/* Photorealistic Golden-Hour India Drone Footage Backdrop */}
      <div className="absolute inset-0">
        <img
          ref={bgRef}
          src={`${import.meta.env.BASE_URL}images/hero-india-drone.jpg`}
          alt="Aerial view of an Indian market street, temple courtyard, and farmlands connected by glowing LOKATION pins and DIGIPIN grid lines"
          className="w-full h-full object-cover object-center opacity-85"
        />
        {/* Warm Deep-Indigo Trust Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1736]/95 via-[#16204A]/78 to-[#16204A]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1736] via-transparent to-[#0F1736]/60" />
      </div>

      {/* Subtle Pulsing LOKATION + DIGIPIN Ground Pins Overlay */}
      <div className="pointer-events-none hidden lg:block absolute inset-0 z-10">
        <div className="absolute top-[28%] right-[22%] flex items-center gap-2 bg-[#111838]/85 backdrop-blur-md border border-[#F2A900]/60 px-3 py-1.5 rounded-full shadow-lg">
          <span className="relative flex h-2.5 w-2.5">
            <span className="donation-ripple absolute inline-flex h-full w-full rounded-full bg-[#2E8B57]" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2E8B57]" />
          </span>
          <span className="text-[11px] font-tech text-[#FBF8F2]">
            SEVARTHA • Community Kitchen • 4P3-JL7-M7PJ
          </span>
        </div>

        <div className="absolute top-[48%] right-[12%] flex items-center gap-2 bg-[#111838]/85 backdrop-blur-md border border-[#C85A32]/70 px-3 py-1.5 rounded-full shadow-lg">
          <MapPin className="w-3.5 h-3.5 text-[#F2A900]" />
          <span className="text-[11px] font-tech text-[#FBF8F2]">
            LOKARTHA • Artisan Market Street • 4PJ-MM7-C8KK
          </span>
        </div>

        <div className="absolute bottom-[28%] right-[27%] flex items-center gap-2 bg-[#111838]/85 backdrop-blur-md border border-cyan-400/60 px-3 py-1.5 rounded-full shadow-lg">
          <Compass className="w-3.5 h-3.5 text-cyan-300" />
          <span className="text-[11px] font-tech text-[#FBF8F2]">
            LOKATION • Farmer Courtyard • 4m × 4m Grid
          </span>
        </div>
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-20 mx-auto max-w-7xl w-full px-4 sm:px-6 my-auto py-10">
        <div className="max-w-2xl space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2A900]/15 border border-[#F2A900]/45 text-[#FFD770] text-[11px] sm:text-xs font-tech tracking-widest uppercase">
            <ShieldCheck className="w-4 h-4 text-[#F2A900]" />
            {copy.eyebrow}
          </div>

          <h1 className="hero-stagger font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#FBF8F2] leading-[1.08] tracking-tight">
            {copy.headline}
          </h1>

          <p className="hero-stagger text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            {copy.subline}
          </p>

          {/* Primary & App Store CTAs */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenWaitlist('Citizen / Donor / Shopper')}
              className="magnetic-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F2A900] text-[#151D3B] font-bold text-sm sm:text-base shadow-xl shadow-[#F2A900]/25 hover:bg-[#ffba1a] cursor-pointer min-h-[48px]"
            >
              {copy.earlyAccessCta}
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onScrollToLokation}
              className="magnetic-btn inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-md text-[#FBF8F2] border border-white/25 hover:bg-white/20 text-sm font-semibold cursor-pointer min-h-[48px]"
            >
              <MapPin className="w-4 h-4 text-[#F2A900]" />
              Explore LOKATION Grid
            </button>
          </div>

          {/* App Store / Play Store Pre-Launch Badges */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenWaitlist('Mobile App Early Access (iOS)')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B112B]/85 border border-white/20 text-xs text-slate-100 hover:border-[#F2A900]/60 transition-colors cursor-pointer min-h-[44px]"
            >
              <Download className="w-4 h-4 text-[#F2A900]" />
              <span>{copy.appStore}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenWaitlist('Mobile App Early Access (Android)')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B112B]/85 border border-white/20 text-xs text-slate-100 hover:border-[#2E8B57]/80 transition-colors cursor-pointer min-h-[44px]"
            >
              <Smartphone className="w-4 h-4 text-[#4ade80]" />
              <span>{copy.playStore}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Pre-Launch Transparent Readiness Ticker (No Fabricated Metrics) */}
      <div className="relative z-20 mx-auto max-w-7xl w-full px-4 sm:px-6 mt-4">
        <div className="rounded-2xl bg-[#0B112B]/88 backdrop-blur-md border border-white/15 p-4 sm:p-5">
          <div className="text-[11px] font-tech uppercase tracking-wider text-[#FFD770] mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#4ade80]" />
            {copy.tickerLabel}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {copy.tickerItems.map((item) => (
              <div key={item.label} className="border-l-2 border-[#F2A900]/60 pl-3">
                <div className="text-[11px] text-slate-300">{item.label}</div>
                <div className="font-display text-lg sm:text-xl font-bold text-white">
                  {item.value}
                </div>
                <div className="text-[11px] text-slate-400">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
