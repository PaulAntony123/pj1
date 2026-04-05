import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './SeasonHighlights.css';

const season = {
  number: 4,
  name: 'Dark Meridian',
  tagline: 'The shadow falls. The war begins anew.',
  startDate: 'APR 01, 2026',
  endDate: 'JUN 30, 2026',
  daysRemaining: 86,
  battlePassTier: 47,
  totalTiers: 100,
};

const seasonStats = [
  { label: 'TOTAL KILLS (Global)', value: '18.4B', icon: '💀' },
  { label: 'MATCHES PLAYED', value: '4.2B', icon: '🎮' },
  { label: 'TOP WEAPON', value: 'MTZ-762', icon: '🔫' },
  { label: 'MOST PLAYED MAP', value: 'Verdansk', icon: '🗺' },
  { label: 'SEASON XP EARNED', value: '982T', icon: '⚡' },
  { label: 'OPERATORS UNLOCKED', value: '14.8M', icon: '◈' },
];

const battlePassItems = [
  { tier: 1, name: 'Phantom Operator', type: 'OPERATOR', icon: '◈', rarity: 'rare', unlocked: true },
  { tier: 10, name: 'Void Knife Blueprint', type: 'WEAPON', icon: '🗡', rarity: 'uncommon', unlocked: true },
  { tier: 15, name: 'Void Caliber Blueprint', type: 'WEAPON', icon: '🔫', rarity: 'epic', unlocked: true },
  { tier: 25, name: 'Dark Meridian Loading Screen', type: 'COSMETIC', icon: '🖼', rarity: 'uncommon', unlocked: true },
  { tier: 30, name: '500 COD Points', type: 'CURRENCY', icon: '💰', rarity: 'common', unlocked: true },
  { tier: 40, name: 'Eclipse Vehicle Skin', type: 'VEHICLE', icon: '🚁', rarity: 'epic', unlocked: true },
  { tier: 47, name: '↓ YOUR POSITION', type: '', icon: '▼', rarity: 'current', unlocked: true, isCurrent: true },
  { tier: 50, name: 'Forsaken Operator', type: 'OPERATOR', icon: '◈', rarity: 'legendary', unlocked: false },
  { tier: 75, name: 'Obsidian Weapon Vault', type: 'WEAPON', icon: '🔫', rarity: 'legendary', unlocked: false },
  { tier: 100, name: 'Obsidian Ghost — Tier 100', type: 'OPERATOR', icon: '◈', rarity: 'ultra', unlocked: false },
];

const events = [
  { name: 'Operation: Blackout', status: 'LIVE', endDate: 'APR 15', icon: '◉', color: 'var(--cod-green)' },
  { name: 'Double XP Weekend', status: 'LIVE', endDate: 'APR 07', icon: '⚡', color: 'var(--cod-gold)' },
  { name: 'CDL Major 4 Watch Event', status: 'UPCOMING', endDate: 'APR 20', icon: '✦', color: 'var(--cod-orange)' },
  { name: 'Community Challenge Week', status: 'UPCOMING', endDate: 'APR 28', icon: '◆', color: 'var(--cod-blue)' },
];

const rarityColors = {
  common: '#888',
  uncommon: '#00b894',
  rare: '#0984e3',
  epic: '#9B59B6',
  legendary: '#C9A84C',
  ultra: '#FF6B00',
  current: '#FF6B00',
};

export default function SeasonHighlights() {
  const bpProgress = (season.battlePassTier / season.totalTiers) * 100;

  return (
    <div className="season-page" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Cinematic Banner */}
      <div className="season-banner">
        <div className="season-banner-bg">
          <div className="season-banner-gradient" />
        </div>
        <div className="page-container">
          <div className="season-banner-content">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="season-number ui-text">
                <span className="season-number-divider" />
                SEASON {season.number}
                <span className="season-number-divider" />
              </div>
              <h1 className="season-title display">{season.name.toUpperCase()}</h1>
              <p className="season-tagline">{season.tagline}</p>

              <div className="season-dates ui-text">
                <span>{season.startDate}</span>
                <span className="season-dates-arrow">——</span>
                <span>{season.endDate}</span>
                <div className="badge badge-orange">{season.daysRemaining} DAYS LEFT</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="page-container">
        {/* Global Season Stats */}
        <div className="page-section">
          <div className="section-label">SEASON STATISTICS</div>
          <div className="season-stats-grid">
            {seasonStats.map((stat, i) => (
              <motion.div
                key={i}
                className="season-stat-card cod-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="season-stat-icon">{stat.icon}</div>
                <div className="season-stat-value display">{stat.value}</div>
                <div className="season-stat-label ui-text">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Battle Pass */}
        <div style={{ marginBottom: '80px' }}>
          <div className="section-label">BATTLE PASS PROGRESS</div>
          <div className="bp-header-row">
            <div className="bp-progress-label ui-text">
              TIER <span className="text-orange">{season.battlePassTier}</span> / {season.totalTiers}
            </div>
            <div className="progress-bar" style={{ flex: 1 }}>
              <motion.div
                className="progress-fill"
                style={{ width: 0 }}
                animate={{ width: `${bpProgress}%` }}
                transition={{ delay: 0.3, duration: 1.5 }}
              />
            </div>
            <span className="bp-percent ui-text text-orange">{bpProgress.toFixed(0)}%</span>
          </div>

          <div className="bp-grid">
            {battlePassItems.map((item, i) => {
              const rColor = rarityColors[item.rarity];
              return (
                <motion.div
                  key={i}
                  className={`bp-item ${item.unlocked ? 'unlocked' : 'locked'} ${item.isCurrent ? 'current' : ''}`}
                  style={{ '--rarity-color': rColor }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: item.unlocked ? 1.05 : 1 }}
                >
                  <div className="bp-tier ui-text">TIER {item.tier}</div>
                  <div className="bp-icon">{item.icon}</div>
                  <div className="bp-name">{item.name}</div>
                  <div className="bp-type ui-text">{item.type}</div>
                  {!item.unlocked && <div className="bp-lock">🔒</div>}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Active Events */}
        <div style={{ marginBottom: '80px' }}>
          <div className="section-label">ACTIVE EVENTS</div>
          <div className="events-grid">
            {events.map((event, i) => (
              <motion.div
                key={i}
                className="event-card cod-card"
                style={{ '--event-color': event.color }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="event-icon" style={{ color: event.color }}>{event.icon}</div>
                <div className="event-info">
                  <div className="event-name display">{event.name}</div>
                  <div className="event-end ui-text text-dim">ENDS {event.endDate}</div>
                </div>
                <div className={`badge ${event.status === 'LIVE' ? 'badge-green' : 'badge-orange'}`}>
                  {event.status}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
