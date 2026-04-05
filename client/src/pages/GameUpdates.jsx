import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './GameUpdates.css';

const updates = [
  {
    version: '4.0.1',
    date: 'APR 01, 2026',
    title: 'Season 4 Launch — Dark Meridian',
    subtitle: 'Major update bringing new maps, weapons, game modes, and operator bundles.',
    changes: [
      { type: 'buff', weapon: 'MTZ-762', desc: 'Increased ADS speed by 7%. Now more competitive at mid-range.' },
      { type: 'nerf', weapon: 'TAQ Evolvere', desc: 'Reduced magazine capacity from 100 to 75 rounds. Drum was too dominant.' },
      { type: 'buff', weapon: 'Holger 556', desc: 'Improved horizontal recoil control by 12%. Better for longer engagements.' },
      { type: 'nerf', weapon: 'FJX Imperium', desc: 'Reduced 1-shot headshot kill range by 15m to normalize sniping distances.' },
      { type: 'fix', weapon: 'All', desc: 'Fixed audio desync bug in Verdansk map causing footstep sound dropouts.' },
      { type: 'new', weapon: 'Stormbreaker', desc: 'New SMG added to ground loot pool. Fast fire rate, low damage.' },
    ],
    aiAnalysis: 'The MTZ-762 buff makes it a top-tier pick for ranked. Expect widespread use in upcoming CDL events. The TAQ Evolvere nerf balances LMGs without destroying viability.',
  },
  {
    version: '3.9.5',
    date: 'MAR 15, 2026',
    title: 'Mid-Season Balance Patch',
    subtitle: 'Addressing community feedback on weapon parity and map balance issues.',
    changes: [
      { type: 'nerf', weapon: 'Rival-9', desc: 'Reduced close-range time-to-kill by 18ms to better differentiate SMG classes.' },
      { type: 'buff', weapon: 'Kastov 762', desc: 'Reduced vertical recoil by 12%. Improved hipfire accuracy.' },
      { type: 'fix', weapon: 'All', desc: 'Resolved spawn logic issues on Shipment resulting in spawn traps.' },
    ],
    aiAnalysis: 'Rival-9 was dominating close-range lobbies. This nerf shifts power back to longer-range SMGs like the Lachmann Sub.',
  },
  {
    version: '3.9.0',
    date: 'MAR 01, 2026',
    title: 'Season 3 — Operation Blackout',
    subtitle: 'Season 3 launches with the Blackout operator and 2 new maps.',
    changes: [
      { type: 'buff', weapon: 'X13 Auto', desc: 'Added 3-round burst fire mode via new attachment. Changes the weapon class entirely.' },
      { type: 'nerf', weapon: 'BAS-P', desc: 'Increased minimum damage range by 5m. Formerly dominated every distance.' },
      { type: 'buff', weapon: 'Signal 50', desc: 'Increased bullet velocity by 8%. Improved long-range shot registration.' },
    ],
    aiAnalysis: 'The X13 Auto burst mode attachment is likely to see heavy use in creative loadouts. Excellent as a secondary for sniper classes.',
  },
];

const typeConfig = {
  buff: { label: 'BUFF', color: 'var(--cod-green)', bg: 'rgba(0,184,148,0.1)', border: 'rgba(0,184,148,0.3)', icon: '▲' },
  nerf: { label: 'NERF', color: 'var(--cod-red)', bg: 'rgba(214,48,49,0.1)', border: 'rgba(214,48,49,0.3)', icon: '▼' },
  fix: { label: 'FIX', color: 'var(--cod-blue)', bg: 'rgba(9,132,227,0.1)', border: 'rgba(9,132,227,0.3)', icon: '⚙' },
  new: { label: 'NEW', color: 'var(--cod-gold)', bg: 'rgba(201,168,76,0.1)', border: 'rgba(201,168,76,0.3)', icon: '★' },
};

export default function GameUpdates() {
  const [expanded, setExpanded] = useState(0);

  return (
    <div className="updates-page" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Header */}
      <div className="updates-header">
        <div className="page-container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label">INTEL BRIEFING</div>
            <h1 className="section-title">
              GAME <span className="text-orange">UPDATES</span>
            </h1>
            <p className="updates-subtitle">Weapon balance, bug fixes, and patch notes — all in one place.</p>
          </motion.div>
        </div>
      </div>

      <div className="page-container page-section">
        {/* Version Timeline */}
        <div className="updates-timeline">
          {updates.map((update, idx) => (
            <motion.div
              key={update.version}
              className="update-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              {/* Timeline connector */}
              <div className="update-timeline-col">
                <div className={`update-node ${idx === 0 ? 'active' : ''}`} />
                {idx < updates.length - 1 && <div className="update-connector" />}
              </div>

              {/* Card */}
              <div className="update-card cod-card" style={{ flex: 1 }}>
                {/* Header */}
                <button
                  className="update-card-header"
                  onClick={() => setExpanded(expanded === idx ? -1 : idx)}
                  id={`update-toggle-${idx}`}
                >
                  <div className="update-version-tag badge badge-orange">{update.version}</div>
                  <div className="update-info">
                    <h2 className="update-title display">{update.title}</h2>
                    <p className="update-subtitle-text ui-text">{update.subtitle}</p>
                    <div className="update-meta ui-text">
                      <span className="text-dim">{update.date}</span>
                      <span className="badge badge-dim">{update.changes.length} CHANGES</span>
                    </div>
                  </div>
                  <div className={`update-toggle ${expanded === idx ? 'open' : ''}`}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </button>

                {/* Expanded changes */}
                <AnimatePresence>
                  {expanded === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="update-changes">
                        <div className="divider" />
                        {update.changes.map((change, ci) => {
                          const cfg = typeConfig[change.type];
                          return (
                            <motion.div
                              key={ci}
                              className="change-row"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: ci * 0.05 }}
                            >
                              <div
                                className="change-type badge"
                                style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}
                              >
                                {cfg.icon} {cfg.label}
                              </div>
                              <div className="change-weapon display">{change.weapon}</div>
                              <div className="change-desc">{change.desc}</div>
                            </motion.div>
                          );
                        })}

                        {/* AI Analysis */}
                        <div className="ai-analysis">
                          <div className="ai-analysis-label ui-text">
                            <span className="text-gold">✦</span>
                            AI IMPACT ANALYSIS
                            <span className="badge badge-gold">GEMINI</span>
                          </div>
                          <p className="ai-analysis-text">{update.aiAnalysis}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
