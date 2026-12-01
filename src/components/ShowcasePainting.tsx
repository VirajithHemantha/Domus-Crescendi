import React from 'react';
import { motion } from 'motion/react';

/**
 * The dancers painting hung like a gallery masterpiece: an ornate gilt frame
 * under a spotlight, unveiled as it scrolls into view, with a brass plaque.
 * The image is shown whole (never cropped) at every screen size.
 */
export default function ShowcasePainting() {
  return (
    <section className="relative w-full max-w-4xl mt-32 flex flex-col items-center">
      {/* Spotlight falling onto the frame */}
      <div
        className="absolute -top-28 left-1/2 -translate-x-1/2 w-[130%] h-[140%] pointer-events-none bg-[radial-gradient(ellipse_45%_55%_at_50%_0%,rgba(255,232,180,0.16),transparent_70%)]"
        aria-hidden="true"
      />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative font-display text-[10px] sm:text-xs uppercase tracking-[0.45em] text-gold-300/90 text-center"
      >
        Music · Dance · Rhythm · Song
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="relative mt-2 mb-10 font-cursive text-4xl sm:text-5xl text-gold-100 text-center"
      >
        A Celebration of Talent
      </motion.h2>

      {/* Hanging wire + hook */}
      <svg viewBox="0 0 200 40" className="relative w-40 sm:w-52 -mb-1 text-gold-400" aria-hidden="true">
        <path d="M 20 40 L 100 6 L 180 40" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.7" />
        <circle cx="100" cy="6" r="4" fill="currentColor" />
      </svg>

      {/* Gilt frame */}
      <motion.figure
        initial={{ opacity: 0, scale: 0.96, rotate: -1.2 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[760px] p-[10px] sm:p-[16px] rounded-[3px] bg-[linear-gradient(135deg,#674a26_0%,#c6a76b_18%,#fff6dc_32%,#9e783c_48%,#eadbba_64%,#836030_82%,#c6a76b_100%)] shadow-[0_50px_100px_-25px_rgba(0,0,0,0.95),0_0_60px_-20px_rgba(234,219,186,0.45)]"
      >
        {/* Inner bevel lines of the frame */}
        <div className="absolute inset-[4px] sm:inset-[6px] border border-gold-900/50 rounded-[2px] pointer-events-none" />
        <div className="absolute inset-[8px] sm:inset-[13px] border border-gold-50/60 pointer-events-none" />

        {/* Velvet mat */}
        <div className="relative p-2 sm:p-4 bg-gradient-to-b from-velvet-800 to-velvet-900 shadow-[inset_0_4px_18px_rgba(0,0,0,0.8)]">
          <div className="relative overflow-hidden shadow-[0_0_0_1px_rgba(198,167,107,0.7)]">
            {/* Curtain-style unveil: two velvet panels part to reveal the painting */}
            <motion.div
              initial={{ x: 0 }}
              whileInView={{ x: '-101%' }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 1.6, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-y-0 left-0 w-1/2 z-10 velvet"
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: 0 }}
              whileInView={{ x: '101%' }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 1.6, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-y-0 right-0 w-1/2 z-10 velvet"
              aria-hidden="true"
            />

            <img
              src="/stage-dancers.png"
              alt="Painting of dancers in traditional dress performing to drums and flute on a stage"
              className="block w-full h-auto"
              loading="lazy"
              draggable={false}
            />
            {/* Soft varnish sheen + vignette so it reads as a canvas */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(18,7,12,0.35)_100%)]" />
            <div className="absolute inset-0 pointer-events-none velvet-sheen opacity-60" />
          </div>
        </div>

        {/* Corner rosettes */}
        {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos) => (
          <span
            key={pos}
            className={`absolute ${pos} h-3 w-3 sm:h-4 sm:w-4 m-[3px] sm:m-[4px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff6dc,#b38f4d_55%,#674a26)] shadow-[0_1px_3px_rgba(0,0,0,0.6)]`}
            aria-hidden="true"
          />
        ))}
      </motion.figure>

      {/* Brass museum plaque */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="relative mt-8 px-6 sm:px-10 py-3 rounded-[2px] bg-gold-gradient text-velvet-900 text-center shadow-[0_10px_25px_-8px_rgba(0,0,0,0.8)]"
      >
        <span className="absolute left-2 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-gold-800/70" />
        <span className="absolute right-2 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-gold-800/70" />
        <p className="font-display text-[11px] sm:text-sm font-semibold uppercase tracking-[0.3em]">Domus Crescendi</p>
        <p className="font-serif italic text-xs sm:text-sm text-velvet-800/90">where every voice grows · 2026</p>
      </motion.div>
    </section>
  );
}
