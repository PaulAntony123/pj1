import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './GunDisassembly.css';

gsap.registerPlugin(ScrollTrigger);

export default function GunDisassembly() {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: 'top top',
        end: '+=2500',
        pin: true,
        scrub: 1.5,
        anticipatePin: 1,
      },
    });

    // Phase 1 — Label appears
    tl.to('.gun-label', { opacity: 1, y: 0, duration: 0.3 }, 0)

    // Phase 2 — Parts explode / disassemble
    .to('.gun-stock',      { x: -160, y: 30, rotate: -18, opacity: 0.6, duration: 1 }, 0.2)
    .to('.gun-buffer',    { x: -120, y: -20, rotate: -8, opacity: 0.6, duration: 1 }, 0.25)
    .to('.gun-upper',     { y: -80, rotate: 5, opacity: 0.6, duration: 1 }, 0.3)
    .to('.gun-lower',     { y: 80, rotate: -3, opacity: 0.6, duration: 1 }, 0.3)
    .to('.gun-barrel',    { x: 180, y: -30, rotate: 10, opacity: 0.6, duration: 1 }, 0.2)
    .to('.gun-handguard', { x: 120, y: 30, rotate: 8, opacity: 0.6, duration: 1 }, 0.25)
    .to('.gun-magazine',  { y: 140, rotate: -12, opacity: 0.6, duration: 1 }, 0.35)
    .to('.gun-scope',     { x: 60, y: -120, rotate: 15, opacity: 0.6, duration: 1 }, 0.28)
    .to('.gun-muzzle',    { x: 220, rotate: 20, opacity: 0.6, duration: 1 }, 0.22)
    .to('.gun-grip',      { x: -80, y: 100, rotate: -25, opacity: 0.6, duration: 1 }, 0.32)

    // Phase 3 — Labels appear for each part
    .to('.part-labels', { opacity: 1, duration: 0.4 }, 1.0)

    // Phase 4 — Reassemble
    .to('.gun-stock',      { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1 }, 1.8)
    .to('.gun-buffer',    { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1 }, 1.85)
    .to('.gun-upper',     { y: 0, rotate: 0, opacity: 1, duration: 1 }, 1.9)
    .to('.gun-lower',     { y: 0, rotate: 0, opacity: 1, duration: 1 }, 1.9)
    .to('.gun-barrel',    { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1 }, 1.85)
    .to('.gun-handguard', { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1 }, 1.9)
    .to('.gun-magazine',  { y: 0, rotate: 0, opacity: 1, duration: 1 }, 1.95)
    .to('.gun-scope',     { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1 }, 1.88)
    .to('.gun-muzzle',    { x: 0, rotate: 0, opacity: 1, duration: 1 }, 1.82)
    .to('.gun-grip',      { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1 }, 1.92)
    .to('.part-labels', { opacity: 0, duration: 0.3 }, 2.0)

    // Final assembled glow
    .to('.gun-assembled-glow', { opacity: 1, scale: 1.05, duration: 0.5 }, 2.6)
    .to('.gun-ready-text', { opacity: 1, y: 0, duration: 0.4 }, 2.7);

  }, { scope: containerRef });

  return (
    <div className="gun-section-wrapper" ref={wrapperRef}>
      <div className="gun-section" ref={containerRef}>
        {/* Background */}
        <div className="gun-bg-glow" />

        {/* Top text */}
        <div className="gun-header">
          <div className="section-label">TACTICAL BRIEFING</div>
          <h2 className="gun-section-title display">
            WEAPON <span className="text-orange">SYSTEM</span>
          </h2>
          <p className="gun-section-sub ui-text">SCROLL TO DISASSEMBLE & REASSEMBLE</p>
        </div>

        {/* Gun SVG Assembly */}
        <div className="gun-stage">
          <div className="gun-assembled-glow" />

          <svg
            className="gun-svg"
            viewBox="0 0 700 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Stock */}
            <g className="gun-part gun-stock">
              <rect x="30" y="110" width="100" height="40" rx="4" fill="#1e1e24" stroke="#FF6B00" strokeWidth="1.5" />
              <rect x="30" y="115" width="100" height="4" rx="2" fill="#FF6B00" opacity="0.4" />
              <line x1="50" y1="130" x2="110" y2="130" stroke="#555" strokeWidth="1" />
              <line x1="50" y1="135" x2="110" y2="135" stroke="#555" strokeWidth="1" />
              <circle cx="45" cy="130" r="6" fill="#2a2a33" stroke="#FF6B00" strokeWidth="1" />
            </g>

            {/* Buffer tube */}
            <g className="gun-part gun-buffer">
              <rect x="128" y="122" width="50" height="16" rx="8" fill="#252530" stroke="#666" strokeWidth="1" />
            </g>

            {/* Lower receiver */}
            <g className="gun-part gun-lower">
              <path d="M175 130 L340 130 L340 160 L290 175 L200 175 L175 155 Z" fill="#1a1a22" stroke="#FF6B00" strokeWidth="1.5" />
              <rect x="195" y="155" width="30" height="20" rx="2" fill="#141420" stroke="#555" strokeWidth="1" />
            </g>

            {/* Grip */}
            <g className="gun-part gun-grip">
              <path d="M280 160 L300 160 L305 210 L275 210 Z" fill="#1a1a22" stroke="#666" strokeWidth="1" />
              <rect x="278" y="175" width="24" height="20" rx="2" fill="#141420" />
            </g>

            {/* Magazine */}
            <g className="gun-part gun-magazine">
              <rect x="218" y="170" width="38" height="65" rx="4" fill="#1e1e28" stroke="#FF6B00" strokeWidth="1.5" />
              <rect x="222" y="180" width="30" height="8" rx="2" fill="#FF6B00" opacity="0.2" />
              <rect x="222" y="192" width="30" height="3" rx="1" fill="#555" />
              <rect x="222" y="198" width="30" height="3" rx="1" fill="#555" />
              <rect x="222" y="204" width="30" height="3" rx="1" fill="#555" />
            </g>

            {/* Upper receiver */}
            <g className="gun-part gun-upper">
              <rect x="175" y="95" width="185" height="38" rx="4" fill="#1e1e28" stroke="#FF6B00" strokeWidth="1.5" />
              <rect x="185" y="100" width="165" height="6" rx="2" fill="#FF6B00" opacity="0.15" />
              {/* Picatinny rail */}
              {[0,1,2,3,4,5,6,7,8,9].map(i => (
                <rect key={i} x={190 + i * 15} y="97" width="10" height="5" rx="1" fill="#2a2a35" stroke="#444" strokeWidth="0.5" />
              ))}
            </g>

            {/* Scope */}
            <g className="gun-part gun-scope">
              <rect x="240" y="74" width="80" height="26" rx="10" fill="#252530" stroke="#C9A84C" strokeWidth="1.5" />
              <circle cx="260" cy="87" r="8" fill="#0d0d14" stroke="#C9A84C" strokeWidth="1" />
              <circle cx="260" cy="87" r="4" fill="#1a2a3a" />
              <circle cx="260" cy="87" r="1.5" fill="#C9A84C" opacity="0.8" />
              <rect x="240" y="98" width="80" height="4" rx="2" fill="#1a1a22" stroke="#666" strokeWidth="0.5" />
            </g>

            {/* Handguard */}
            <g className="gun-part gun-handguard">
              <rect x="355" y="110" width="140" height="40" rx="3" fill="#1a1a22" stroke="#555" strokeWidth="1" />
              {[0,1,2,3,4,5,6].map(i => (
                <rect key={i} x={360 + i * 20} y="112" width="8" height="4" rx="1" fill="#2a2a33" stroke="#444" strokeWidth="0.5" />
              ))}
              {[0,1,2,3,4,5,6].map(i => (
                <rect key={i} x={360 + i * 20} y="143" width="8" height="4" rx="1" fill="#2a2a33" stroke="#444" strokeWidth="0.5" />
              ))}
              {[0,1,2,3,4].map(i => (
                <rect key={i} x="356" y={116 + i * 6} width="4" height="4" rx="1" fill="#2a2a33" stroke="#444" strokeWidth="0.5" />
              ))}
            </g>

            {/* Barrel */}
            <g className="gun-part gun-barrel">
              <rect x="490" y="120" width="170" height="20" rx="3" fill="#252530" stroke="#666" strokeWidth="1" />
              <rect x="490" y="122" width="170" height="3" fill="#333" />
              {[0,1,2,3,4].map(i => (
                <line key={i} x1={500 + i * 32} y1="120" x2={500 + i * 32} y2="140" stroke="#444" strokeWidth="1" />
              ))}
            </g>

            {/* Muzzle device */}
            <g className="gun-part gun-muzzle">
              <rect x="656" y="116" width="36" height="28" rx="3" fill="#1e1e28" stroke="#FF6B00" strokeWidth="1.5" />
              {[0,1,2,3].map(i => (
                <rect key={i} x="658" y={118 + i * 6} width="32" height="3" fill="#2a2a35" />
              ))}
            </g>

            {/* Part labels (hidden until scroll) */}
            <g className="part-labels" style={{ opacity: 0 }}>
              <text x="80" y="105" fill="#FF6B00" fontSize="9" fontFamily="Rajdhani" fontWeight="700" textAnchor="middle" letterSpacing="1">STOCK</text>
              <text x="237" y="190" fill="#FF6B00" fontSize="9" fontFamily="Rajdhani" fontWeight="700" textAnchor="middle" letterSpacing="1">MAGAZINE</text>
              <text x="280" y="68" fill="#C9A84C" fontSize="9" fontFamily="Rajdhani" fontWeight="700" textAnchor="middle" letterSpacing="1">SCOPE</text>
              <text x="425" y="105" fill="#888" fontSize="9" fontFamily="Rajdhani" fontWeight="700" textAnchor="middle" letterSpacing="1">HANDGUARD</text>
              <text x="570" y="115" fill="#888" fontSize="9" fontFamily="Rajdhani" fontWeight="700" textAnchor="middle" letterSpacing="1">BARREL</text>
              <text x="675" y="112" fill="#FF6B00" fontSize="9" fontFamily="Rajdhani" fontWeight="700" textAnchor="middle" letterSpacing="1">MUZZLE</text>
              <text x="291" y="220" fill="#888" fontSize="9" fontFamily="Rajdhani" fontWeight="700" textAnchor="middle" letterSpacing="1">GRIP</text>
            </g>
          </svg>

          {/* Label overlay */}
          <div className="gun-label ui-text">
            <span className="gun-label-name">MTZ-762</span>
            <span className="gun-label-type">BATTLE RIFLE — DISASSEMBLY SEQUENCE</span>
          </div>

          {/* Ready text */}
          <div className="gun-ready-text display">
            WEAPON READY
          </div>
        </div>

        {/* Stats row */}
        <div className="gun-specs ui-text">
          <div className="gun-spec">
            <span className="gun-spec-label">DAMAGE</span>
            <div className="progress-bar" style={{ width: '120px' }}>
              <div className="progress-fill" style={{ width: '85%' }} />
            </div>
            <span className="gun-spec-val">85</span>
          </div>
          <div className="gun-spec">
            <span className="gun-spec-label">FIRE RATE</span>
            <div className="progress-bar" style={{ width: '120px' }}>
              <div className="progress-fill" style={{ width: '55%' }} />
            </div>
            <span className="gun-spec-val">55</span>
          </div>
          <div className="gun-spec">
            <span className="gun-spec-label">RANGE</span>
            <div className="progress-bar" style={{ width: '120px' }}>
              <div className="progress-fill" style={{ width: '90%' }} />
            </div>
            <span className="gun-spec-val">90</span>
          </div>
          <div className="gun-spec">
            <span className="gun-spec-label">CONTROL</span>
            <div className="progress-bar" style={{ width: '120px' }}>
              <div className="progress-fill" style={{ width: '70%' }} />
            </div>
            <span className="gun-spec-val">70</span>
          </div>
        </div>
      </div>
    </div>
  );
}
