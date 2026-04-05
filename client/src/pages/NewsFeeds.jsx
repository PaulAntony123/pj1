import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './NewsFeeds.css';

const news = [
  {
    id: 1,
    category: 'Updates',
    tag: 'PATCH',
    tagColor: 'var(--cod-orange)',
    title: "Season 4 'Dark Meridian' — Full Patch Notes",
    summary: "A new era of tactical warfare begins. Balance changes across 28 weapons, 3 new maps, and the debut of the Forsaken Operator bundle.",
    date: 'APR 01, 2026',
    readTime: '8 min',
    hot: true,
    aiSummary: 'Major season launch. MTZ-762 gets significant buffs. TAQ Evolvere magazine nerfed. Verdansk audio fix finally arrives.',
  },
  {
    id: 2,
    category: 'Esports',
    tag: 'ESPORTS',
    tagColor: 'var(--cod-gold)',
    title: "CDL Major 3 — Ghost Gaming Takes the Crown",
    summary: "Ghost Gaming secured Championship Point in a 5-game thriller against OpTic Texas. MVP award goes to 'Reaper' with a 1.94 series K/D.",
    date: 'MAR 28, 2026',
    readTime: '5 min',
    hot: true,
    aiSummary: 'Championship upset. Ghost Gaming\'s defensive playstyle dominated OpTic\'s aggressive push strategies.',
  },
  {
    id: 3,
    category: 'Events',
    tag: 'EVENT',
    tagColor: 'var(--cod-green)',
    title: "Operation: Blackout — Limited Event Live Now",
    summary: "Complete Operation: Blackout challenges to unlock the exclusive 'Phantom' operator skin and 'Void Caliber' weapon blueprint.",
    date: 'MAR 25, 2026',
    readTime: '3 min',
    hot: false,
    aiSummary: 'Free event with premium unlocks. Complete 10 challenges for the Phantom skin. Recommended before APR 15.',
  },
  {
    id: 4,
    category: 'Community',
    tag: 'COMMUNITY',
    tagColor: 'var(--cod-blue)',
    title: "Community Spotlight — 1 Million Clips Submitted",
    summary: "The Game Highlights feature reaches its first milestone. Top 100 clips of the month now live for voting in the Community Hub.",
    date: 'MAR 20, 2026',
    readTime: '4 min',
    hot: false,
    aiSummary: 'Player engagement at all-time high. Top clip by Ghost_Reaper77 has 12.8K votes.',
  },
  {
    id: 5,
    category: 'Updates',
    tag: 'RANKED',
    tagColor: 'var(--cod-gold)',
    title: "Ranked Play Changes — SBMM Revamp",
    summary: "SBMM algorithm updated to reduce smurfing. New Diamond I-V subdivisions added. Placement matches reduced from 10 to 5.",
    date: 'MAR 15, 2026',
    readTime: '6 min',
    hot: false,
    aiSummary: 'Controversial but necessary changes. New Diamond subdivisions give more player progression clarity.',
  },
  {
    id: 6,
    category: 'Events',
    tag: 'EVENT',
    tagColor: 'var(--cod-green)',
    title: "Double XP Weekend — April 5-7",
    summary: "Earn double XP and weapon XP across all modes this weekend. Ranked play is excluded. Battle Pass progression doubled.",
    date: 'APR 04, 2026',
    readTime: '2 min',
    hot: true,
    aiSummary: 'Best weekend to grind weapon camos. Focus on attachments and battle pass tiers.',
  },
];

const categories = ['ALL', 'Updates', 'Esports', 'Events', 'Community'];

const tickerItems = [
  '🔴 LIVE: Operation Blackout Event running • APR 5-15',
  '⚡ Double XP Weekend active NOW',
  '✦ CDL Major 4 begins APR 20 — Watch Party in-game',
  '🔫 MTZ-762 now top weapon after Season 4 patch',
  '◈ 1 Million clips submitted to Game Highlights',
];

