import React, { useMemo, useState } from 'react';
import {
  BrainCircuit,
  Compass,
  Crosshair,
  Grid,
  Navigation,
  Route,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { DIGIPIN_PINS, type DigipinPin, type SiteLang } from '../data/siteContent';
import type { GeoAiViewMode } from './three/LokationGlobe3D';
import {
  DIGIPIN4_GRID,
  decodeDigipin4,
  encodeDigipin4,
} from '../utils/digipin4';

interface Props {
  lang: SiteLang;
  selectedPin: DigipinPin;
  geoAiMode: GeoAiViewMode;
  onChangeGeoAiMode: (mode: GeoAiViewMode) => void;
  onSelectPin: (pin: DigipinPin) => void;
  onMatchesChange: (ids: string[]) => void;
}

// Haversine geodesic distance in km
function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const PRESET_QUERIES_EN = [
  'Match nearby artisans & kitchens within 100 km',
  'Detect rural school & health needs across DIGIPIN4',
  'Find Sevartha volunteer routes near metro hubs',
];

const PRESET_QUERIES_HI = [
  '100 किमी के भीतर कारीगर और रसोई मिलाएँ',
  'DIGIPIN4 ग्रिड में ग्रामीण स्कूल व स्वास्थ्य ज़रूरतें खोजें',
  'स्वयंसेवक व सामुदायिक सेवा मार्ग अनुकूलित करें',
];

export const LokationGeoAIPanel: React.FC<Props> = ({
  lang,
  selectedPin,
  geoAiMode,
  onChangeGeoAiMode,
  onSelectPin,
  onMatchesChange,
}) => {
  const [query, setQuery] = useState('');
  const [radiusKm, setRadiusKm] = useState<number>(1500);

  // Live DIGIPIN4 Codec interactive state
  const [latInput, setLatInput] = useState<string>(String(selectedPin.lat));
  const [lonInput, setLonInput] = useState<string>(String(selectedPin.lon));
  const [codeInput, setCodeInput] = useState<string>(selectedPin.digipin);
  const [activeGridLevel, setActiveGridLevel] = useState<number>(4); // Level 4 = DIGIPIN4 (~15.6 km)
  const [gpsNotice, setGpsNotice] = useState<string>('');

  // Sync codec inputs when user clicks a different pin on the 3D globe
  React.useEffect(() => {
    setLatInput(String(selectedPin.lat));
    setLonInput(String(selectedPin.lon));
    setCodeInput(selectedPin.digipin);
  }, [selectedPin]);

  const encoded = useMemo(() => {
    const la = parseFloat(latInput);
    const lo = parseFloat(lonInput);
    if (Number.isNaN(la) || Number.isNaN(lo)) {
      return encodeDigipin4(selectedPin.lat, selectedPin.lon);
    }
    return encodeDigipin4(la, lo);
  }, [latInput, lonInput, selectedPin]);

  const decoded = useMemo(() => decodeDigipin4(codeInput), [codeInput]);

  const activeStep =
    encoded.steps.find((s) => s.level === activeGridLevel) || encoded.steps[0];

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGpsNotice('Geolocation not supported in this browser.');
      return;
    }
    setGpsNotice('Detecting GPS coordinates locally...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const la = Number(pos.coords.latitude.toFixed(6));
        const lo = Number(pos.coords.longitude.toFixed(6));
        setLatInput(String(la));
        setLonInput(String(lo));
        const res = encodeDigipin4(la, lo);
        if (res.inBounds) {
          setCodeInput(res.code);
          setGpsNotice(`Offline DIGIPIN4 generated on-device: ${res.code}`);
        } else {
          setGpsNotice(
            'GPS outside India DIGIPIN bounding box (2.5°–38.5°N, 63.5°–99.5°E).'
          );
        }
      },
      () => {
        setGpsNotice('Location permission declined — using sample India coordinates.');
      },
      { timeout: 5000 }
    );
  };

  const presets = lang === 'hi' ? PRESET_QUERIES_HI : PRESET_QUERIES_EN;

  // Compute live GeoAI spatial proximity & cross-wing synergy matches
  const geoResults = useMemo(() => {
    const qLower = query.toLowerCase();

    const scored = DIGIPIN_PINS.map((pin) => {
      const distKm = Math.round(
        haversineKm(selectedPin.lat, selectedPin.lon, pin.lat, pin.lon)
      );
      let relevance = 60;

      if (pin.id !== selectedPin.id && pin.layer !== selectedPin.layer) {
        relevance += 18;
      }
      if (distKm <= radiusKm) {
        relevance += Math.max(0, Math.round(22 * (1 - distKm / Math.max(radiusKm, 1))));
      }
      if (
        qLower &&
        (pin.title.toLowerCase().includes(qLower) ||
          pin.summary.toLowerCase().includes(qLower) ||
          pin.layer.toLowerCase().includes(qLower) ||
          pin.cityState.toLowerCase().includes(qLower) ||
          (qLower.includes('artisan') && pin.layer === 'sellers') ||
          (qLower.includes('kitchen') && pin.layer === 'causes') ||
          (qLower.includes('school') && pin.layer === 'needs') ||
          (qLower.includes('health') && pin.layer === 'causes') ||
          (qLower.includes('volunteer') && pin.layer === 'volunteers'))
      ) {
        relevance += 20;
      }

      return {
        pin,
        distKm,
        score: Math.min(99, relevance),
        inRadius: distKm <= radiusKm,
      };
    })
      .filter((r) => r.inRadius)
      .sort((a, b) => b.score - a.score);

    return scored;
  }, [selectedPin, radiusKm, query]);

  React.useEffect(() => {
    onMatchesChange(geoResults.map((r) => r.pin.id));
  }, [geoResults, onMatchesChange]);

  return (
    <div className="mt-8 space-y-6">
      {/* 1. GeoAI Spatial Copilot */}
      <div className="rounded-3xl bg-[#0B112B] border border-cyan-400/25 p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-tech uppercase tracking-widest text-cyan-300 mb-1">
              <BrainCircuit className="w-4 h-4 text-[#F2A900]" />
              {lang === 'hi'
                ? 'GeoAI स्थानिक बुद्धिमत्ता इंजन (LOKATION + DIGIPIN4)'
                : 'GeoAI Spatial Intelligence Engine (LOKATION + DIGIPIN4)'}
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              {lang === 'hi'
                ? 'सही ज़रूरत को सही सहायता व विक्रेता से तुरंत जोड़ें'
                : 'Live Spatial Matching, Hotspot Detection & Route Optimization'}
            </h3>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10">
            {(
              [
                { id: 'routing', label: 'GeoAI Route Match', icon: Route },
                { id: 'heatmap', label: 'GeoAI Need Heatmap', icon: Compass },
                { id: 'grid', label: 'DIGIPIN4 Grid', icon: Navigation },
              ] as const
            ).map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChangeGeoAiMode(m.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    geoAiMode === m.id
                      ? 'bg-[#F2A900] text-[#151D3B]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-8 relative">
            <Sparkles className="w-4 h-4 text-[#F2A900] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'GeoAI से पूछें: जैसे "कारीगर", "रसोई", "school", या "Bengaluru"...'
                  : 'Ask GeoAI: e.g., "artisan", "kitchen", "school", "volunteer", or city...'
              }
              className="w-full rounded-xl bg-white/8 border border-white/15 pl-10 pr-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#F2A900]"
            />
          </div>

          <div className="lg:col-span-4 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5">
            <div className="flex items-center justify-between text-[11px] font-tech text-slate-300 mb-1">
              <span>GeoAI Isochrone Radius</span>
              <span className="text-[#FFD770] font-bold">
                {radiusKm >= 2000 ? 'Pan-India' : `${radiusKm} km`}
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={2200}
              step={50}
              value={radiusKm}
              onChange={(e) => setRadiusKm(Number(e.target.value))}
              className="w-full accent-[#F2A900] h-1 bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setQuery(p);
                if (p.includes('100')) setRadiusKm(150);
                else setRadiusKm(2000);
                onChangeGeoAiMode('routing');
              }}
              className="px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-200 text-[11px] hover:bg-cyan-500/20 transition-colors cursor-pointer"
            >
              {p}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {geoResults.slice(0, 3).map(({ pin, distKm, score }) => (
            <button
              key={pin.id}
              type="button"
              onClick={() => onSelectPin(pin)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                pin.id === selectedPin.id
                  ? 'bg-[#F2A900]/15 border-[#F2A900]'
                  : 'bg-white/5 border-white/10 hover:border-cyan-400/50'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-tech mb-1">
                <span className="text-cyan-300">
                  {distKm === 0 ? 'Anchor DIGIPIN' : `${distKm} km geodesic`}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#2E8B57]/30 text-[#4ade80] font-bold">
                  GeoAI Match {score}%
                </span>
              </div>
              <div className="font-display font-bold text-sm text-white mb-1">
                {lang === 'hi' ? pin.titleHi : pin.title}
              </div>
              <div className="text-[11px] text-slate-300">
                {pin.digipin} • {pin.cityState}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. LIVE OFFLINE DIGIPIN4 (4x4 RECURSIVE GRID) CODEC & MATRIX EXPLORER */}
      <div className="rounded-3xl bg-[#0B112B] border border-[#F2A900]/30 p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-tech uppercase tracking-widest text-[#F2A900] mb-1">
              <Grid className="w-4 h-4" />
              DIGIPIN4 Live Offline Engine (4&times;4 Hierarchical Grid • India Post / ISRO-NRSC Spec)
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Real-Time Lat/Lon &#8596; 10-Character DIGIPIN4 Codec (~3.8m &times; 3.8m Precision)
            </h3>
          </div>
          <button
            type="button"
            onClick={handleUseMyLocation}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs font-bold text-white hover:border-[#F2A900] cursor-pointer shrink-0"
          >
            <Crosshair className="w-4 h-4 text-[#F2A900]" />
            Use My GPS (On-Device)
          </button>
        </div>

        {gpsNotice && (
          <div className="mb-4 px-3.5 py-2 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-xs text-cyan-200">
            {gpsNotice}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Encoder / Decoder Inputs & 10-Level Breakdown */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-tech text-slate-400 mb-1">
                  Latitude (2.5° – 38.5°N)
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={latInput}
                  onChange={(e) => {
                    setLatInput(e.target.value);
                    const la = parseFloat(e.target.value);
                    const lo = parseFloat(lonInput);
                    if (!Number.isNaN(la) && !Number.isNaN(lo)) {
                      const res = encodeDigipin4(la, lo);
                      if (res.inBounds) setCodeInput(res.code);
                    }
                  }}
                  className="w-full rounded-xl bg-white/8 border border-white/15 px-3 py-2 text-sm font-tech text-white focus:outline-none focus:border-[#F2A900]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-tech text-slate-400 mb-1">
                  Longitude (63.5° – 99.5°E)
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={lonInput}
                  onChange={(e) => {
                    setLonInput(e.target.value);
                    const la = parseFloat(latInput);
                    const lo = parseFloat(e.target.value);
                    if (!Number.isNaN(la) && !Number.isNaN(lo)) {
                      const res = encodeDigipin4(la, lo);
                      if (res.inBounds) setCodeInput(res.code);
                    }
                  }}
                  className="w-full rounded-xl bg-white/8 border border-white/15 px-3 py-2 text-sm font-tech text-white focus:outline-none focus:border-[#F2A900]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-tech text-slate-400 mb-1">
                  Decode DIGIPIN4 Code
                </label>
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value.toUpperCase());
                    const d = decodeDigipin4(e.target.value);
                    if (d.valid) {
                      setLatInput(String(d.lat));
                      setLonInput(String(d.lon));
                    }
                  }}
                  className="w-full rounded-xl bg-white/8 border border-white/15 px-3 py-2 text-sm font-tech text-[#FFD770] focus:outline-none focus:border-[#F2A900]"
                />
              </div>
            </div>

            {/* Live Computed DIGIPIN4 Output Badge */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-tech text-slate-400">
                  10-Char DIGIPIN (4m &times; 4m Doorstep Cell)
                </div>
                <div className="font-tech text-2xl sm:text-3xl font-bold text-[#FFD770] tracking-wider">
                  {encoded.inBounds ? encoded.code : 'OUT OF INDIA GRID'}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-tech text-slate-400">
                  DIGIPIN4 Regional Block (4-Char)
                </div>
                <div className="font-tech text-lg font-bold text-cyan-300">
                  {encoded.inBounds ? encoded.compact.slice(0, 4) : '----'} • ~15.6 km
                </div>
              </div>
            </div>

            {/* 10 Recursive Subdivision Level Pills */}
            {encoded.inBounds && (
              <div>
                <div className="text-[11px] font-tech text-slate-400 mb-2">
                  Click any subdivision level (L1 &rarr; L10) to inspect its 4&times;4 grid matrix cell:
                </div>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                  {encoded.steps.map((s) => (
                    <button
                      key={s.level}
                      type="button"
                      onClick={() => setActiveGridLevel(s.level)}
                      className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                        activeGridLevel === s.level
                          ? 'bg-[#F2A900] text-[#151D3B] border-[#F2A900] font-extrabold'
                          : s.level <= 4
                          ? 'bg-cyan-500/12 text-cyan-200 border-cyan-400/30 hover:border-cyan-300'
                          : 'bg-white/5 text-slate-200 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div className="text-[9px] font-tech opacity-75">L{s.level}</div>
                      <div className="font-tech text-sm font-bold">{s.symbol}</div>
                    </button>
                  ))}
                </div>
                {activeStep && (
                  <div className="mt-2 text-xs text-slate-300 font-tech">
                    Level {activeStep.level}: Symbol <strong className="text-[#FFD770]">{activeStep.symbol}</strong>{' '}
                    (Row {activeStep.row + 1}, Col {activeStep.col + 1}) &bull; Resolution:{' '}
                    <span className="text-cyan-300">{activeStep.cellApproxSize}</span>
                    {decoded.valid && ` • Decoded Center: ${decoded.lat}°N, ${decoded.lon}°E`}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Interactive Visual 4x4 DIGIPIN Spiral Matrix */}
          <div className="lg:col-span-5 rounded-2xl bg-[#070B1E] border border-white/12 p-4">
            <div className="flex items-center justify-between text-[11px] font-tech text-slate-300 mb-3">
              <span>4&times;4 Anti-Clockwise Spiral Matrix</span>
              <span className="text-[#FFD770]">Level {activeGridLevel} Cell</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {DIGIPIN4_GRID.map((rowArr, rIdx) =>
                rowArr.map((sym, cIdx) => {
                  const isCell =
                    activeStep &&
                    activeStep.row === rIdx &&
                    activeStep.col === cIdx;
                  return (
                    <div
                      key={sym}
                      className={`h-14 rounded-xl border flex flex-col items-center justify-center transition-all ${
                        isCell
                          ? 'bg-[#F2A900] text-[#151D3B] border-[#F2A900] scale-105 shadow-lg shadow-[#F2A900]/30'
                          : 'bg-white/5 text-slate-200 border-white/10'
                      }`}
                    >
                      <span className="font-tech text-lg font-extrabold">{sym}</span>
                      <span className="text-[9px] font-tech opacity-65">
                        R{rIdx + 1}C{cIdx + 1}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
            <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
              Uses the official 16-symbol clarity alphabet (<code>2–9, C, F, J, K, L, M, P, T</code>)
              — running 100% offline in the browser for rural &amp; low-connectivity resilience.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-4 mt-4 border-t border-white/10">
          <ShieldCheck className="w-4 h-4 text-[#4ade80] shrink-0" />
          <span>
            Privacy-preserving GeoAI + DIGIPIN4: computes spatial matching on public DIGIPIN4
            grid cells on-device without storing Aadhaar or tracking individuals (DPDP Act 2023).
          </span>
        </div>
      </div>
    </div>
  );
};
