import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { CollegeLogo, Divider, Pelmet } from './Ornaments';
import { EVENT } from '../event';

/** Gold rope tie-back with a tassel, holding a drawn curtain. */
function Tieback({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 60 120"
      className="w-8 sm:w-11 h-auto drop-shadow-[0_6px_8px_rgba(0,0,0,0.7)]"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rope" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff6dc" />
          <stop offset="0.45" stopColor="#c6a76b" />
          <stop offset="1" stopColor="#674a26" />
        </linearGradient>
      </defs>
      <path d="M 2 18 C 18 30 34 30 46 22" stroke="url(#rope)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M 2 18 C 18 30 34 30 46 22" stroke="#4e361c" strokeWidth="6" fill="none" strokeDasharray="1.5 4" strokeOpacity="0.5" />
      <circle cx="46" cy="24" r="7" fill="url(#rope)" />
      <path d="M 46 31 L 46 42" stroke="url(#rope)" strokeWidth="3" />
      <ellipse cx="46" cy="45" rx="7" ry="4" fill="url(#rope)" />
      <path d="M 39 47 L 34 104 Q 46 110 58 104 L 53 47 Z" fill="url(#rope)" />
      {[37, 41, 45, 49, 53].map((x) => (
        <path key={x} d={`M ${x} 52 L ${x - 1 + (x - 46) * 0.25} 104`} stroke="#674a26" strokeOpacity="0.45" strokeWidth="0.8" />
      ))}
    </svg>
  );
}

function Swag({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';
  return (
    <div className={`absolute inset-y-0 ${isLeft ? 'left-0' : 'right-0'} w-[20%] sm:w-[22%] pointer-events-none`}>
      <div className={`absolute inset-0 velvet ${isLeft ? 'swag-left' : 'swag-right'}`} />
      <div className={`absolute top-[58%] ${isLeft ? 'left-[30%]' : 'right-[30%]'} -translate-y-1/2`}>
        <Tieback flip={!isLeft} />
      </div>
    </div>
  );
}

export default function Hero({ onNext }: { onNext: () => void }) {
  return (
    <section className="relative z-10 w-full overflow-hidden min-h-[calc(100svh-57px)] flex flex-col">
      {/* Stage backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#2a0d18_0%,#12070c_70%)]" />
      <div className="absolute inset-0 spotlight" />

      {/* Moving spotlights */}
      <div className="beam beam-left" aria-hidden="true" />
      <div className="beam beam-right" aria-hidden="true" />

      {/* Pool of light on the stage */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] max-w-3xl h-40 rounded-[50%] bg-[radial-gradient(ellipse,rgba(255,232,180,0.16),transparent_70%)] pointer-events-none" />

      {/* Curtains */}
      <Swag side="left" />
      <Swag side="right" />
      <Pelmet className="absolute top-0 inset-x-0 z-30" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex-1 flex flex-col items-center justify-center mx-auto w-full max-w-3xl px-[19%] sm:px-6 pt-28 pb-16 text-center"
      >
        {/* Logo with slow sunburst */}
        <div className="relative mb-7">
          <div className="sunburst absolute left-1/2 top-1/2 w-72 h-72 sm:w-96 sm:h-96 -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
          <CollegeLogo medallion className="relative w-24 sm:w-28 mx-auto" />
        </div>

        <p className="font-display text-[10px] sm:text-xs uppercase tracking-[0.4em] text-gold-300/90">{EVENT.college}</p>
        <p className="mt-1.5 font-serif italic text-sm sm:text-base text-stone-400">proudly presents</p>

        <motion.h1
          initial={{ opacity: 0, letterSpacing: '0.3em', filter: 'blur(8px)' }}
          animate={{ opacity: 1, letterSpacing: '0.06em', filter: 'blur(0px)' }}
          transition={{ duration: 1.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-deco font-bold text-[2rem] leading-[1.05] sm:text-6xl md:text-7xl text-gold-gradient drop-shadow-[0_8px_30px_rgba(0,0,0,0.8)]"
        >
          Domus Crescendi
        </motion.h1>
        <p className="mt-4 font-serif italic text-lg sm:text-2xl text-stone-300">A Talent Show — where every voice grows</p>

        <Divider className="my-8" symbol="note" />

        {/* Playbill date */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex items-stretch justify-center text-gold-100"
        >
          <div className="flex flex-col justify-center px-3 sm:px-6 border-r border-gold-500/40">
            <span className="font-display text-[9px] sm:text-xs uppercase tracking-[0.35em] text-stone-300">{EVENT.weekday}</span>
          </div>
          <div className="px-4 sm:px-7">
            <span className="font-deco font-bold text-5xl sm:text-7xl leading-none text-gold-gradient">19</span>
          </div>
          <div className="flex flex-col justify-center px-3 sm:px-6 border-l border-gold-500/40 text-left">
            <span className="font-display text-[9px] sm:text-xs uppercase tracking-[0.35em] text-stone-300">December</span>
            <span className="font-display text-[9px] sm:text-xs uppercase tracking-[0.35em] text-gold-400 mt-1">2026</span>
          </div>
        </motion.div>
        <p className="mt-5 font-display text-[10px] sm:text-xs uppercase tracking-[0.3em] text-gold-300/90">3.00 p.m. onwards</p>
        <p className="mt-1.5 font-serif text-base sm:text-lg text-stone-400">
          {EVENT.venue}, {EVENT.venueTown}
        </p>

        <button
          onClick={onNext}
          className="mt-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/30 text-gold-300 animate-bounce cursor-pointer"
          aria-label="Scroll to invitation"
        >
          <ChevronDown className="h-5 w-5" />
        </button>
      </motion.div>

      {/* Floating notes */}
      {['24%', '38%', '62%', '76%'].map((l, i) => (
        <span
          key={l}
          className="note-drift absolute bottom-16 z-10 font-serif text-3xl text-gold-300/50 pointer-events-none"
          style={{ left: l, animationDelay: `${i * 2.2}s` }}
          aria-hidden="true"
        >
          {i % 2 ? '♫' : '♪'}
        </span>
      ))}

      {/* Stage edge with footlights */}
      <div className="relative z-20 h-4 bg-gradient-to-b from-[#3b2414] to-[#1b0f08] border-t border-gold-700/70">
        <div className="absolute -top-[5px] inset-x-0 flex justify-around px-[8%]" aria-hidden="true">
          {Array.from({ length: 11 }).map((_, i) => (
            <span key={i} className="footlight" style={{ animationDelay: `${(i % 4) * 0.5}s` }} />
          ))}
        </div>
      </div>
    </section>
  );
}
