import React from 'react';
import { motion } from 'framer-motion';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import './PlayerRank.css';

const ranks = [
  { name: 'Bronze', min: 0, max: 10000, color: '#cd7f32', icon: '●' },
  { name: 'Silver', min: 10000, max: 25000, color: '#c0c0c0', icon: '◆' },
  { name: 'Gold', min: 25000, max: 45000, color: '#C9A84C', icon: '★' },
  { name: 'Platinum', min: 45000, max: 65000, color: '#00b4d8', icon: '⬟' },
  { name: 'Diamond', min: 65000, max: 80000, color: '#9B59B6', icon: '◈' },
  { name: 'Crimson', min: 80000, max: 95000, color: '#D63031', icon: '⬡' },
  { name: 'Iridescent', min: 95000, max: 100000, color: '#FF6B00', icon: '✦' },
];

const leaderboard = [
  { rank: 1, username: 'REAPER_PRIME', kd: 8.91, wins: 1203, rating: 9872, change: 0 },
  { rank: 2, username: 'Ghost_Reaper77', kd: 4.23, wins: 847, rating: 8911, change: 1, isMe: true },
  { rank: 3, username: 'NightShade_X', kd: 4.01, wins: 891, rating: 8734, change: -1 },
  { rank: 4, username: 'Shadow_Wolf_X', kd: 3.87, wins: 623, rating: 8291, change: 2 },
  { rank: 5, username: 'PHANTOM_KL', kd: 3.72, wins: 712, rating: 8100, change: -1 },
  { rank: 6, username: 'APEX_STORM', kd: 3.55, wins: 657, rating: 7988, change: 0 },
  { rank: 7, username: 'IRONCLAD_99', kd: 3.44, wins: 601, rating: 7822, change: 3 },
  { rank: 8, username: 'ZERO_HOUR_77', kd: 3.21, wins: 589, rating: 7644, change: -2 },
  { rank: 9, username: 'SPECTRE_ELITE', kd: 3.08, wins: 543, rating: 7399, change: 1 },
  { rank: 10, username: 'VOID_RUNNER', kd: 2.98, wins: 512, rating: 7211, change: -1 },
];

const skillData = [
  { subject: 'Aim', value: 92 },
  { subject: 'Movement', value: 84 },
  { subject: 'Game Sense', value: 88 },
  { subject: 'Tactics', value: 79 },
  { subject: 'Clutch', value: 91 },
  { subject: 'Support', value: 72 },
];

const ratingHistory = [
  { week: 'W1', rating: 7800 },
  { week: 'W2', rating: 8100 },
  { week: 'W3', rating: 7950 },
  { week: 'W4', rating: 8400 },
  { week: 'W5', rating: 8750 },
  { week: 'W6', rating: 8600 },
  { week: 'W7', rating: 8911 },
];

const myRating = 8911;
const myRank = ranks.find(r => myRating >= r.min && myRating <= r.max) || ranks[6];
const progressInRank = ((myRating - myRank.min) / (myRank.max - myRank.min)) * 100;

