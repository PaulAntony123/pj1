import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './PlayerProfile.css';

const player = {
  username: 'Ghost_Reaper77',
  rank: 'Iridescent',
  rankLevel: 7,
  xp: 98450,
  xpToNext: 100000,
  operator: 'Ghost',
  kd: 4.23,
  winRate: 68.5,
  headshots: 2341,
  hoursPlayed: 1842,
  kills: 18432,
  deaths: 4358,
  wins: 847,
  losses: 390,
  prestige: 3,
  loadout: {
    primary: 'MTZ-762',
    secondary: 'X13 Auto',
    tactical: 'Stim',
    lethal: 'Semtex',
    perks: ['Ghost', 'Resolute', 'High Alert'],
  },
};

const rankColors = {
  Bronze: '#cd7f32',
  Silver: '#c0c0c0',
  Gold: '#C9A84C',
  Platinum: '#00b4d8',
  Diamond: '#7b2d8b',
  Crimson: '#D63031',
  Iridescent: '#FF6B00',
};

const matchHistory = [
  { map: 'Shipment', result: 'WIN', kills: 28, deaths: 4, score: '1.2K', mode: 'TDM' },
  { map: 'Rust', result: 'WIN', kills: 19, deaths: 7, score: '850', mode: 'DOM' },
  { map: 'Highrise', result: 'LOSS', kills: 12, deaths: 15, score: '540', mode: 'SnD' },
  { map: 'Scrapyard', result: 'WIN', kills: 24, deaths: 6, score: '1.1K', mode: 'TDM' },
  { map: 'Quarry', result: 'WIN', kills: 22, deaths: 8, score: '980', mode: 'KC' },
];

function StatCard({ value, label, accent }) {
  return (
    <motion.div
      className="profile-stat-card cod-card"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
    >
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: accent || 'var(--cod-white)', lineHeight: 1 }}>
        {value}
      </div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
}

