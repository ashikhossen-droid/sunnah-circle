import React from 'react';

export default function SunnahLogo({ size = 'md', showText = true, light = false }) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const textClasses = {
    sm: { title: 'text-lg', subtitle: 'text-[9px]' },
    md: { title: 'text-xl sm:text-2xl', subtitle: 'text-[10px]' },
    lg: { title: 'text-2xl sm:text-3xl', subtitle: 'text-xs' },
    xl: { title: 'text-3xl sm:text-4xl', subtitle: 'text-sm' }
  };

  const textConfig = textClasses[size] || textClasses.md;

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Exquisite Islamic Geometric Emblem (Rub El Hizb + Arch Monogram) */}
      <div className={`relative ${sizeClasses[size] || sizeClasses.md} flex-shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md"
        >
          <defs>
            {/* Emerald Gradient */}
            <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#065F46" />
              <stop offset="50%" stopColor="#047857" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>

            {/* Radiant Gold Gradient */}
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="40%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>

            {/* Inner Glow */}
            <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer Sunnah Circle Golden Halo */}
          <circle cx="50" cy="50" r="46" stroke="url(#goldGrad)" strokeWidth="1.5" strokeDasharray="4 2" opacity="0.85" />

          {/* Background Octagram Emblem (Rub El Hizb Geometric Motif) */}
          <rect 
            x="14" y="14" width="72" height="72" rx="14" 
            fill="url(#emeraldGrad)" 
            stroke="url(#goldGrad)" 
            strokeWidth="2.5" 
          />
          <rect 
            x="14" y="14" width="72" height="72" rx="14" 
            transform="rotate(45 50 50)" 
            fill="url(#emeraldGrad)" 
            fillOpacity="0.88"
            stroke="url(#goldGrad)" 
            strokeWidth="2" 
          />

          {/* Central Radial Aura */}
          <circle cx="50" cy="50" r="32" fill="url(#innerGlow)" />

          {/* Central Architectural Arch / Minaret Motif */}
          <path 
            d="M50 24 C44 32, 36 38, 36 52 C36 65, 42 74, 50 74 C58 74, 64 65, 64 52 C64 38, 56 32, 50 24 Z" 
            fill="none" 
            stroke="url(#goldGrad)" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />

          {/* Inner Golden Crescent & Star */}
          <path 
            d="M51 40 A 10 10 0 1 1 45 56 A 8 8 0 1 0 51 40 Z" 
            fill="url(#goldGrad)" 
          />
          <polygon 
            points="54,44 55.5,47.5 59,48 56.5,50.5 57,54 54,52 51,54 51.5,50.5 49,48 52.5,47.5" 
            fill="url(#goldGrad)" 
          />

          {/* Top Diamond Jewel */}
          <polygon 
            points="50,11 53,16 50,21 47,16" 
            fill="url(#goldGrad)" 
          />
        </svg>

        {/* Live Sparkle / Pulse Indicator */}
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 border-2 border-white shadow-xs animate-pulse"></span>
      </div>

      {/* Brand Text Hierarchy */}
      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-baseline">
            <span className={`${textConfig.title} font-black tracking-tight ${light ? 'text-white' : 'text-slate-900'} transition-colors`}>
              Sunnah<span className="text-[#047857] drop-shadow-xs">Circle</span>
            </span>
          </div>
          <span className={`${textConfig.subtitle} font-bold tracking-widest uppercase ${light ? 'text-amber-300' : 'text-amber-700'} -mt-0.5 flex items-center gap-1`}>
            <span>সুন্নাহ সার্কেল</span>
            <span className="opacity-60">•</span>
            <span>হালাল ও খাঁটি</span>
          </span>
        </div>
      )}
    </div>
  );
}
