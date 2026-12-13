import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileCheck2,
  Globe2,
  HandHeart,
  HeartHandshake,
  Landmark,
  Layers,
  Lock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Users,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  DIGIPIN_PINS,
  SITE_COPY,
  type DigipinPin,
  type LokationLayer,
  type SiteLang,
} from '../data/siteContent';
import { HeroDroneSection } from '../components/HeroDroneSection';
import { LokationGeoAIPanel } from '../components/LokationGeoAIPanel';
import {
  LokationGlobe3D,
  type GeoAiViewMode,
} from '../components/three/LokationGlobe3D';
import { PhoneMockup3D, type PhoneScreenId } from '../components/three/PhoneMockup3D';

gsap.registerPlugin(ScrollTrigger);

export type PageView = 'home' | 'cause' | 'seller' | 'story';

interface Props {
  lang: SiteLang;
  onChangeLang: (lang: SiteLang) => void;
  onNavigateView: (view: PageView) => void;
  onOpenWaitlist: (presetRole?: string) => void;
}

export const HomePage: React.FC<Props> = ({
  lang,
  onChangeLang,
  onNavigateView,
  onOpenWaitlist,
}) => {
  const copy = SITE_COPY[lang];
  const rootRef = useRef<HTMLDivElement>(null);

  // LOKATION interactive state
  const [activeLayers, setActiveLayers] = useState<Record<LokationLayer, boolean>>({
    causes: true,
    needs: true,
    volunteers: true,
    sellers: true,
  });
  const [zoomIndia, setZoomIndia] = useState(true);
  const [selectedPin, setSelectedPin] = useState<DigipinPin>(DIGIPIN_PINS[0]);
  const [geoAiMode, setGeoAiMode] = useState<GeoAiViewMode>('routing');
  const [matchedPinIds, setMatchedPinIds] = useState<string[]>([]);

  // 3D Phone Showcase state
  const [activeScreen, setActiveScreen] = useState<PhoneScreenId>('donate');

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Inline Final CTA form state
  const [ctaName, setCtaName] = useState('');
  const [ctaContact, setCtaContact] = useState('');
  const [ctaRole, setCtaRole] = useState('Citizen / Donor / Shopper');
  const [ctaSent, setCtaSent] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const toggleLayer = (layer: LokationLayer) => {
    setActiveLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  const visiblePins = DIGIPIN_PINS.filter((p) => activeLayers[p.layer]);

  const scrollToLokation = () => {
    document.getElementById('lokation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={rootRef} className="bg-[#FBF8F2] text-[#151D3B]">
      {/* 1. HERO */}
      <HeroDroneSection
        lang={lang}
        onOpenWaitlist={onOpenWaitlist}
        onScrollToLokation={scrollToLokation}
      />

      {/* 2. THE PROBLEM -> UNIFIED SOLUTION */}
      <section id="problem" className="reveal-section py-20 sm:py-24 px-4 sm:px-6 motif-handloom">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-block text-xs font-tech uppercase tracking-widest text-[#C85A32] font-bold mb-2">
              {copy.problem.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E2A5A] mb-4">
              {copy.problem.title}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {copy.problem.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Scattered Fragmentation */}
            <div className="rounded-3xl bg-[#F3EDE1] border border-[#1E2A5A]/12 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C85A32]/15 text-[#C85A32] text-xs font-bold mb-4">
                  Fragmented Ecosystem
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1E2A5A] mb-4">
                  {copy.problem.fragmentedTitle}
                </h3>
                <ul className="space-y-3">
                  {copy.problem.fragmentedPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-[#C85A32] shrink-0 mt-2" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[#1E2A5A]/10 text-xs text-slate-500">
                Result: Lower donor trust &amp; hidden margins taken from local creators.
              </div>
            </div>

            {/* Unified in Sevagraha */}
            <div className="dark-indigo-card rounded-3xl p-6 sm:p-8 text-[#FBF8F2] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2A900]/20 text-[#FFD770] text-xs font-bold mb-4 border border-[#F2A900]/40">
                  <Sparkles className="w-3.5 h-3.5" />
                  Seva + Artha + LOKATION
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-4">
                  {copy.problem.unifiedTitle}
                </h3>
                <ul className="space-y-3">
                  {copy.problem.unifiedPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-[#FFD770]">
                <span>Result: Verifiable impact &amp; dignified local livelihoods.</span>
                <button
                  type="button"
                  onClick={() => onOpenWaitlist()}
                  className="font-bold underline underline-offset-4 hover:text-white cursor-pointer"
                >
                  Join Early Access &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE PILLARS: SEVARTHA, LOKARTHA, LOKATION */}
      <section id="pillars" className="reveal-section py-20 sm:py-24 px-4 sm:px-6 bg-white border-y border-[#1E2A5A]/10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-tech uppercase tracking-widest text-[#2E8B57] font-bold mb-2">
              {copy.pillars.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E2A5A] mb-3">
              {copy.pillars.title}
            </h2>
            <p className="text-slate-600 text-base">{copy.pillars.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {copy.pillars.items.map((p) => {
              const Icon =
                p.id === 'sevartha'
                  ? HeartHandshake
                  : p.id === 'lokartha'
                  ? Store
                  : Compass;
              return (
                <div
                  key={p.id}
                  style={{ borderTopColor: p.accent }}
                  className="ivory-card rounded-3xl p-7 border-t-4 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        style={{ backgroundColor: `${p.accent}18`, color: p.accent }}
                        className="p-3 rounded-2xl"
                      >
                        <Icon className="w-6 h-6" />
                      </span>
                      <span
                        style={{ color: p.accent }}
                        className="text-[11px] font-tech font-bold uppercase tracking-wider"
                      >
                        {p.metricsLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold text-[#1E2A5A] mb-1">
                      {p.name}
                    </h3>
                    <div className="text-xs font-semibold text-slate-500 mb-3">
                      {p.rootMeaning}
                    </div>
                    <div className="text-sm font-bold text-[#1E2A5A] mb-2">{p.tagline}</div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {p.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (p.id === 'sevartha') onNavigateView('cause');
                      else if (p.id === 'lokartha') onNavigateView('seller');
                      else scrollToLokation();
                    }}
                    style={{ backgroundColor: p.accent }}
                    className="magnetic-btn w-full py-3 px-4 rounded-xl text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
                  >
                    <span>{p.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS: 3-STEP FLOW */}
      <section className="reveal-section py-20 px-4 sm:px-6 motif-rangoli-subtle">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-tech uppercase tracking-widest text-[#1E2A5A] font-bold mb-2">
              {copy.howItWorks.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2A5A]">
              {copy.howItWorks.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.howItWorks.steps.map((s) => (
              <div key={s.step} className="ivory-card rounded-3xl p-7 relative">
                <div className="font-tech text-4xl font-bold text-[#F2A900]/35 mb-3">
                  {s.step}
                </div>
                <div className="text-xs font-semibold text-[#C85A32] mb-1">{s.sanskrit}</div>
                <h3 className="font-display text-xl font-bold text-[#1E2A5A] mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LOKATION DEEP-DIVE (ALWAYS SPELLED WITH A "K") */}
      <section
        id="lokation"
        className="reveal-section py-20 sm:py-24 px-4 sm:px-6 bg-[#111838] text-[#FBF8F2]"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-tech uppercase tracking-widest text-[#F2A900] mb-2">
                <MapPin className="w-3.5 h-3.5" />
                {copy.lokation.eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-3">
                {copy.lokation.title}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {copy.lokation.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setZoomIndia((z) => !z)}
              className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F2A900] text-[#151D3B] text-xs font-bold shrink-0 cursor-pointer min-h-[44px]"
            >
              {zoomIndia ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              {zoomIndia ? 'View Full 3D Globe' : 'Zoom to India DIGIPIN Grid'}
            </button>
          </div>

          {/* Layer Toggles */}
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <span className="text-xs text-slate-300 mr-1">{copy.lokation.precisionLine}</span>
            {(
              [
                { key: 'causes', color: '#2E8B57' },
                { key: 'needs', color: '#F2A900' },
                { key: 'volunteers', color: '#38BDF8' },
                { key: 'sellers', color: '#C85A32' },
              ] as const
            ).map(({ key, color }) => {
              const active = activeLayers[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleLayer(key)}
                  style={{
                    backgroundColor: active ? color : 'rgba(255,255,255,0.06)',
                    borderColor: active ? color : 'rgba(255,255,255,0.18)',
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer min-h-[40px] ${
                    active ? 'text-white shadow-md' : 'text-slate-300'
                  }`}
                >
                  {copy.lokation.layers[key]}
                </button>
              );
            })}
          </div>

          {/* 3D Interactive Globe + Sample DIGIPIN Pin Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 rounded-3xl bg-[#0B112B] border border-white/15 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[11px] font-tech text-slate-300 px-2">
                <span>Interactive 3D GeoAI Globe-to-India Map</span>
                <span className="text-[#FFD770]">
                  {geoAiMode === 'heatmap'
                    ? 'GeoAI Need Heatmap'
                    : geoAiMode === 'routing'
                    ? 'GeoAI Route Match'
                    : 'DIGIPIN Sample Pins'}
                </span>
              </div>
              <LokationGlobe3D
                activeLayers={activeLayers}
                zoomIndia={zoomIndia}
                selectedPin={selectedPin}
                matchedPinIds={matchedPinIds}
                geoAiMode={geoAiMode}
                onSelectPin={setSelectedPin}
              />
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[#FFD770]">
                    {lang === 'hi' ? selectedPin.titleHi : selectedPin.title}
                  </span>
                  <span className="font-tech text-cyan-300">{selectedPin.digipin}</span>
                </div>
                <p className="text-slate-300">
                  {lang === 'hi' ? selectedPin.summaryHi : selectedPin.summary}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3 max-h-[540px] overflow-y-auto pr-1">
              {visiblePins.map((pin) => {
                const isSel = pin.id === selectedPin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setSelectedPin(pin)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSel
                        ? 'bg-white/12 border-[#F2A900]'
                        : 'bg-white/5 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-display font-bold text-base text-white">
                        {lang === 'hi' ? pin.titleHi : pin.title}
                      </span>
                      <span className="font-tech text-[11px] px-2.5 py-0.5 rounded-full bg-[#F2A900]/20 text-[#FFD770]">
                        DIGIPIN: {pin.digipin}
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 mb-1.5">
                      {pin.neighbourhood} • {pin.cityState}
                    </div>
                    <p className="text-xs text-slate-200 mb-2">
                      {lang === 'hi' ? pin.summaryHi : pin.summary}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#4ade80] font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {pin.verifiedTag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* GeoAI Spatial Intelligence Copilot */}
          <LokationGeoAIPanel
            lang={lang}
            selectedPin={selectedPin}
            geoAiMode={geoAiMode}
            onChangeGeoAiMode={setGeoAiMode}
            onSelectPin={setSelectedPin}
            onMatchesChange={setMatchedPinIds}
          />
        </div>
      </section>

      {/* 6. TRUST & TRANSPARENCY */}
      <section id="trust" className="reveal-section py-20 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-flex items-center gap-1.5 text-xs font-tech uppercase tracking-widest text-[#2E8B57] font-bold mb-2">
              <Lock className="w-3.5 h-3.5" />
              {copy.trust.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E2A5A] mb-3">
              {copy.trust.title}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">{copy.trust.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {copy.trust.pillars.map((item, idx) => (
              <div
                key={item.title}
                className="ivory-card rounded-3xl p-7 flex items-start gap-4 border-l-4 border-l-[#2E8B57]"
              >
                <div className="p-3 rounded-2xl bg-[#2E8B57]/10 text-[#2E8B57] shrink-0">
                  {idx === 0 ? (
                    <FileCheck2 className="w-6 h-6" />
                  ) : idx === 1 ? (
                    <ShieldCheck className="w-6 h-6" />
                  ) : idx === 2 ? (
                    <Layers className="w-6 h-6" />
                  ) : (
                    <Lock className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1E2A5A] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. IMPACT STORIES & REAL INDIAN PHOTOGRAPHY */}
      <section id="stories" className="reveal-section py-20 sm:py-24 px-4 sm:px-6 bg-[#FBF8F2] motif-handloom">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mb-10">
            <span className="inline-block text-xs font-tech uppercase tracking-widest text-[#C85A32] font-bold mb-2">
              {copy.stories.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E2A5A] mb-3">
              {copy.stories.title}
            </h2>
            <p className="text-xs sm:text-sm bg-[#F2A900]/15 border border-[#F2A900]/40 text-[#1E2A5A] rounded-xl px-4 py-2.5">
              {copy.stories.disclaimer}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.stories.cards.map((card) => (
              <article
                key={card.name}
                className="ivory-card rounded-3xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6 space-y-2.5">
                    <span className="inline-block text-[11px] font-bold text-[#2E8B57] bg-[#2E8B57]/10 px-2.5 py-0.5 rounded-full">
                      {card.type}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#1E2A5A]">{card.name}</h3>
                    <div className="text-xs text-slate-500 font-tech">{card.place}</div>
                    <div className="text-xs font-semibold text-[#C85A32] bg-[#F3EDE1] px-3 py-1.5 rounded-lg">
                      {card.beforeAfter}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{card.story}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigateView(card.templateKey)}
                    className="w-full py-2.5 rounded-xl bg-[#1E2A5A] text-white text-xs font-bold hover:bg-[#141d42] transition-colors cursor-pointer min-h-[42px]"
                  >
                    Open Page Template &rarr;
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FOR PARTNERS (5 TRACKS) */}
      <section id="partners" className="reveal-section py-20 sm:py-24 px-4 sm:px-6 bg-white border-y border-[#1E2A5A]/10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-tech uppercase tracking-widest text-[#1E2A5A] font-bold mb-2">
              {copy.partners.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E2A5A] mb-3">
              {copy.partners.title}
            </h2>
            <p className="text-slate-600 text-base">{copy.partners.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {copy.partners.tracks.map((tr) => {
              const Icon =
                tr.id === 'ngo'
                  ? HandHeart
                  : tr.id === 'seller'
                  ? Store
                  : tr.id === 'volunteer'
                  ? Users
                  : tr.id === 'csr'
                  ? Building2
                  : Landmark;
              return (
                <div
                  key={tr.id}
                  className="ivory-card rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="p-2.5 rounded-xl bg-[#F3EDE1] text-[#1E2A5A] w-fit mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#1E2A5A] mb-2">
                      {tr.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-5">{tr.benefit}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenWaitlist(tr.title)}
                    className="magnetic-btn w-full py-2.5 px-3 rounded-xl bg-[#1E2A5A] text-white text-xs font-bold hover:bg-[#C85A32] transition-colors cursor-pointer min-h-[42px]"
                  >
                    {tr.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. 3D ROTATING APP SHOWCASE + MULTILINGUAL */}
      <section id="showcase" className="reveal-section py-20 sm:py-24 px-4 sm:px-6 bg-[#FBF8F2]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-gradient-to-br from-[#F3EDE1] to-white border border-[#1E2A5A]/12 p-4 shadow-xl">
              <PhoneMockup3D activeScreen={activeScreen} />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-tech uppercase tracking-widest text-[#C85A32] font-bold mb-2">
                <Smartphone className="w-3.5 h-3.5" />
                {copy.showcase.eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2A5A] mb-3">
                {copy.showcase.title}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">{copy.showcase.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {copy.showcase.screens.map((sc) => {
                const isActive = activeScreen === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveScreen(sc.id as PhoneScreenId)}
                    className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1E2A5A] text-white border-[#1E2A5A] shadow-lg'
                        : 'bg-white text-[#151D3B] border-[#1E2A5A]/15 hover:border-[#F2A900]'
                    }`}
                  >
                    <div className="font-display font-bold text-sm mb-1">{sc.label}</div>
                    <p
                      className={`text-xs ${
                        isActive ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {sc.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Multilingual Pills */}
            <div className="pt-2">
              <div className="text-xs font-bold text-[#1E2A5A] mb-2 flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-[#2E8B57]" />
                Native Regional Script &amp; Voice Support:
              </div>
              <div className="flex flex-wrap gap-2">
                {copy.showcase.languages.map((l) => (
                  <span
                    key={l}
                    className="px-3 py-1 rounded-full bg-white border border-[#1E2A5A]/15 text-xs font-semibold text-[#1E2A5A]"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. TEAM & VISION + 11. PRESS & PARTNERS (HONEST PLACEHOLDERS) */}
      <section className="reveal-section py-20 px-4 sm:px-6 bg-white border-y border-[#1E2A5A]/10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 ivory-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="text-xs font-tech uppercase tracking-widest text-[#2E8B57] font-bold">
                {copy.team.eyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E2A5A] mt-1 mb-3">
                {copy.team.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {copy.team.mission}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-[#FBF8F2] border border-[#1E2A5A]/12">
              <img
                src={`${import.meta.env.BASE_URL}images/founder.jpg`}
                alt="Founder of SEVAGRAHA"
                loading="lazy"
                className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl object-cover object-top border border-[#F2A900]/50 shadow-md shrink-0 bg-[#F3EDE1]"
              />
              <div className="space-y-2 text-center sm:text-left">
                <span className="inline-block text-[10px] font-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#1E2A5A] text-[#F2A900] font-bold">
                  {lang === 'hi' ? 'संस्थापक • सेवाग्रह' : 'Founder • SEVAGRAHA'}
                </span>
                <div className="font-display text-lg font-bold text-[#1E2A5A]">
                  {lang === 'hi'
                    ? 'सेवा + अर्थ + LOKATION दृष्टिकोण'
                    : 'Founding Leadership & 4ALL Vision'}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === 'hi'
                    ? 'स्वतंत्र सलाहकार व सेवानिवृत्त न्यायिक निगरानी पैनल के साथ पारदर्शी सार्वजनिक अवसंरचना का निर्माण।'
                    : 'Building transparent national infrastructure alongside an independent advisory & retired judicial outflow oversight panel.'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 ivory-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-tech uppercase tracking-widest text-[#C85A32] font-bold">
                {copy.press.eyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E2A5A] mt-1 mb-3">
                {copy.press.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-5">{copy.press.note}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                'NGO Partner Slot 01',
                'FPO / SHG Collective Slot',
                'Civic / Municipal Partner',
                'Payment Gateway Partner',
                'CSR Foundation Partner',
                'Press & Media Kit',
              ].map((slot) => (
                <div
                  key={slot}
                  className="h-16 rounded-xl border border-dashed border-[#1E2A5A]/25 bg-[#FBF8F2] flex items-center justify-center text-center px-2 text-[11px] font-medium text-slate-500"
                >
                  [{slot}]
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section id="faq" className="reveal-section py-20 px-4 sm:px-6 bg-[#FBF8F2]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <span className="text-xs font-tech uppercase tracking-widest text-[#1E2A5A] font-bold">
              {copy.faq.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2A5A] mt-1">
              {copy.faq.title}
            </h2>
          </div>

          <div className="space-y-3">
            {copy.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="ivory-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-bold text-base text-[#1E2A5A]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C85A32] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-[#1E2A5A]/5 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA BAND */}
      <section className="reveal-section py-20 px-4 sm:px-6 bg-[#1E2A5A] text-[#FBF8F2]">
        <div className="mx-auto max-w-5xl text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            {copy.finalCta.title}
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
            {copy.finalCta.subtitle}
          </p>

          {!ctaSent ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (ctaName.trim() && ctaContact.trim()) setCtaSent(true);
              }}
              className="mx-auto max-w-3xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 text-left"
            >
              <input
                type="text"
                required
                value={ctaName}
                onChange={(e) => setCtaName(e.target.value)}
                placeholder={copy.finalCta.placeholderName}
                className="rounded-xl bg-white text-[#151D3B] px-3.5 py-3 text-xs sm:text-sm focus:outline-none"
              />
              <input
                type="text"
                required
                value={ctaContact}
                onChange={(e) => setCtaContact(e.target.value)}
                placeholder={copy.finalCta.placeholderContact}
                className="rounded-xl bg-white text-[#151D3B] px-3.5 py-3 text-xs sm:text-sm focus:outline-none"
              />
              <select
                value={ctaRole}
                onChange={(e) => setCtaRole(e.target.value)}
                aria-label={copy.finalCta.roleLabel}
                className="rounded-xl bg-white text-[#151D3B] px-3 py-3 text-xs sm:text-sm focus:outline-none"
              >
                <option>Citizen / Donor / Shopper</option>
                <option>NGO / Cause</option>
                <option>Lokartha Seller / SHG</option>
                <option>Volunteer</option>
                <option>CSR / Government</option>
              </select>
              <button
                type="submit"
                className="magnetic-btn rounded-xl bg-[#F2A900] text-[#151D3B] font-bold text-xs sm:text-sm py-3 px-4 cursor-pointer min-h-[44px]"
              >
                {copy.finalCta.submitBtn}
              </button>
            </form>
          ) : (
            <div className="mx-auto max-w-xl rounded-2xl bg-[#2E8B57]/25 border border-[#4ade80]/50 p-4 text-sm text-white">
              Thank you, <strong>{ctaName}</strong>! Your early-access interest ({ctaRole}) has
              been recorded.
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="https://wa.me/919999999999?text=Namaste%20Sevagraha"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E8B57] text-white text-xs font-bold hover:brightness-110"
            >
              <MessageCircle className="w-4 h-4" />
              {copy.finalCta.whatsappBtn}
            </a>
            <button
              type="button"
              onClick={() => onOpenWaitlist('Mobile App Early Access')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 border border-white/25 text-white text-xs font-bold hover:bg-white/20 cursor-pointer"
            >
              Download App (Waitlist)
            </button>
          </div>
        </div>
      </section>

      {/* 14. FOOTER */}
      <footer className="bg-[#111838] text-slate-300 py-12 px-4 sm:px-6 border-t border-white/10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-2">
            <div className="font-display text-xl font-extrabold text-white tracking-wide">
              SEVAGRAHA
            </div>
            <p className="text-xs text-[#FFD770]">{copy.footer.tagline}</p>
            <p className="text-xs text-slate-400">{copy.footer.legalNote}</p>
            <p className="text-xs text-slate-400">{copy.footer.grievance}</p>
          </div>

          <div className="md:col-span-4 text-xs space-y-2">
            <div className="font-bold text-white uppercase tracking-wider text-[11px]">
              Templates &amp; Governance
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigateView('cause')}
                className="hover:text-[#F2A900] cursor-pointer"
              >
                Cause Page Template
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('seller')}
                className="hover:text-[#F2A900] cursor-pointer"
              >
                Seller Page Template
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('story')}
                className="hover:text-[#F2A900] cursor-pointer"
              >
                Impact Story Template
              </button>
            </div>
            <div className="flex flex-wrap gap-3 text-slate-400 pt-1">
              <span>Privacy Policy (DPDP 2023)</span>
              <span>•</span>
              <span>Terms &amp; Refund Policy</span>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-2">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
              Language / भाषा
            </div>
            <div className="inline-flex rounded-xl bg-white/10 p-1">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  lang === 'en' ? 'bg-[#F2A900] text-[#151D3B]' : 'text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('hi')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  lang === 'hi' ? 'bg-[#F2A900] text-[#151D3B]' : 'text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
