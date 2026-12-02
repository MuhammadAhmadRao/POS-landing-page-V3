import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import GradientASCII from './GradientASCII';

/**
 * Shared animated POS-themed background for Login and Signup pages.
 * Combines the landing page's GradientASCII horizon with a subtle POS vector
 * tile pattern and floating animated POS SVGs (terminal, barcode scanner,
 * thermal receipt, and multi-branch cloud sync nodes).
 */
export default function PosAuthBackground() {
  const reduceMotion = useReducedMotion();

  const floatLoop = (yDelta, duration, delay = 0, rotateDelta = 0) =>
    reduceMotion
      ? {}
      : {
          animate: {
            y: [0, yDelta, 0],
            rotate: rotateDelta ? [0, rotateDelta, 0] : 0
          },
          transition: {
            duration,
            delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }
        };

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-50" aria-hidden="true">
      {/* Landing-page GradientASCII Horizon Layer */}
      <div className="absolute inset-x-0 top-0 h-[560px] sm:h-[640px]">
        <GradientASCII
          colors={['#ffffff', '#e0f2fe', '#7dd3fc', '#3b82f6', '#1d4ed8']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={17}
          density={0.55}
          glyphOpacity={0.34}
          gradientOpacity={0.44}
          glow={0.1}
          softness={0.75}
          scale={1.25}
          flow={0.38}
          speed={0.7}
          grain={0.03}
          mouseInteraction={true}
          scrambleRadius={0.11}
          clickEffect="wave"
          lightMode={true}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 55% at 50% 40%, rgba(248, 250, 252, 0.72) 0%, rgba(248, 250, 252, 0.32) 58%, rgba(248, 250, 252, 0) 100%)'
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-50 via-slate-50/85 to-transparent" />
      </div>

      {/* Subtle Seamless POS Vector Pattern (Terminals, Receipts, Barcodes, Card Tap) */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.055]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="manageo-pos-pattern" x="0" y="0" width="180" height="180" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#1e3a8a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {/* Mini POS Terminal */}
              <g transform="translate(24, 22)">
                <rect x="0" y="0" width="22" height="30" rx="3.5" />
                <line x1="4" y1="6" x2="18" y2="6" />
                <circle cx="7" cy="14" r="1" fill="#1e3a8a" />
                <circle cx="11" cy="14" r="1" fill="#1e3a8a" />
                <circle cx="15" cy="14" r="1" fill="#1e3a8a" />
                <circle cx="7" cy="19" r="1" fill="#1e3a8a" />
                <circle cx="11" cy="19" r="1" fill="#1e3a8a" />
                <circle cx="15" cy="19" r="1" fill="#1e3a8a" />
                <path d="M6 25h10" />
              </g>
              {/* Serrated Receipt */}
              <g transform="translate(114, 20)">
                <path d="M2 2v26l3.5-2.5L9 28l3.5-2.5L16 28l3.5-2.5L23 28V2H2z" />
                <line x1="6" y1="8" x2="18" y2="8" />
                <line x1="6" y1="13" x2="15" y2="13" />
                <line x1="6" y1="18" x2="12" y2="18" />
              </g>
              {/* Barcode */}
              <g transform="translate(22, 114)">
                <path d="M2 3v16M6 3v16M9 3v16M14 3v16M18 3v16M21 3v16M25 3v16" />
              </g>
              {/* Contactless Card */}
              <g transform="translate(110, 112)">
                <rect x="0" y="3" width="28" height="18" rx="3" />
                <line x1="0" y1="9" x2="28" y2="9" />
                <line x1="5" y1="15" x2="11" y2="15" />
              </g>
              {/* Connecting Grid Dots */}
              <circle cx="90" cy="90" r="1.5" fill="#1e3a8a" />
              <circle cx="90" cy="45" r="1" fill="#1e3a8a" />
              <circle cx="45" cy="90" r="1" fill="#1e3a8a" />
              <circle cx="135" cy="90" r="1" fill="#1e3a8a" />
              <circle cx="90" cy="135" r="1" fill="#1e3a8a" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#manageo-pos-pattern)" />
      </svg>

      {/* Ambient Radiant Glows */}
      <div className="absolute top-28 -left-24 w-96 h-96 bg-blue-400/15 rounded-full blur-3xl" />
      <div className="absolute bottom-12 -right-24 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl" />

      {/* 1. Floating Animated POS Terminal + Receipt + NFC Waves SVG (Left Edge) */}
      <motion.div
        className="hidden xl:block absolute left-6 2xl:left-14 top-32 w-40 opacity-65"
        {...floatLoop(-10, 5.5, 0, -1.5)}
      >
        <svg viewBox="0 0 160 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto drop-shadow-sm">
          {/* Sliding Thermal Receipt */}
          <motion.g
            animate={reduceMotion ? {} : { y: [4, -4, 4] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M44 52V14l6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4v38H44z"
              fill="#ffffff"
              stroke="#2563eb"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line x1="54" y1="26" x2="94" y2="26" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="54" y1="34" x2="84" y2="34" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
            <line x1="54" y1="42" x2="74" y2="42" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          </motion.g>

          {/* POS Terminal Body */}
          <rect x="28" y="48" width="92" height="122" rx="16" fill="#ffffff" stroke="#1e40af" strokeWidth="2.2" />
          <rect x="38" y="60" width="72" height="36" rx="7" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
          {/* Checkmark on Screen */}
          <path d="M60 78l7 7 15-15" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Keypad Dots */}
          {[112, 128, 144].map((cy) =>
            [52, 74, 96].map((cx) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#cbd5e1" />
            ))
          )}
          <rect x="50" y="154" width="48" height="6" rx="3" fill="#2563eb" opacity="0.85" />

          {/* Animated Contactless NFC Waves */}
          <motion.path
            d="M128 66c5 5 5 14 0 19"
            stroke="#06b6d4"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={reduceMotion ? {} : { opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M136 59c9 9 9 24 0 33"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={reduceMotion ? {} : { opacity: [0.15, 0.9, 0.15] }}
            transition={{ duration: 2, delay: 0.35, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </motion.div>

      {/* 2. Floating Animated Barcode + Laser Sweep SVG (Bottom Left) */}
      <motion.div
        className="hidden lg:block absolute left-8 2xl:left-16 bottom-16 w-44 opacity-60"
        {...floatLoop(8, 6.2, 0.6, 1.2)}
      >
        <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <rect x="8" y="12" width="164" height="86" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
          {/* Barcode Bars */}
          <g fill="#1e293b" opacity="0.8">
            <rect x="28" y="28" width="4" height="44" rx="1" />
            <rect x="36" y="28" width="2" height="44" rx="1" />
            <rect x="42" y="28" width="6" height="44" rx="1" />
            <rect x="52" y="28" width="3" height="44" rx="1" />
            <rect x="59" y="28" width="2" height="44" rx="1" />
            <rect x="65" y="28" width="7" height="44" rx="1" />
            <rect x="76" y="28" width="3" height="44" rx="1" />
            <rect x="83" y="28" width="5" height="44" rx="1" />
            <rect x="92" y="28" width="2" height="44" rx="1" />
            <rect x="98" y="28" width="6" height="44" rx="1" />
            <rect x="108" y="28" width="3" height="44" rx="1" />
            <rect x="115" y="28" width="7" height="44" rx="1" />
            <rect x="126" y="28" width="2" height="44" rx="1" />
            <rect x="132" y="28" width="5" height="44" rx="1" />
            <rect x="141" y="28" width="4" height="44" rx="1" />
            <rect x="149" y="28" width="3" height="44" rx="1" />
          </g>
          {/* Animated Laser Scan Beam */}
          <motion.line
            x1="20"
            x2="160"
            y1="34"
            y2="34"
            stroke="#06b6d4"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={reduceMotion ? {} : { y: [0, 36, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text x="90" y="87" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace" fontWeight="700">
            SKU • 8964001-PK
          </text>
        </svg>
      </motion.div>

      {/* 3. Floating Thermal Invoice + Paid Seal SVG (Top Right) */}
      <motion.div
        className="hidden xl:block absolute right-8 2xl:right-16 top-28 w-40 opacity-65"
        {...floatLoop(-9, 5.8, 0.4, 1.8)}
      >
        <svg viewBox="0 0 160 170" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path
            d="M28 18h104v130l-10-7-10 7-10-7-10 7-10-7-10 7-10-7-10 7-10-7-14 7V18z"
            fill="#ffffff"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="44" y="34" width="44" height="7" rx="3.5" fill="#2563eb" opacity="0.8" />
          <rect x="96" y="34" width="20" height="7" rx="3.5" fill="#10b981" opacity="0.3" />
          <line x1="44" y1="54" x2="116" y2="54" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="44" y1="68" x2="90" y2="68" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="102" y1="68" x2="116" y2="68" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="44" y1="82" x2="82" y2="82" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="102" y1="82" x2="116" y2="82" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="44" y1="96" x2="88" y2="96" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="102" y1="96" x2="116" y2="96" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="44" y1="112" x2="116" y2="112" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="44" y="122" width="38" height="8" rx="4" fill="#0f172a" opacity="0.75" />
          <rect x="92" y="122" width="24" height="8" rx="4" fill="#2563eb" opacity="0.85" />
        </svg>
      </motion.div>

      {/* 4. Floating Multi-Branch Cloud Sync SVG (Bottom Right) */}
      <motion.div
        className="hidden lg:block absolute right-8 2xl:right-16 bottom-16 w-44 opacity-60"
        {...floatLoop(10, 6.6, 0.9, -1.2)}
      >
        <svg viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          {/* Cloud Hub */}
          <path
            d="M66 52h50a14 14 0 0 0 2-27.8A20 20 0 0 0 80 18a18 18 0 0 0-17.5 14A12 12 0 0 0 66 52z"
            fill="#ffffff"
            stroke="#2563eb"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Branch Sync Connectors */}
          <path d="M90 52v18M68 52L42 78M112 52l26 26" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 4" />
          {/* Branch Register Nodes */}
          <rect x="24" y="78" width="36" height="24" rx="6" fill="#ffffff" stroke="#1e40af" strokeWidth="1.8" />
          <rect x="72" y="70" width="36" height="24" rx="6" fill="#ffffff" stroke="#10b981" strokeWidth="1.8" />
          <rect x="120" y="78" width="36" height="24" rx="6" fill="#ffffff" stroke="#1e40af" strokeWidth="1.8" />
          <motion.circle
            cx="90"
            cy="82"
            r="4"
            fill="#10b981"
            animate={reduceMotion ? {} : { scale: [1, 1.45, 1], opacity: [1, 0.45, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="42" cy="90" r="3.5" fill="#3b82f6" />
          <circle cx="138" cy="90" r="3.5" fill="#3b82f6" />
        </svg>
      </motion.div>
    </div>
  );
}

