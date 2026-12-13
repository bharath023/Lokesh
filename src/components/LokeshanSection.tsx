import React, { useState } from 'react';
import { Compass, MapPin, Network, Radar, Sparkles } from 'lucide-react';
import {
  GEO_HIERARCHY,
  LOKESHAN_SAMPLE_NODES,
  SILO_DIMENSIONS,
} from '../data/sevagrahaData';
import { LokeshanGlobeCanvas } from './three/LokeshanGlobeCanvas';

export const LokeshanSection: React.FC = () => {
  const [activeSilo, setActiveSilo] = useState(0);
  const [activeNode, setActiveNode] = useState(0);

  return (
    <section id="lokeshan" className="relative py-24 px-4 sm:px-6 overflow-hidden">
      {/* Bespoke 3D Village-to-Metropolis LOKESHAN Backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <img
          src={`${import.meta.env.BASE_URL}assets/lokeshan-backdrop.jpg`}
          alt="LOKESHAN 3D Ecosystem"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040711] via-[#040711]/75 to-[#040711]" />
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs font-tech uppercase tracking-widest mb-4">
            <Radar className="w-3.5 h-3.5" />
            DIGIPIN + LOKESHAN Geo-Mapping &amp; 5 Population Silos
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
            From Hamlet &amp; Thanda to{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-teal-300 to-amber-300 bg-clip-text text-transparent">
              Every Corner of the Globe
            </span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-lg leading-relaxed">
            <strong>LOKESHAN</strong> pairs India&apos;s <strong>DIGIPIN</strong> spatial addressing
            with <strong>LGD</strong> &amp; <strong>ISO 3166</strong> codes — mapping members,
            civic assets (schools, temples, lakes, roads, water plants, forests), and all 5
            segmentation silos.
          </p>
        </div>

        {/* 3D Interactive Globe + DIGIPIN Live Node Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-stretch">
          <div className="lg:col-span-6 glass-panel rounded-3xl p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs font-tech uppercase tracking-wider text-cyan-300">
                <Compass className="w-4 h-4" />
                Interactive 3D LOKESHAN Lattice
              </div>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
                LGD + ISO 3166 + DIGIPIN
              </span>
            </div>
            <div className="flex-1 min-h-[380px]">
              <LokeshanGlobeCanvas activeSiloIndex={activeSilo} activeNodeIndex={activeNode} />
            </div>
          </div>

          <div className="lg:col-span-6 glass-panel rounded-3xl p-6 flex flex-col justify-between gap-5">
            <div>
              <h3 className="font-display text-xl font-bold text-white mb-1 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-400" />
                Live DIGIPIN &amp; Civic Asset Clusters
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-4">
                Select a node to inspect how Sevartha civic projects, Lokartha services, and
                Default Communities lock onto exact spatial grids.
              </p>

              <div className="space-y-3">
                {LOKESHAN_SAMPLE_NODES.map((node, idx) => {
                  const selected = idx === activeNode;
                  return (
                    <button
                      key={node.digipin}
                      type="button"
                      onClick={() => setActiveNode(idx)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-slate-900/95 border-cyan-400/70 shadow-lg shadow-cyan-500/10'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="font-display font-bold text-sm text-white">
                          {node.place}
                        </span>
                        <span className="font-tech text-[11px] px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                          DIGIPIN: {node.digipin}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 mb-1.5">
                        <span>{node.tier}</span>
                        <span>•</span>
                        <span
                          className={
                            node.type === 'sevartha' ? 'text-teal-300' : 'text-sky-300'
                          }
                        >
                          {node.bhandar}
                        </span>
                      </div>
                      <div className="text-xs text-slate-200">{node.status}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/25 text-xs text-amber-200/90">
              <strong>Default Community Rule (Section E4):</strong> Every individual is placed on
              enrolment into their State/UT (or overseas Country) Default Community in{' '}
              <strong>Jan Bhandar</strong>, moves seamlessly when joining chosen communities, and
              returns automatically if they leave all others.
            </div>
          </div>
        </div>

        {/* 5 Population Silos (Highlighting Culture Replacing Caste) */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-tech uppercase tracking-widest text-pink-300 mb-4">
            <Network className="w-4 h-4" />
            5-Layer Beneficiary &amp; Contributor Segmentation
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SILO_DIMENSIONS.map((silo, i) => (
              <button
                key={silo.name}
                type="button"
                onClick={() => setActiveSilo(i)}
                style={{
                  borderColor: activeSilo === i ? silo.accent : undefined,
                  boxShadow: activeSilo === i ? `0 0 24px ${silo.accent}33` : undefined,
                }}
                className={`text-left glass-panel perspective-card rounded-2xl p-4 border cursor-pointer ${
                  activeSilo === i ? 'bg-slate-900/95' : 'border-slate-800/80'
                }`}
              >
                <div
                  className="w-8 h-1 rounded-full mb-3"
                  style={{ backgroundColor: silo.accent }}
                />
                <div className="font-display font-bold text-sm text-white mb-0.5">
                  {silo.name}
                </div>
                <div
                  className="text-[11px] font-medium mb-2"
                  style={{ color: silo.accent }}
                >
                  {silo.subtitle}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{silo.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* 8-Tier Rural & Urban Hierarchy Matrix */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                8-Tier Rural &amp; Urban Geographic Architecture
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Country is universally mandatory; India residents declare State &amp; District
                (lower tiers optional; location edits rate-limited to protect local poll integrity).
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-tech text-[11px] uppercase">
                  <th className="py-2.5 pr-4">Tier</th>
                  <th className="py-2.5 pr-4">Rural Path</th>
                  <th className="py-2.5 pr-4">Urban Path</th>
                  <th className="py-2.5 pr-4">Standard Code</th>
                  <th className="py-2.5">Platform Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {GEO_HIERARCHY.map((row) => (
                  <tr key={row.level} className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-2.5 pr-4 font-tech text-amber-300">L{row.level}</td>
                    <td className="py-2.5 pr-4 font-medium text-white">{row.rural}</td>
                    <td className="py-2.5 pr-4 font-medium text-cyan-200">{row.urban}</td>
                    <td className="py-2.5 pr-4 font-tech text-xs text-slate-400">{row.code}</td>
                    <td className="py-2.5 text-slate-300">{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