export default function PlayerRank() {
  return (
    <div className="rank-page" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Header */}
      <div className="rank-header-banner">
        <div className="rank-banner-particles" />
        <div className="page-container">
          <div className="rank-hero">
            <motion.div
              className="rank-emblem-wrap"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <div className="rank-emblem" style={{ '--rank-color': myRank.color }}>
                <div className="rank-emblem-icon">{myRank.icon}</div>
                <div className="rank-emblem-name display">{myRank.name.toUpperCase()}</div>
                <div className="rank-emblem-rating ui-text">{myRating.toLocaleString()} SR</div>
              </div>
              <div className="rank-emblem-aura" style={{ background: `radial-gradient(circle, ${myRank.color}30, transparent 70%)` }} />
            </motion.div>

            <motion.div
              className="rank-hero-info"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="section-label">COMPETITIVE RANK</div>
              <h1 className="rank-hero-title display" style={{ color: myRank.color }}>
                {myRank.name.toUpperCase()}
              </h1>
              <p className="rank-hero-sub ui-text">
                TOP 2% — GLOBAL LEADERBOARD #2
              </p>

              <div className="rank-progress-section">
                <div className="rank-progress-header ui-text">
                  <span>RANK PROGRESS</span>
                  <span style={{ color: myRank.color }}>{myRating.toLocaleString()} / {myRank.max.toLocaleString()} SR</span>
                </div>
                <div className="progress-bar" style={{ height: '8px' }}>
                  <motion.div
                    className="progress-fill"
                    style={{ background: `linear-gradient(90deg, ${myRank.color}, ${myRank.color}99)` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${progressInRank}%` }}
                    transition={{ delay: 0.6, duration: 1.5 }}
                  />
                </div>
                <div className="rank-progress-footer ui-text">
                  <span className="text-dim">{(myRank.max - myRating).toLocaleString()} SR TO MAX</span>
                  <span style={{ color: myRank.color }}>{progressInRank.toFixed(1)}%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="page-container">
        {/* Rank Ladder */}
        <div className="page-section">
          <div className="section-label">RANK LADDER</div>
          <div className="rank-ladder">
            {[...ranks].reverse().map((rank, i) => {
              const isActive = rank.name === myRank.name;
              return (
                <motion.div
                  key={rank.name}
                  className={`rank-ladder-item ${isActive ? 'active' : ''}`}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  style={{ '--rank-color': rank.color }}
                >
                  <div className="rank-ladder-icon" style={{ color: rank.color }}>{rank.icon}</div>
                  <div className="rank-ladder-name display" style={{ color: isActive ? rank.color : 'var(--cod-gray)' }}>
                    {rank.name}
                  </div>
                  <div className="rank-ladder-range ui-text text-dim">
                    {rank.min.toLocaleString()} – {rank.max.toLocaleString()} SR
                  </div>
                  {isActive && <div className="rank-ladder-you badge" style={{ background: `${rank.color}20`, color: rank.color, border: `1px solid ${rank.color}60` }}>YOU ARE HERE</div>}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Charts Row */}
        <div className="rank-charts-row">
          {/* Radar */}
          <div className="cod-card rank-chart-card">
            <div className="rank-chart-title ui-text">SKILL BREAKDOWN</div>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={skillData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#8A8A96', fontSize: 11, fontFamily: 'Rajdhani', fontWeight: 600 }} />
                <Radar name="Skills" dataKey="value" stroke="#FF6B00" fill="#FF6B00" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Rating History */}
          <div className="cod-card rank-chart-card">
            <div className="rank-chart-title ui-text">RATING HISTORY (Season)</div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={ratingHistory}>
                <defs>
                  <linearGradient id="ratingGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FF6B00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" tick={{ fill: '#8A8A96', fontSize: 11, fontFamily: 'Rajdhani' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8A8A96', fontSize: 11, fontFamily: 'Rajdhani' }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                <Tooltip contentStyle={{ background: '#1a1a22', border: '1px solid rgba(255,107,0,0.3)', borderRadius: '4px', fontFamily: 'Rajdhani', color: '#F0EFE8' }} />
                <Area type="monotone" dataKey="rating" stroke="#FF6B00" strokeWidth={2} fill="url(#ratingGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="page-section">
          <div className="section-label">GLOBAL LEADERBOARD</div>
          <div className="leaderboard-table cod-card">
            <div className="leaderboard-header ui-text">
              <span>#</span>
              <span>OPERATOR</span>
              <span>K/D</span>
              <span>WINS</span>
              <span>RATING</span>
              <span>CHANGE</span>
            </div>
            {leaderboard.map((entry, i) => (
              <motion.div
                key={entry.rank}
                className={`leaderboard-row ${entry.isMe ? 'is-me' : ''}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <span className={`leaderboard-rank display ${entry.rank <= 3 ? 'top-3' : ''}`} style={{ color: entry.rank === 1 ? '#C9A84C' : entry.rank === 2 ? '#c0c0c0' : entry.rank === 3 ? '#cd7f32' : 'var(--cod-dim)' }}>
                  {entry.rank}
                </span>
                <span className="leaderboard-username ui-text">{entry.username}{entry.isMe ? ' (YOU)' : ''}</span>
                <span className="leaderboard-kd ui-text text-orange">{entry.kd}</span>
                <span className="leaderboard-wins ui-text">{entry.wins}</span>
                <span className="leaderboard-rating display">{entry.rating.toLocaleString()}</span>
                <span className={`leaderboard-change ui-text ${entry.change > 0 ? 'text-green' : entry.change < 0 ? 'text-red' : 'text-dim'}`}>
                  {entry.change > 0 ? `▲${entry.change}` : entry.change < 0 ? `▼${Math.abs(entry.change)}` : '—'}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
