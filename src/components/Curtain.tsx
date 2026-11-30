import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CollegeLogo, GoldDust, Pelmet } from './Ornaments';
import { EVENT, getGuestName } from '../event';

interface CurtainProps {
  onOpen: () => void;
}

/** Opening screen: a closed stage curtain that parts when the guest raises it. */
export default function Curtain({ onOpen }: CurtainProps) {
  const [opening, setOpening] = useState(false);
  const guest = getGuestName();
  const ease = [0.7, 0, 0.3, 1] as const;

  const raise = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 1500);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-ink select-none">
      {/* Stage glow behind the curtain */}
      <div className="absolute inset-0 spotlight" />

      {/* Left & right curtain panels (stop at the stage floor) */}
      {(['left', 'right'] as const).map((side) => {
        const isLeft = side === 'left';
        return (
          <motion.div
            key={side}
            className={`absolute top-0 bottom-10 w-1/2 velvet ${isLeft ? 'left-0 shadow-[20px_0_60px_rgba(0,0,0,0.6)]' : 'right-0 shadow-[-20px_0_60px_rgba(0,0,0,0.6)]'}`}
            style={{ transformOrigin: `top ${side}` }}
            animate={opening ? { x: isLeft ? '-100%' : '100%', skewY: isLeft ? 2 : -2 } : { x: 0 }}
            transition={{ duration: 1.6, ease }}
          >
            {/* light gliding across the velvet */}
            <div className="absolute inset-0 velvet-sheen" style={{ animationDelay: isLeft ? '0s' : '-4s' }} />
            {/* deep shadow where the two curtains meet */}
            <div className={`absolute inset-y-0 w-10 from-black/60 to-transparent ${isLeft ? 'right-0 bg-gradient-to-l' : 'left-0 bg-gradient-to-r'}`} />
            {/* gold hem */}
            <div className="absolute bottom-0 inset-x-0 h-[5px] bg-gold-gradient opacity-80" />
            <div className="absolute bottom-[5px] inset-x-0 h-px bg-black/50" />
          </motion.div>
        );
      })}

      {/* Light falling on the closed curtain */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        animate={opening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.8 }}
        aria-hidden="true"
      >
        <div className="curtain-spot" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] max-w-[900px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(255,226,170,0.20),rgba(255,226,170,0.06)_40%,transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.7)_100%)]" />
      </motion.div>

      <GoldDust count={26} />

      {/* Valance with swags & tassels */}
      <Pelmet className="absolute top-0 inset-x-0 z-20" />

      {/* Stage floor with footlights */}
      <div className="absolute bottom-0 inset-x-0 h-10 z-20 bg-gradient-to-b from-[#3b2414] via-[#24150b] to-black border-t border-gold-700/70">
        <div className="absolute -top-[5px] inset-x-0 flex justify-around px-[6%]" aria-hidden="true">
          {Array.from({ length: 13 }).map((_, i) => (
            <span key={i} className="footlight" style={{ animationDelay: `${(i % 4) * 0.5}s` }} />
          ))}
        </div>
      </div>

      {/* Centre content */}
      <motion.div
        className="relative z-30 h-full flex flex-col items-center justify-center text-center px-5"
        animate={opening ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <CollegeLogo medallion className="w-28 md:w-36 mx-auto" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 font-display text-[10px] sm:text-xs uppercase tracking-[0.35em] text-gold-200/90"
        >
          {EVENT.college}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-2 font-serif italic text-base sm:text-lg text-stone-200/80"
        >
          proudly presents
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16, letterSpacing: '0.3em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.08em' }}
          transition={{ duration: 1.6, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-deco font-bold text-[2.1rem] leading-[1.05] sm:text-6xl md:text-7xl text-gold-gradient drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]"
        >
          Domus
          <br />
          Crescendi
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-4 font-display text-xs sm:text-sm uppercase tracking-[0.5em] text-stone-100"
        >
          {EVENT.kind} · 2026
        </motion.p>

        {guest && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.9 }}
            className="mt-8 font-serif italic text-stone-200/80"
          >
            An invitation for <span className="font-cursive not-italic text-3xl text-gold-200 ml-1">{guest}</span>
          </motion.p>
        )}

        <motion.button
          type="button"
          onClick={raise}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.1 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group mt-10 relative overflow-hidden rounded-full bg-gold-gradient p-[1.5px] shadow-[0_10px_40px_-8px_rgba(198,167,107,0.6)] cursor-pointer"
        >
          <span className="relative flex items-center gap-3 rounded-full bg-velvet-900/90 px-8 py-3.5 font-display text-[11px] sm:text-xs uppercase tracking-[0.35em] text-gold-100 transition-colors group-hover:bg-velvet-800/90">
            <span aria-hidden="true">♪</span>
            Raise the Curtain
            <span aria-hidden="true">♪</span>
          </span>
        </motion.button>

        <p className="mt-5 font-sans text-[10px] uppercase tracking-[0.3em] text-stone-400/70">
          Tap to open your invitation · music will play
        </p>
      </motion.div>

    </div>
  );
}
