import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GunDisassembly from './GunDisassembly';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

const featureCards = [
  { icon: '◈', title: 'PLAYER PROFILE', desc: 'Operator stats, loadouts & prestige', path: '/player-profile' },
  { icon: '◆', title: 'PLAYER RANK', desc: 'Competitive ladder & leaderboard', path: '/player-rank' },
  { icon: '⟳', title: 'GAME UPDATES', desc: 'Patch notes & weapon balance', path: '/game-updates' },
  { icon: '✦', title: 'SEASON', desc: 'Battle pass & season events', path: '/season-highlights' },
  { icon: '▶', title: 'HIGHLIGHTS', desc: 'Top plays & kill cams', path: '/game-highlights' },
  { icon: '◉', title: 'NEWS FEEDS', desc: 'Esports news & community hub', path: '/news-feeds' },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const particlesRef = useRef(null);

  useEffect(() => {
    // Particle animation
    const particles = particlesRef.current;
    if (!particles) return;

    const createParticle = () => {
      const p = document.createElement('div');
      p.className = 'hero-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (Math.random() * 6 + 4) + 's';
      p.style.animationDelay = Math.random() * 4 + 's';
      p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
      particles.appendChild(p);
      setTimeout(() => p.remove(), 10000);
    };

    const interval = setInterval(createParticle, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-wrapper" ref={heroRef}>
      {/* Background layers */}
      <div className="hero-bg-grid" />
      <div className="hero-bg-vignette" />
      <div className="hero-particles" ref={particlesRef} />

      {/* Hero main */}
      <section className="hero-main">
        <div className="page-container">
          <div className="hero-content">
            {/* Season badge */}
            <motion.div
              className="hero-badge ui-text"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="hero-badge-dot" />
              SEASON IV — DARK MERIDIAN — LIVE NOW
            </motion.div>

            {/* Main heading */}
            <motion.h1
              className="hero-title display"
              ref={titleRef}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="hero-title-line">OPERATOR</span>
              <span className="hero-title-line accent glow-orange">DASHBOARD</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Your complete tactical command center. Track stats, rank, season progress,
              and stay updated on every deployment.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="hero-ctas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <Link to="/player-profile" className="btn btn-primary" id="hero-cta-profile">
                VIEW PROFILE
              </Link>
              <Link to="/player-rank" className="btn btn-outline" id="hero-cta-rank">
                CHECK RANK
              </Link>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              className="hero-stats ui-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              <div className="hero-stat">
                <span className="hero-stat-value display">4.23</span>
                <span className="hero-stat-label">K/D RATIO</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <span className="hero-stat-value display">68.5%</span>
                <span className="hero-stat-label">WIN RATE</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <span className="hero-stat-value display">18.4K</span>
                <span className="hero-stat-label">KILLS</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="hero-scroll-indicator ui-text"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="hero-scroll-line" />
          <span>SCROLL TO DEPLOY</span>
        </motion.div>
      </section>

      {/* Gun Disassembly Section */}
      <GunDisassembly />

      {/* Feature Cards Grid */}
      <section className="hero-features page-section">
        <div className="page-container">
          <div className="section-label">OPERATOR BRIEFING</div>
          <h2 className="section-title" style={{ marginBottom: '48px' }}>
            YOUR <span className="text-orange">COMMAND</span><br />CENTER
          </h2>

          <div className="features-grid">
            {featureCards.map((card, i) => (
              <motion.div
                key={card.path}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link to={card.path} className="feature-card cod-card hud-corner" id={`feature-card-${i}`}>
                  <div className="feature-card-icon display">{card.icon}</div>
                  <h3 className="feature-card-title display">{card.title}</h3>
                  <p className="feature-card-desc">{card.desc}</p>
                  <div className="feature-card-arrow">→</div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