export default function PlayerProfile() {
  const xpPercent = (player.xp / player.xpToNext) * 100;

  return (
    <div className="profile-page" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Header banner */}
      <div className="profile-banner">
        <div className="profile-banner-grid" />
        <div className="page-container">
          <div className="profile-header">
            {/* Avatar */}
            <motion.div
              className="profile-avatar-wrap hud-corner"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="profile-avatar">
                <svg viewBox="0 0 120 120" fill="none">
                  <circle cx="60" cy="60" r="58" fill="#1a1a22" stroke="#FF6B00" strokeWidth="2" />
                  {/* Ghost mask silhouette */}
                  <ellipse cx="60" cy="52" rx="22" ry="24" fill="#252530" />
                  <path d="M 38 52 Q 38 90 60 92 Q 82 90 82 52" fill="#252530" />
                  {/* Eye slots */}
                  <ellipse cx="50" cy="50" rx="8" ry="5" fill="var(--cod-black)" />
                  <ellipse cx="70" cy="50" rx="8" ry="5" fill="var(--cod-black)" />
                  <ellipse cx="50" cy="50" rx="5" ry="3" fill="#FF6B00" opacity="0.8" />
                  <ellipse cx="70" cy="50" rx="5" ry="3" fill="#FF6B00" opacity="0.8" />
                  {/* Skull mask details */}
                  <path d="M 50 65 L 70 65" stroke="#888" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 54 65 L 54 72" stroke="#888" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 60 65 L 60 72" stroke="#888" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 66 65 L 66 72" stroke="#888" strokeWidth="1.5" strokeLinecap="round" />
                  <text x="60" y="14" textAnchor="middle" fill="#FF6B00" fontSize="7" fontFamily="Rajdhani" fontWeight="700" letterSpacing="2">PRESTIGE III</text>
                </svg>
              </div>
              <div className="profile-avatar-rank badge badge-orange">{player.rank}</div>
            </motion.div>

            {/* Player info */}
            <motion.div
              className="profile-info"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="section-label">OPERATOR PROFILE</div>
              <h1 className="profile-username display">{player.username}</h1>
              <div className="profile-meta ui-text">
                <span className="badge badge-orange">PRESTIGE {player.prestige}</span>
                <span className="badge badge-gold">{player.operator}</span>
                <span className="badge badge-green">ONLINE</span>
              </div>

              {/* XP Bar */}
              <div className="profile-xp-section">
                <div className="profile-xp-header ui-text">
                  <span>SEASON XP</span>
                  <span className="text-orange">{player.xp.toLocaleString()} / {player.xpToNext.toLocaleString()}</span>
                </div>
                <div className="progress-bar" style={{ height: '6px' }}>
                  <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${xpPercent}%` }}
                    transition={{ delay: 0.5, duration: 1.2 }}
                  />
                </div>
                <div className="profile-xp-footer ui-text">
                  <span className="text-dim">{(player.xpToNext - player.xp).toLocaleString()} XP TO IRIDESCENT MAX</span>
                  <span className="text-orange">{xpPercent.toFixed(1)}%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="page-container page-section">
        <div className="section-label">COMBAT STATISTICS</div>
        <div className="profile-stats-grid">
          <StatCard value={player.kd} label="K/D RATIO" accent="var(--cod-orange)" />
          <StatCard value={`${player.winRate}%`} label="WIN RATE" accent="var(--cod-gold)" />
          <StatCard value={player.kills.toLocaleString()} label="TOTAL KILLS" />
          <StatCard value={player.headshots.toLocaleString()} label="HEADSHOTS" accent="var(--cod-red)" />
          <StatCard value={player.wins} label="WINS" accent="var(--cod-green)" />
          <StatCard value={`${player.hoursPlayed}h`} label="TIME PLAYED" />
        </div>

        {/* Loadout Section */}
        <div style={{ marginTop: '48px' }}>
          <div className="section-label">ACTIVE LOADOUT</div>
          <div className="loadout-grid">
            <div className="cod-card loadout-card">
              <div className="loadout-slot-label ui-text text-dim">PRIMARY</div>
              <div className="loadout-weapon display">{player.loadout.primary}</div>
              <div className="badge badge-orange" style={{ marginTop: '8px' }}>BATTLE RIFLE</div>
            </div>
            <div className="cod-card loadout-card">
              <div className="loadout-slot-label ui-text text-dim">SECONDARY</div>
              <div className="loadout-weapon display">{player.loadout.secondary}</div>
              <div className="badge badge-dim" style={{ marginTop: '8px' }}>PISTOL</div>
            </div>
            <div className="cod-card loadout-card">
              <div className="loadout-slot-label ui-text text-dim">TACTICAL</div>
              <div className="loadout-weapon display">{player.loadout.tactical}</div>
            </div>
            <div className="cod-card loadout-card">
              <div className="loadout-slot-label ui-text text-dim">LETHAL</div>
              <div className="loadout-weapon display">{player.loadout.lethal}</div>
            </div>
          </div>

          {/* Perks */}
          <div className="perks-section cod-card" style={{ marginTop: '16px' }}>
            <div className="loadout-slot-label ui-text text-dim" style={{ marginBottom: '16px' }}>PERKS</div>
            <div className="perks-list">
              {player.loadout.perks.map((perk, i) => (
                <motion.div
                  key={perk}
                  className="perk-badge badge badge-orange"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  {perk}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Match History */}
        <div style={{ marginTop: '48px' }}>
          <div className="section-label">RECENT MATCHES</div>
          <div className="match-history">
            {matchHistory.map((match, i) => (
              <motion.div
                key={i}
                className="match-row cod-card"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className={`match-result badge ${match.result === 'WIN' ? 'badge-green' : 'badge-red'}`}>
                  {match.result}
                </div>
                <div className="match-map display">{match.map}</div>
                <div className="match-mode badge badge-dim">{match.mode}</div>
                <div className="match-kd ui-text">
                  <span className="text-white">{match.kills}</span>
                  <span className="text-dim">/</span>
                  <span className="text-red">{match.deaths}</span>
                </div>
                <div className="match-score ui-text text-orange">{match.score}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
