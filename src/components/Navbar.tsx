import React from 'react';
import { Compass, Globe2, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { MULTILINGUAL_COPY, type LangCode } from '../data/sevagrahaData';

interface Props {
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenMatcher: () => void;
}

export const Navbar: React.FC<Props> = ({
  lang,
  onChangeLang,
  soundOn,
  onToggleSound,
  onOpenMatcher,
}) => {
  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl glass-panel rounded-2xl px-4 py-2.5 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-amber-400/40 shadow-lg shadow-amber-500/15">
            <img
              src={`${import.meta.env.BASE_URL}assets/sevagraha-emblem.jpg`}
              alt="Sevagraha Emblem"
              className="w-full h-full object-cover scale-125 group-hover:scale-135 transition-transform duration-500"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold tracking-wider text-base sm:text-lg bg-gradient-to-r from-amber-200 via-amber-400 to-teal-300 bg-clip-text text-transparent">
                SEVAGRAHA
              </span>
              <span className="hidden sm:inline-flex text-[10px] font-tech uppercase px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-400/30">
                4ALL
              </span>
            </div>
            <p className="text-[10px] text-slate-400 tracking-wider uppercase hidden sm:block">
              One Nation • One Application
            </p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-xs font-medium text-slate-300">
          <a href="#universe" className="hover:text-amber-300 transition-colors">
            3D Terrain &amp; Camps
          </a>
          <a href="#ontology" className="hover:text-amber-300 transition-colors">
            4ALL Framework
          </a>
          <a href="#bhandars" className="hover:text-amber-300 transition-colors">
            12 Bhandars
          </a>
          <a href="#lokeshan" className="hover:text-cyan-300 transition-colors flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            LOKESHAN &amp; DIGIPIN
          </a>
          <a href="#governance" className="hover:text-teal-300 transition-colors">
            Trust &amp; Judges
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Ambient Soundscape Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            title={soundOn ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              soundOn
                ? 'bg-teal-500/20 border-teal-400/50 text-teal-300'
                : 'bg-slate-900/80 border-slate-700/70 text-slate-400 hover:text-white'
            }`}
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Bhashini Language Switcher */}
          <div className="flex items-center bg-slate-900/80 border border-slate-700/70 rounded-xl p-0.5">
            <Globe2 className="w-3.5 h-3.5 text-cyan-400 ml-2 mr-1 hidden sm:block" />
            {(['en', 'hi', 'kn'] as LangCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`px-2 py-1 text-[11px] rounded-lg transition-all cursor-pointer ${
                  lang === code
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40 font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {MULTILINGUAL_COPY[code].langLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenMatcher}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 hover:brightness-110 transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">4ALL Matcher</span>
            <span className="sm:hidden">Match</span>
          </button>
        </div>
      </div>
    </header>
  );
};
