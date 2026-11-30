import React from 'react';
import { EVENT } from '../event';

/**
 * Official Christ King College crest. On dark backgrounds use `medallion`
 * so its brown/maroon artwork and motto sit on a cream disc and stay legible.
 */
export function CollegeLogo({ className = 'w-24', medallion = false }: { className?: string; medallion?: boolean }) {
  const img = (
    <img
      src={EVENT.logo}
      alt={`${EVENT.college} crest — Light to the World`}
      className={medallion ? 'w-[78%] h-auto' : 'w-full h-auto'}
      draggable={false}
    />
  );
  if (!medallion) return <div className={className}>{img}</div>;
  return (
    <div className={`${className} aspect-square rounded-full bg-gold-gradient p-[3px] shadow-[0_10px_40px_-6px_rgba(0,0,0,0.8),0_0_40px_-10px_rgba(234,219,186,0.5)]`}>
      <div className="h-full w-full rounded-full bg-paper border border-gold-700/40 flex items-center justify-center">{img}</div>
    </div>
  );
}

/** College-style crest: a lyre beneath a cross, framed by a laurel wreath. */
export function Crest({ className = 'w-20 h-20' }: { className?: string }) {
  const leaves = Array.from({ length: 7 });
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" stroke="currentColor" aria-hidden="true">
      {/* Laurel */}
      {[-1, 1].map((side) => (
        <g key={side} transform={side === 1 ? 'translate(120 0) scale(-1 1)' : undefined}>
          <path d="M 44 104 C 18 92 10 64 22 36" strokeWidth="1.4" strokeLinecap="round" />
          {leaves.map((_, i) => {
            const t = i / (leaves.length - 1);
            const y = 98 - t * 58;
            const x = 34 - Math.sin(t * Math.PI) * 14 - t * 4;
            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx="3.2"
                ry="7"
                transform={`rotate(${-35 + t * 30} ${x} ${y})`}
                fill="currentColor"
                fillOpacity="0.85"
                stroke="none"
              />
            );
          })}
        </g>
      ))}
      {/* Cross */}
      <path d="M 60 12 L 60 34 M 53 19 L 67 19" strokeWidth="2.6" strokeLinecap="round" />
      {/* Lyre */}
      <path
        d="M 46 44 C 38 52 40 70 50 80 L 70 80 C 80 70 82 52 74 44"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="42" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="75" cy="42" r="2.6" fill="currentColor" stroke="none" />
      <path d="M 46 50 L 74 50" strokeWidth="2.2" strokeLinecap="round" />
      {[53, 58, 62, 67].map((x) => (
        <path key={x} d={`M ${x} 50 L ${x} 80`} strokeWidth="0.9" />
      ))}
      <path d="M 50 80 L 70 80 L 66 88 L 54 88 Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Thin gold rule with a centred ornament. */
export function Divider({ className = '', symbol = 'star' }: { className?: string; symbol?: 'star' | 'note' }) {
  return (
    <div className={`flex items-center justify-center gap-4 w-full ${className}`} aria-hidden="true">
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-gold-500/70" />
      {symbol === 'star' ? (
        <svg className="w-4 h-4 text-gold-500" viewBox="0 0 100 100" fill="currentColor">
          <path d="M 50 4 L 60 40 L 96 50 L 60 60 L 50 96 L 40 60 L 4 50 L 40 40 Z" />
        </svg>
      ) : (
        <span className="font-serif text-xl leading-none text-gold-600">♪</span>
      )}
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-gold-500/70" />
    </div>
  );
}