export default function NewsFeeds() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [expanded, setExpanded] = useState(null);

  const filtered = activeCategory === 'ALL' ? news : news.filter(n => n.category === activeCategory);

  return (
    <div className="news-page" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Breaking News Ticker */}
      <div className="news-ticker" id="news-ticker">
        <div className="ticker-label ui-text">
          <span className="ticker-live-dot" />
          BREAKING
        </div>
        <div className="ticker-track">
          <div className="ticker-inner ui-text">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} className="ticker-item">{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="news-header">
        <div className="page-container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label">INTEL FEED</div>
            <h1 className="section-title">
              NEWS <span className="text-orange">FEEDS</span>
            </h1>
            <p className="news-subtitle">Latest updates from the frontlines — esports, events, community, and game updates.</p>
          </motion.div>
        </div>
      </div>

      <div className="page-container page-section">
        {/* Category Filter */}
        <div className="news-categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={`cat-btn btn ${activeCategory === cat ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setActiveCategory(cat)}
              id={`news-cat-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Article */}
        {activeCategory === 'ALL' && (
          <motion.div
            className="news-featured cod-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="news-featured-badge">
              <span className="badge badge-orange">HOT</span>
              <span className="badge" style={{ background: `${news[0].tagColor}20`, color: news[0].tagColor, border: `1px solid ${news[0].tagColor}40` }}>
                {news[0].tag}
              </span>
            </div>
            <h2 className="news-featured-title display">{news[0].title}</h2>
            <p className="news-featured-summary">{news[0].summary}</p>

            {/* AI Summary */}
            <div className="news-ai-summary">
              <div className="news-ai-label ui-text">
                <span className="text-gold">✦</span>
                AI BRIEF
                <span className="badge badge-gold">GEMINI</span>
              </div>
              <p>{news[0].aiSummary}</p>
            </div>

            <div className="news-featured-meta ui-text">
              <span className="text-dim">{news[0].date}</span>
              <span className="text-dim">·</span>
              <span className="text-dim">{news[0].readTime} READ</span>
              <span className="btn btn-outline" style={{ marginLeft: 'auto', padding: '8px 20px', fontSize: '0.7rem', cursor: 'pointer' }}>
                READ MORE →
              </span>
            </div>
          </motion.div>
        )}

        {/* News Grid */}
        <div className="news-grid">
          {filtered.map((article, i) => (
            <motion.div
              key={article.id}
              className="news-card cod-card"
              style={{ '--tag-color': article.tagColor }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4 }}
            >
              {/* Top */}
              <div className="news-card-top">
                <span
                  className="badge"
                  style={{
                    background: `${article.tagColor}15`,
                    color: article.tagColor,
                    border: `1px solid ${article.tagColor}40`,
                  }}
                >
                  {article.tag}
                </span>
                {article.hot && <span className="badge badge-red">🔥 HOT</span>}
              </div>

              {/* Content */}
              <h3 className="news-card-title display">{article.title}</h3>
              <p className="news-card-summary">{article.summary}</p>

              {/* Expandable AI summary */}
              <button
                className="news-ai-toggle ui-text"
                onClick={() => setExpanded(expanded === article.id ? null : article.id)}
                id={`expand-${article.id}`}
              >
                <span className="text-gold">✦</span>
                {expanded === article.id ? 'HIDE AI BRIEF' : 'AI BRIEF'}
              </button>

              {expanded === article.id && (
                <motion.div
                  className="news-ai-expanded"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  <p>{article.aiSummary}</p>
                </motion.div>
              )}

              {/* Footer */}
              <div className="news-card-footer ui-text">
                <span className="text-dim">{article.date}</span>
                <span className="badge badge-dim">{article.readTime} READ</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          className="newsletter-cta cod-card hud-corner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="newsletter-content">
            <div className="section-label">STAY UPDATED</div>
            <h2 className="newsletter-title display">
              OPERATOR <span className="text-orange">INTEL</span>
            </h2>
            <p className="newsletter-sub">Get patch notes, esports results, and event alerts delivered to your inbox.</p>
          </div>
          <div className="newsletter-form">
            <input
              type="email"
              className="newsletter-input ui-text"
              placeholder="ENTER EMAIL ADDRESS"
              id="newsletter-email"
            />
            <button className="btn btn-primary" id="newsletter-submit">
              DEPLOY →
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
