import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './GameHighlights.css';

const highlights = [
  {
    id: 1,
    player: 'Ghost_Reaper77',
    title: '5-Piece on Shipment',
    kills: 5,
    weapon: 'MTZ-762',
    map: 'Shipment',
    votes: 12847,
    mode: 'TDM',
    mvp: true,
    duration: '0:12',
    color: 'var(--cod-orange)',
  },
  {
    id: 2,
    player: 'REAPER_PRIME',
    title: 'Quad Kill from Rooftop',
    kills: 4,
    weapon: 'FJX Imperium',
    map: 'Rust',
    votes: 9321,
    mode: 'DOM',
    mvp: false,
    duration: '0:08',
    color: 'var(--cod-gold)',
  },
  {
    id: 3,
    player: 'NightShade_X',
    title: 'Cross-Map Quickscope',
    kills: 1,
    weapon: 'FJX Imperium',
    map: 'Highrise',
    votes: 7699,
    mode: 'SnD',
    mvp: false,
    duration: '0:05',
    color: 'var(--cod-blue)',
  },
  {
    id: 4,
    player: 'Shadow_Wolf_X',
    title: 'Throwing Knife Clutch — SnD Ace',
    kills: 1,
    weapon: 'Throwing Knife',
    map: 'Scrapyard',
    votes: 6453,
    mode: 'SnD',
    mvp: false,
    duration: '0:04',
    color: '#9B59B6',
  },
  {
    id: 5,
    player: 'APEX_STORM',
    title: 'Mounted Triple in 3 Seconds',
    kills: 3,
    weapon: 'Holger 556',
    map: 'Quarry',
    votes: 5210,
    mode: 'TDM',
    mvp: false,
    duration: '0:06',
    color: 'var(--cod-green)',
  },
  {
    id: 6,
    player: 'IRONCLAD_99',
    title: 'Double Shotgun Swap',
    kills: 2,
    weapon: 'Lockwood 680',
    map: 'Favela',
    votes: 4120,
    mode: 'DOM',
    mvp: false,
    duration: '0:07',
    color: 'var(--cod-red)',
  },
];

function KillCountDots({ kills }) {
  return (
    <div className="kill-dots">
      {Array.from({ length: kills }).map((_, i) => (
        <span key={i} className="kill-dot" />
      ))}
    </div>
  );
}

function RadarAnimation() {
  return (
    <div className="radar-wrap">
      <div className="radar-ring" />
      <div className="radar-ring ring-2" />
      <div className="radar-sweep" />
      <div className="radar-center" />
    </div>
  );
}

export default function GameHighlights() {
  const [voted, setVoted] = useState({});
  const [votes, setVotes] = useState(highlights.reduce((acc, h) => ({ ...acc, [h.id]: h.votes }), {}));
  const [filter, setFilter] = useState('ALL');

  const modes = ['ALL', 'TDM', 'DOM', 'SnD', 'KC'];

  const filtered = filter === 'ALL' ? highlights : highlights.filter(h => h.mode === filter);

  const handleVote = (id) => {
    if (voted[id]) return;
    setVoted(prev => ({ ...prev, [id]: true }));
    setVotes(prev => ({ ...prev, [id]: prev[id] + 1 }));
  };

  return (
    <div className="highlights-page" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Header */}
      <div className="highlights-header">
        <div className="page-container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label">KILL CAM VAULT</div>
            <h1 className="section-title">
              GAME <span className="text-orange">HIGHLIGHTS</span>
            </h1>
            <p className="highlights-subtitle">Top community clips voted by operators worldwide. Season IV highlights.</p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="highlights-top-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="cod-card highlights-top-stat">
              <RadarAnimation />
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cod-orange)' }}>1M+</div>
                <div className="stat-label">CLIPS SUBMITTED</div>
              </div>
            </div>
            <div className="cod-card highlights-top-stat">
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cod-gold)' }}>12.8K</div>
              <div className="stat-label">TOP VOTES THIS SEASON</div>
            </div>
            <div className="cod-card highlights-top-stat">
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cod-green)' }}>247</div>
              <div className="stat-label">MVP PLAYS WEEK</div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="page-container page-section">
        {/* Mode filter */}
        <div className="highlights-filters ui-text">
          {modes.map(mode => (
            <button
              key={mode}
              className={`filter-btn btn ${filter === mode ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setFilter(mode)}
              id={`filter-${mode}`}
            >
              {mode}
            </button>
          ))}
        </div>

        {/* Main featured highlight */}
        <motion.div
          className="featured-highlight cod-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {highlights[0].mvp && (
            <div className="mvp-banner ui-text">
              <span>✦</span> MVP PLAY OF THE SEASON
            </div>
          )}
          <div className="featured-video-area" style={{ '--clip-color': highlights[0].color }}>
            <div className="featured-video-bg">
              <div className="killcam-hud-tl ui-text">KILLCAM</div>
              <div className="killcam-hud-br ui-text">{highlights[0].duration}</div>
              <div className="featured-video-icon">▶</div>
            </div>
            <div className="featured-label">
              <h2 className="featured-title display">{highlights[0].title.toUpperCase()}</h2>
              <div className="featured-meta ui-text">
                <span className="text-orange">{highlights[0].player}</span>
                <span className="text-dim">·</span>
                <span>{highlights[0].map}</span>
                <KillCountDots kills={highlights[0].kills} />
                <span className="text-dim">{highlights[0].kills} KILLS</span>
              </div>
            </div>
          </div>
          <div className="featured-footer">
            <div className="featured-weapon badge badge-orange">{highlights[0].weapon}</div>
            <div className="featured-vote">
              <button
                className={`vote-btn btn ${voted[highlights[0].id] ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => handleVote(highlights[0].id)}
                id="vote-featured"
              >
                {voted[highlights[0].id] ? '▲ VOTED' : '▲ UPVOTE'}
              </button>
              <span className="vote-count display">{votes[highlights[0].id].toLocaleString()}</span>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="highlights-grid">
          {filtered.slice(1).map((clip, i) => (
            <motion.div
              key={clip.id}
              className="highlight-card cod-card"
              style={{ '--clip-color': clip.color }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              {/* Thumbnail area */}
              <div className="highlight-thumb">
                <div className="highlight-thumb-bg" />
                <div className="highlight-thumb-play">▶</div>
                <div className="highlight-thumb-duration ui-text">{clip.duration}</div>
                <div className="highlight-kills display" style={{ color: clip.color }}>
                  {clip.kills}K
                </div>
              </div>

              {/* Info */}
              <div className="highlight-body">
                <h3 className="highlight-title display">{clip.title}</h3>
                <div className="highlight-meta ui-text">
                  <span className="text-gray">{clip.player}</span>
                  <span className="badge badge-dim">{clip.mode}</span>
                </div>
                <div className="highlight-meta ui-text" style={{ marginTop: '4px' }}>
                  <span className="text-dim">{clip.map}</span>
                  <span className="badge" style={{ background: `${clip.color}15`, color: clip.color, border: `1px solid ${clip.color}40` }}>
                    {clip.weapon}
                  </span>
                </div>
              </div>

              {/* Vote */}
              <div className="highlight-footer">
                <button
                  className={`vote-btn-sm btn ${voted[clip.id] ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => handleVote(clip.id)}
                  id={`vote-clip-${clip.id}`}
                >
                  {voted[clip.id] ? '▲' : '▲'}
                </button>
                <span className="ui-text" style={{ fontSize: '0.8rem', fontWeight: '700' }}>
                  {votes[clip.id].toLocaleString()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
