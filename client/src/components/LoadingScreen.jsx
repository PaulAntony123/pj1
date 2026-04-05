import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './LoadingScreen.css';

const loadingMessages = [
  'AUTHENTICATING OPERATOR...',
  'LOADING TACTICAL DATA...',
  'ESTABLISHING SECURE CONNECTION...',
  'OPERATOR AUTHENTICATED.',
];

export default function LoadingScreen() {
  const [msgIdx, setMsgIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIdx(prev => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 600);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) { clearInterval(progressInterval); return 100; }
        return prev + Math.random() * 8 + 2;
      });
    }, 80);

    return () => { clearInterval(msgInterval); clearInterval(progressInterval); };
  }, []);

  return (
    <motion.div
      className="loading-screen scanlines"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background grid */}
      <div className="loading-grid" />

      {/* Main content */}
      <div className="loading-content">
        {/* Logo emblem */}
        <motion.div
          className="loading-emblem"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="60,5 110,30 110,90 60,115 10,90 10,30" stroke="#FF6B00" strokeWidth="2" fill="none" opacity="0.6" />
            <polygon points="60,15 100,35 100,85 60,105 20,85 20,35" stroke="#FF6B00" strokeWidth="1" fill="none" opacity="0.3" />
            <text x="60" y="72" textAnchor="middle" fill="#FF6B00" fontSize="36" fontFamily="Bebas Neue" fontWeight="bold">COD</text>
            <circle cx="60" cy="60" r="3" fill="#FF6B00" />
            <line x1="35" y1="60" x2="52" y2="60" stroke="#FF6B00" strokeWidth="1" opacity="0.6" />
            <line x1="68" y1="60" x2="85" y2="60" stroke="#FF6B00" strokeWidth="1" opacity="0.6" />
          </svg>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="loading-title display"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          GAMING HUB
        </motion.h1>

        <motion.p
          className="loading-subtitle ui-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          SEASON IV — DARK MERIDIAN
        </motion.p>

        {/* Progress */}
        <motion.div
          className="loading-progress-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="loading-progress-bar">
            <motion.div
              className="loading-progress-fill"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="loading-progress-info ui-text">
            <span className="loading-message">{loadingMessages[msgIdx]}</span>
            <span className="loading-percent">{Math.min(Math.round(progress), 100)}%</span>
          </div>
        </motion.div>
      </div>

      {/* Corner HUD decorations */}
      <div className="loading-hud-tl" />
      <div className="loading-hud-br" />
    </motion.div>
  );
}
