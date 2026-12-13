import { useState } from 'react';
import { Globe2, Menu, X } from 'lucide-react';
import { SITE_COPY, type SiteLang } from './data/siteContent';
import { HomePage, type PageView } from './pages/HomePage';
import { CauseTemplatePage } from './pages/CauseTemplatePage';
import { SellerTemplatePage } from './pages/SellerTemplatePage';
import { ImpactStoryTemplatePage } from './pages/ImpactStoryTemplatePage';
import { WaitlistModal } from './components/WaitlistModal';
import { DpdpConsentBanner } from './components/DpdpConsentBanner';

export function App() {
  const [lang, setLang] = useState<SiteLang>('en');
  const [view, setView] = useState<PageView>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [presetRole, setPresetRole] = useState<string | undefined>(undefined);

  const copy = SITE_COPY[lang];

  const openWaitlist = (role?: string) => {
    setPresetRole(role);
    setWaitlistOpen(true);
  };

  const navigateView = (next: PageView) => {
    setView(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FBF8F2] text-[#151D3B]">
      {/* Accessible Skip Link (WCAG 2.2 AA) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#F2A900] focus:text-[#151D3B] focus:font-bold"
      >
        Skip to main content
      </a>

      {/* Top Sticky Editorial Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#FBF8F2]/90 backdrop-blur-md border-b border-[#1E2A5A]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateView('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1E2A5A] flex items-center justify-center shadow-md border border-[#F2A900]/60">
              <span className="font-display font-extrabold text-[#F2A900] text-lg">स</span>
            </div>
            <div>
              <div className="font-display font-extrabold text-base sm:text-lg tracking-wide text-[#1E2A5A] leading-none">
                SEVAGRAHA
              </div>
              <div className="text-[10px] font-tech uppercase tracking-wider text-[#C85A32]">
                Seva • Artha • LOKATION
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold text-[#1E2A5A]">
            {view === 'home' ? (
              <>
                <a href="#problem" className="hover:text-[#C85A32] transition-colors">
                  {copy.nav.problem}
                </a>
                <a href="#pillars" className="hover:text-[#C85A32] transition-colors">
                  {copy.nav.pillars}
                </a>
                <a href="#lokation" className="hover:text-[#C85A32] transition-colors">
                  {copy.nav.lokation}
                </a>
                <a href="#trust" className="hover:text-[#C85A32] transition-colors">
                  {copy.nav.trust}
                </a>
                <a href="#partners" className="hover:text-[#C85A32] transition-colors">
                  {copy.nav.partners}
                </a>
              </>
            ) : (
              <button
                type="button"
                onClick={() => navigateView('home')}
                className="hover:text-[#C85A32] cursor-pointer"
              >
                &larr; Home
              </button>
            )}

            {/* Template Switcher Pills */}
            <div className="flex items-center gap-1 pl-3 border-l border-[#1E2A5A]/15">
              {(
                [
                  { id: 'cause', label: 'Cause' },
                  { id: 'seller', label: 'Seller' },
                  { id: 'story', label: 'Story' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => navigateView(t.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    view === t.id
                      ? 'bg-[#1E2A5A] text-white'
                      : 'bg-[#F3EDE1] text-[#1E2A5A] hover:bg-[#e8decb]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </nav>

          {/* Language Toggle & Primary Waitlist CTA */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#F3EDE1] rounded-xl p-0.5 border border-[#1E2A5A]/10">
              <Globe2 className="w-3.5 h-3.5 text-[#1E2A5A] ml-2 mr-1 hidden sm:block" />
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                  lang === 'en' ? 'bg-[#1E2A5A] text-white' : 'text-[#1E2A5A]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                  lang === 'hi' ? 'bg-[#1E2A5A] text-white' : 'text-[#1E2A5A]'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              onClick={() => openWaitlist()}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-[#F2A900] text-[#151D3B] text-xs font-extrabold hover:brightness-105 transition-all shadow-sm cursor-pointer min-h-[40px] items-center"
            >
              {copy.nav.waitlist}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              className="lg:hidden p-2 rounded-xl bg-[#F3EDE1] text-[#1E2A5A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FBF8F2] border-b border-[#1E2A5A]/15 px-4 py-4 space-y-3 text-sm font-semibold text-[#1E2A5A]">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => navigateView('home')}
                className="px-3 py-1.5 rounded-lg bg-[#F3EDE1]"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigateView('cause')}
                className="px-3 py-1.5 rounded-lg bg-[#F3EDE1]"
              >
                Cause Template
              </button>
              <button
                type="button"
                onClick={() => navigateView('seller')}
                className="px-3 py-1.5 rounded-lg bg-[#F3EDE1]"
              >
                Seller Template
              </button>
              <button
                type="button"
                onClick={() => navigateView('story')}
                className="px-3 py-1.5 rounded-lg bg-[#F3EDE1]"
              >
                Impact Story Template
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openWaitlist();
              }}
              className="w-full py-2.5 rounded-xl bg-[#F2A900] text-[#151D3B] font-bold text-xs"
            >
              {copy.nav.waitlist}
            </button>
          </div>
        )}
      </header>

      {/* Main Route View */}
      <div id="main-content">
        {view === 'home' && (
          <HomePage
            lang={lang}
            onChangeLang={setLang}
            onNavigateView={navigateView}
            onOpenWaitlist={openWaitlist}
          />
        )}
        {view === 'cause' && (
          <CauseTemplatePage
            lang={lang}
            onBack={() => navigateView('home')}
            onOpenWaitlist={openWaitlist}
          />
        )}
        {view === 'seller' && (
          <SellerTemplatePage
            lang={lang}
            onBack={() => navigateView('home')}
            onOpenWaitlist={openWaitlist}
          />
        )}
        {view === 'story' && (
          <ImpactStoryTemplatePage
            lang={lang}
            onBack={() => navigateView('home')}
            onOpenWaitlist={openWaitlist}
          />
        )}
      </div>

      <WaitlistModal
        open={waitlistOpen}
        presetRole={presetRole}
        lang={lang}
        onClose={() => setWaitlistOpen(false)}
      />

      <DpdpConsentBanner lang={lang} />
    </div>
  );
}

export default App;
