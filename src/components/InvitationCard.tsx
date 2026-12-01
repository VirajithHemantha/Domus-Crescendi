import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';
import { CollegeLogo, Corner, Divider, StaffFlourish, WaxSeal } from './Ornaments';
import { EVENT, getGuestName } from '../event';
import ShowcasePainting from './ShowcasePainting';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
} as const;

function useCountdown(target: Date) {
  const calc = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff / 3_600_000) % 24),
      minutes: Math.floor((diff / 60_000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      done: false,
    };
  };
  const [left, setLeft] = useState(calc);
  useEffect(() => {
    const t = setInterval(() => setLeft(calc()), 1000);
    return () => clearInterval(t);
  }, [target]);
  return left;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-10">
      <span className="h-px w-10 md:w-16 bg-gold-500/50" />
      <h2 className="font-display text-sm md:text-base uppercase tracking-[0.35em] text-gold-200 text-center">{children}</h2>
      <span className="h-px w-10 md:w-16 bg-gold-500/50" />
    </div>
  );
}

function GuestPlaque({ icon, name, title, role }: { icon: 'cross' | 'star'; name: string; title?: string; role: string }) {
  return (
    <div className="relative overflow-hidden rounded-[3px] bg-gradient-to-b from-velvet-800 via-velvet-900 to-ink px-6 pt-12 pb-10 sm:px-8 text-center shadow-[0_30px_70px_-25px_rgba(0,0,0,0.9)]">
      {/* spotlight from above */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[140%] h-64 bg-[radial-gradient(ellipse_at_top,rgba(255,232,180,0.22),transparent_65%)] pointer-events-none" />
      <div className="absolute inset-2 border border-gold-400/40 rounded-[2px] pointer-events-none" />
      <div className="absolute inset-[13px] border border-gold-400/15 pointer-events-none" />

      <div className="relative">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/60 text-gold-300 bg-ink/40">
          {icon === 'cross' ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M12 3v18M7 8h10" />
            </svg>
          ) : (
            <svg viewBox="0 0 100 100" className="h-6 w-6" fill="currentColor">
              <path d="M 50 4 L 60 40 L 96 50 L 60 60 L 50 96 L 40 60 L 4 50 L 40 40 Z" />
            </svg>
          )}
        </span>

        <p className="mt-6 font-display text-[10px] uppercase tracking-[0.45em] text-gold-400">{role}</p>
        <h3 className="mt-4 font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.1em] text-stone-50 leading-snug">{name}</h3>
        {title && <p className="mt-2 font-display text-xs uppercase tracking-[0.3em] text-gold-300/90">{title}</p>}

        <div className="mx-auto my-5 h-px w-16 bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />

        <p className="font-serif italic text-base sm:text-lg text-stone-300">
          will grace the occasion as the
          <br />
          <span className="not-italic font-display text-sm sm:text-base tracking-[0.18em] uppercase text-gold-gradient font-semibold">{role}</span>
        </p>
      </div>
    </div>
  );
}