/** Filigree corner used on the paper card (rotate for each corner). */
export function Corner({ className = '' }: { className?: string }) {
  return (
    <svg className={`w-14 h-14 md:w-20 md:h-20 text-gold-600 pointer-events-none ${className}`} viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M 6 60 L 6 6 L 60 6" strokeWidth="1.6" />
      <path d="M 14 44 L 14 14 L 44 14" strokeWidth="0.8" />
      <path d="M 14 14 C 30 18 40 28 44 44 C 30 40 20 30 14 14 Z" fill="currentColor" fillOpacity="0.14" strokeWidth="1" />
      <circle cx="6" cy="6" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="60" cy="6" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="6" cy="60" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Crescendo hairpin ( < ) — the musical mark the show is named after. */
export function Hairpin({ className = 'w-40' }: { className?: string }) {
  return (
    <svg className={`${className} h-auto text-gold-600`} viewBox="0 0 200 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M 6 12 L 194 3 M 6 12 L 194 21" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="6" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A short five-line staff with notes climbing upward — a visual crescendo. */
export function StaffFlourish({ className = 'w-64', flip = false }: { className?: string; flip?: boolean }) {
  const notes = [
    { x: 46, y: 34 }, { x: 74, y: 30 }, { x: 102, y: 26 }, { x: 130, y: 20 }, { x: 158, y: 14 },
  ];
  return (
    <svg
      className={`${className} h-auto text-gold-600`}
      viewBox="0 0 200 44"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <defs>
        <linearGradient id="staff-fade" x1="0" x2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="0.2" stopColor="currentColor" stopOpacity="0.7" />
          <stop offset="0.8" stopColor="currentColor" stopOpacity="0.7" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[10, 16, 22, 28, 34].map((y) => (
        <path key={y} d={`M 0 ${y} L 200 ${y}`} stroke="url(#staff-fade)" strokeWidth="0.6" />
      ))}
      {notes.map(({ x, y }, i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="4.2" ry="3" transform={`rotate(-22 ${x} ${y})`} fill="currentColor" stroke="none" />
          <path d={`M ${x + 3.8} ${y - 1} L ${x + 3.8} ${y - 18}`} strokeWidth="1.1" />
        </g>
      ))}
      <path d="M 77.8 11 L 105.8 7" strokeWidth="2.4" />
      <path d="M 133.8 1 Q 142 6 140 12" strokeWidth="1.1" />
    </svg>
  );
}

/** Velvet wax seal with a gold "DC" monogram. */
export function WaxSeal({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <div className={`${className} relative`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-[0_8px_14px_rgba(0,0,0,0.55)]">
        <defs>
          <radialGradient id="wax" cx="38%" cy="32%" r="75%">
            <stop offset="0" stopColor="#b3304a" />
            <stop offset="0.55" stopColor="#7a1428" />
            <stop offset="1" stopColor="#3f0815" />
          </radialGradient>
        </defs>
        <path
          d="M50 3 C58 5 62 2 69 7 C76 11 81 9 85 16 C90 23 95 26 95 35 C96 43 99 48 96 56 C93 64 95 70 89 77 C83 84 82 89 73 92 C65 95 60 98 50 97 C41 98 35 95 27 92 C18 89 16 84 11 77 C5 70 6 63 4 55 C2 47 4 41 6 34 C8 25 12 22 17 15 C22 9 27 10 33 6 C39 3 43 4 50 3 Z"
          fill="url(#wax)"
        />
        <circle cx="50" cy="50" r="34" fill="none" stroke="#e7c98d" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="1.5 3" />
        <circle cx="50" cy="50" r="29" fill="none" stroke="#2b0610" strokeOpacity="0.35" strokeWidth="2" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-deco font-bold text-[1.45em] leading-none text-gold-gradient">
        DC
      </span>
    </div>
  );
}

/** Slowly rising flecks of gold across the whole page. */
export function GoldDust({ count = 28 }: { count?: number }) {
  const specks = React.useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        top: `${(i * 53) % 100}%`,
        size: 1 + ((i * 7) % 3),
        style: {
          '--d': `${10 + ((i * 13) % 12)}s`,
          '--dx': `${((i * 17) % 40) - 20}px`,
          '--o': `${0.25 + ((i * 11) % 5) / 10}`,
          animationDelay: `${-((i * 1.7) % 12)}s`,
        } as React.CSSProperties,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {specks.map((s, i) => (
        <span
          key={i}
          className="dust absolute rounded-full bg-gold-200 shadow-[0_0_6px_1px_rgba(234,219,186,0.6)]"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, ...s.style }}
        />
      ))}
    </div>
  );
}

/** Theatre pelmet: velvet swags trimmed with gold braid and tassels at each join. */
export function Pelmet({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      {/* Top band */}
      <div className="relative h-5 bg-gradient-to-b from-velvet-900 to-velvet-700">
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gold-gradient opacity-90" />
      </div>
      <svg className="block w-full h-[64px] -mt-px drop-shadow-[0_10px_14px_rgba(0,0,0,0.65)]" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pelmet-velvet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6a1124" />
            <stop offset="0.55" stopColor="#86182f" />
            <stop offset="1" stopColor="#4a0b19" />
          </linearGradient>
          <linearGradient id="pelmet-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff6dc" />
            <stop offset="0.5" stopColor="#c6a76b" />
            <stop offset="1" stopColor="#836030" />
          </linearGradient>
          <pattern id="pelmet-swag" width="180" height="64" patternUnits="userSpaceOnUse">
            {/* swag body */}
            <path d="M 0 0 H 180 V 10 Q 90 66 0 10 Z" fill="url(#pelmet-velvet)" />
            {/* folds */}
            <path d="M 8 6 Q 90 50 172 6" stroke="#2b0610" strokeOpacity="0.45" strokeWidth="2" fill="none" />
            <path d="M 14 3 Q 90 34 166 3" stroke="#2b0610" strokeOpacity="0.35" strokeWidth="1.6" fill="none" />
            <path d="M 10 8 Q 90 44 170 8" stroke="#c84a64" strokeOpacity="0.25" strokeWidth="1" fill="none" />
            {/* gold braid hem */}
            <path d="M 0 10 Q 90 66 180 10" stroke="url(#pelmet-gold)" strokeWidth="2.6" fill="none" />
            <path d="M 0 10 Q 90 66 180 10" stroke="#4e361c" strokeWidth="2.6" strokeDasharray="1 4" strokeOpacity="0.45" fill="none" />
            {/* tassels at the joins (half at each edge so they tile seamlessly) */}
            {[0, 180].map((x) => (
              <g key={x}>
                <path d={`M ${x} 10 L ${x} 24`} stroke="url(#pelmet-gold)" strokeWidth="1.6" />
                <circle cx={x} cy="26" r="3.4" fill="url(#pelmet-gold)" />
                <path d={`M ${x - 3.5} 29 L ${x - 6} 50 Q ${x} 54 ${x + 6} 50 L ${x + 3.5} 29 Z`} fill="url(#pelmet-gold)" />
                <path d={`M ${x} 30 L ${x} 50`} stroke="#674a26" strokeOpacity="0.5" strokeWidth="0.7" />
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="64" fill="url(#pelmet-swag)" />
      </svg>
    </div>
  );
}