export default function InvitationCard() {
  const guest = getGuestName();
  const left = useCountdown(EVENT.startsAt);

  return (
    <div id="invitation" className="w-full flex flex-col items-center">
      {/* ================= THE FORMAL CARD ================= */}
      <motion.div
        {...reveal}
        className="relative w-full max-w-[800px] p-2 sm:p-3 rounded-[4px] bg-gradient-to-b from-velvet-700 via-velvet-800 to-velvet-900 shadow-[0_50px_120px_-20px_rgba(0,0,0,0.95)]"
      >
        <div className="absolute inset-[3px] rounded-[3px] border border-gold-400/50 pointer-events-none" />
        {/* Gold light travelling around the edge */}
        <div className="edge-light" aria-hidden="true">
          <span className="halo" />
          <span />
        </div>
      <article className="relative paper rounded-[2px] text-stone-800 shadow-[0_0_0_1px_rgba(198,167,107,0.6),inset_0_0_60px_rgba(131,96,48,0.08)]">
        <div className="relative px-6 pt-14 pb-16 sm:px-12 md:px-20 md:pt-20 md:pb-24 text-center">
          {/* Frames */}
          <div className="absolute inset-3 md:inset-5 border border-gold-600/40 pointer-events-none" />
          <div className="absolute inset-[18px] md:inset-[28px] border border-gold-600/20 pointer-events-none" />
          <Corner className="absolute top-3 left-3 md:top-5 md:left-5" />
          <Corner className="absolute top-3 right-3 md:top-5 md:right-5 rotate-90" />
          <Corner className="absolute bottom-3 right-3 md:bottom-5 md:right-5 rotate-180" />
          <Corner className="absolute bottom-3 left-3 md:bottom-5 md:left-5 -rotate-90" />

          {/* Watermark crest */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.035] grayscale">
            <CollegeLogo className="w-[62%] max-w-[380px] translate-y-[18%]" />
          </div>

          <div className="relative">
            <CollegeLogo className="w-24 md:w-32 mx-auto drop-shadow-[0_6px_14px_rgba(131,96,48,0.25)]" />

            {/* Hosts */}
            <p className="mt-8 font-display text-[13px] sm:text-base md:text-lg uppercase tracking-[0.22em] text-stone-900 leading-relaxed">
              {EVENT.hosts}
            </p>
            <p className="font-serif italic text-lg text-stone-500 my-1">of</p>
            <p className="font-display text-base sm:text-xl md:text-2xl font-semibold uppercase tracking-[0.16em] text-velvet-700 leading-snug">
              {EVENT.college}
            </p>

            <p className="mt-7 font-serif italic text-lg sm:text-xl md:text-2xl text-stone-600">
              request the honour of your presence
            </p>

            {/* Guest line (filled from ?guest=…) */}
            <div className="mx-auto mt-5 mb-6 max-w-md min-h-[3rem] dotted-line flex items-end justify-center pb-1.5">
              {guest && <span className="font-cursive text-3xl sm:text-4xl text-gold-700 leading-none">{guest}</span>}
            </div>

            <p className="font-serif italic text-lg sm:text-xl text-stone-600">at the</p>
            <p className="font-display text-sm sm:text-base uppercase tracking-[0.45em] text-stone-800 mt-1">
              {EVENT.kind}
            </p>

            {/* Title */}
            <div className="relative my-6 md:my-8">
              <StaffFlourish className="w-52 sm:w-64 mx-auto mb-2 opacity-80" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[70%] bg-velvet-700/[0.06] blur-2xl rounded-full" />
              <h1 className="relative font-deco font-bold text-[2.15rem] leading-[1.1] sm:text-5xl md:text-6xl tracking-[0.06em] text-velvet-700">
                <span className="text-gold-600 font-serif font-normal">“</span>Domus Crescendi<span className="text-gold-600 font-serif font-normal">”</span>
              </h1>
            </div>

            <p className="font-serif text-lg sm:text-xl md:text-2xl text-stone-700">
              on <span className="font-semibold text-stone-900">{EVENT.dateLong}</span>, {EVENT.timeLong}
            </p>
            <p className="mt-2 font-serif text-lg sm:text-xl md:text-2xl text-stone-700">
              at the <span className="font-semibold text-stone-900">{EVENT.venue}</span>, {EVENT.venueTown}
            </p>

            <Divider className="my-10 md:my-12" symbol="note" />

            {/* Seating note */}
            <div className="mx-auto max-w-lg border-y border-gold-600/30 py-4 px-2">
              <p className="font-serif italic text-base sm:text-lg text-stone-600 leading-relaxed">
                Guests are kindly requested to be seated by{' '}
                <span className="not-italic font-semibold text-stone-900">{EVENT.seatedBy}</span> to ensure the smooth
                commencement of the event.
              </p>
            </div>
          </div>
        </div>

      </article>
        {/* Wax seal */}
        <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 z-10">
          <WaxSeal className="w-20 h-20 sm:w-24 sm:h-24 text-base sm:text-lg" />
        </div>
      </motion.div>

      {/* ================= THE PAINTING ================= */}
      <ShowcasePainting />

      {/* ================= DISTINGUISHED GUESTS ================= */}
      <motion.section {...reveal} className="w-full max-w-4xl mt-32">
        <SectionTitle>Distinguished Guests</SectionTitle>
        <div className="relative grid md:grid-cols-[1fr_auto_1fr] items-stretch gap-6 md:gap-0">
          <GuestPlaque
            icon="cross"
            name={EVENT.chiefGuest.name}
            title={EVENT.chiefGuest.title}
            role={EVENT.chiefGuest.role}
          />
          <div className="flex items-center justify-center md:px-6">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/50 bg-ink font-display text-[11px] tracking-[0.3em] pl-[0.3em] text-gold-300 shadow-[0_0_30px_-6px_rgba(198,167,107,0.5)]">
              AND
            </span>
          </div>
          <GuestPlaque icon="star" name={EVENT.guestOfHonour.name} role={EVENT.guestOfHonour.role} />
        </div>
      </motion.section>

      {/* ================= ADMISSION TICKET ================= */}
      <motion.section {...reveal} className="w-full max-w-4xl mt-32">
        <SectionTitle>Your Admission</SectionTitle>
        <div className="relative flex flex-col md:flex-row rounded-md overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
          {/* Main ticket */}
          <div className="relative flex-1 bg-gradient-to-br from-velvet-700 via-velvet-800 to-velvet-900 p-7 sm:p-10">
            <div className="absolute inset-2.5 border border-gold-400/40 rounded-[3px] pointer-events-none" />
            <div className="absolute inset-0 opacity-[0.07] pointer-events-none bg-[repeating-linear-gradient(135deg,#eadbba_0_1px,transparent_1px_10px)]" />
            <div className="relative flex items-center justify-between gap-4">
              <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.4em] text-gold-300">Admit · Invited Guest</p>
              <p className="font-display text-[10px] uppercase tracking-[0.3em] text-gold-300/60 hidden sm:block">{EVENT.collegeShort}</p>
            </div>
            <h3 className="relative mt-5 font-deco font-bold text-3xl sm:text-5xl tracking-[0.05em] text-gold-gradient leading-tight">
              Domus Crescendi
            </h3>
            <p className="relative mt-1 font-serif italic text-lg text-gold-100/80">
              {guest ? <>for <span className="font-cursive not-italic text-3xl text-gold-100">{guest}</span></> : 'A Talent Show by the students of Christ King College'}
            </p>
            <div className="relative mt-8 grid grid-cols-3 gap-3 sm:gap-6 border-t border-gold-400/25 pt-6">
              {[
                { label: 'Date', main: '19 Dec', sub: `${EVENT.weekday} · 2026` },
                { label: 'Curtain Up', main: '3.00 pm', sub: 'Onwards' },
                { label: 'Venue', main: 'Holy Cross', sub: 'Auditorium, Gampaha' },
              ].map((c) => (
                <div key={c.label}>
                  <p className="font-display text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-gold-300/70">{c.label}</p>
                  <p className="mt-1.5 font-display text-base sm:text-2xl text-stone-50 tracking-[0.04em]">{c.main}</p>
                  <p className="mt-0.5 font-serif italic text-xs sm:text-sm text-stone-300/70">{c.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Perforation + notches */}
          <div className="relative md:w-0">
            <div className="hidden md:block absolute inset-y-3 -left-px w-[2px] perf-v" />
            <div className="md:hidden absolute inset-x-3 -top-px h-[2px] perf-h" />
            <span className="absolute hidden md:block -top-4 -left-4 h-8 w-8 rounded-full bg-ink" />
            <span className="absolute hidden md:block -bottom-4 -left-4 h-8 w-8 rounded-full bg-ink" />
            <span className="absolute md:hidden -top-4 -left-4 h-8 w-8 rounded-full bg-ink" />
            <span className="absolute md:hidden -top-4 -right-4 h-8 w-8 rounded-full bg-ink" />
          </div>

          {/* Stub */}
          <div className="relative md:w-60 bg-gradient-to-br from-gold-200 via-gold-300 to-gold-500 text-velvet-900 p-7 flex md:flex-col items-center justify-between md:justify-center gap-4 text-center">
            <div>
              <p className="font-display text-[9px] uppercase tracking-[0.35em] text-velvet-800/80">Please be seated by</p>
              <p className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-[0.04em]">2.30 pm</p>
            </div>
            <div className="h-px w-16 bg-velvet-900/30 hidden md:block" />
            <div className="md:mt-1">
              <p className="font-display text-[9px] uppercase tracking-[0.35em] text-velvet-800/80">No.</p>
              <p className="font-display text-sm tracking-[0.25em]">2026 · 12 · 19</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ================= COUNTDOWN ================= */}
      <motion.section {...reveal} className="w-full max-w-3xl mt-24 text-center">
        <SectionTitle>Until the Curtain Rises</SectionTitle>
        {left.done ? (
          <p className="font-serif italic text-2xl text-gold-200">The stage is set — the show has begun!</p>
        ) : (
          <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-xl mx-auto">
            {[
              { label: 'Days', val: left.days },
              { label: 'Hours', val: left.hours },
              { label: 'Minutes', val: left.minutes },
              { label: 'Seconds', val: left.seconds },
            ].map((u) => (
              <div key={u.label} className="flex flex-col items-center">
                <div className="w-full aspect-square max-w-[110px] rounded-full border border-gold-500/40 bg-velvet-900/60 shadow-[inset_0_0_30px_rgba(0,0,0,0.6),0_0_30px_-8px_rgba(198,167,107,0.35)] flex items-center justify-center">
                  <span className="font-display text-2xl sm:text-4xl text-gold-100 tabular-nums">{String(u.val).padStart(2, '0')}</span>
                </div>
                <span className="mt-3 font-display text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-stone-400">{u.label}</span>
              </div>
            ))}
          </div>
        )}
      </motion.section>

      {/* ================= VENUE ================= */}
      <motion.section {...reveal} id="venue" className="w-full max-w-4xl mt-28">
        <SectionTitle>The Venue</SectionTitle>
        <div className="grid md:grid-cols-5 rounded-sm overflow-hidden border border-gold-500/25">
          <div className="md:col-span-2 bg-paper text-stone-800 p-10 flex flex-col items-center md:items-start text-center md:text-left">
            <span className="h-12 w-12 rounded-full bg-velvet-700 text-gold-200 flex items-center justify-center">
              <MapPin className="h-5 w-5" />
            </span>
            <h3 className="mt-6 font-display text-xl md:text-2xl uppercase tracking-[0.08em] text-velvet-700 leading-snug">
              {EVENT.venue}
            </h3>
            <p className="mt-2 font-serif italic text-lg text-stone-600">Holy Cross College, {EVENT.venueTown}, Sri Lanka</p>
            <a
              href={EVENT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 bg-velvet-700 hover:bg-velvet-600 text-gold-100 px-7 py-3.5 rounded-sm font-display text-[10px] uppercase tracking-[0.25em] transition-colors"
            >
              <Navigation className="h-3.5 w-3.5" /> Get Directions
            </a>
          </div>

          {/* Stylised stage illustration */}
          <div className="md:col-span-3 relative min-h-[260px] bg-velvet-900 overflow-hidden">
            <div className="absolute inset-0 spotlight" />
            <div className="absolute inset-y-0 left-0 w-[22%] velvet" />
            <div className="absolute inset-y-0 right-0 w-[22%] velvet" />
            <div className="absolute top-0 inset-x-0 h-10 valance" />
            <div className="absolute bottom-0 inset-x-0 h-[28%] bg-gradient-to-b from-[#3b2414] to-[#1b0f08] border-t border-gold-700/60" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <p className="font-display text-[10px] uppercase tracking-[0.4em] text-gold-200/80">{EVENT.venueTown}</p>
              <p className="mt-1 font-cursive text-4xl text-gold-100">Auditorium</p>
            </div>
            {['15%', '45%', '75%'].map((l, i) => (
              <span
                key={l}
                className="note-drift absolute bottom-[30%] font-serif text-2xl text-gold-300/60"
                style={{ left: l, animationDelay: `${i * 2.5}s` }}
              >
                {i % 2 ? '♫' : '♪'}
              </span>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
