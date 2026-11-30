import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, XCircle, Users, MessageSquare, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RsvpEntry, RsvpStatus } from '../types';
import { EVENT, getGuestName } from '../event';

// Google Apps Script Web App URL (see setup-google-sheet.txt)
const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw76lG6B7vDJCGhCTDQaa9PC3rCWOVU-nX3vthiH3ZTWTxN_zfDfWvoax6yM0gg0Z-HHQ/exec';

interface Particle {
  x: number; y: number; size: number; color: string;
  speedX: number; speedY: number; rotation: number; rotationSpeed: number; note: boolean;
}

const inputCls =
  'w-full rounded-sm border border-gold-500/25 bg-ink/60 px-4 py-3 font-sans text-base text-stone-100 placeholder-stone-500 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/40 transition-colors';

export default function RsvpForm() {
  const [name, setName] = useState(getGuestName());
  const [status, setStatus] = useState<RsvpStatus>('attending');
  const [guestsCount, setGuestsCount] = useState(1);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Gold confetti & music notes on success
  useEffect(() => {
    if (!hasSubmitted || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = canvas.parentElement?.clientWidth || 600;
    canvas.height = canvas.parentElement?.clientHeight || 360;
    const colors = ['#c6a76b', '#eadbba', '#d4af37', '#fff6dc', '#a3243c'];
    const parts: Particle[] = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -120 - 10,
      size: Math.random() * 6 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedX: Math.random() * 3 - 1.5,
      speedY: Math.random() * 2.5 + 1.8,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 4 - 2,
      note: Math.random() < 0.3,
    }));
    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;
      for (const p of parts) {
        p.x += p.speedX; p.y += p.speedY; p.rotation += p.rotationSpeed;
        if (p.y < canvas.height) active = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        if (p.note) {
          ctx.font = `${p.size * 2.6}px serif`;
          ctx.fillText('♪', 0, 0);
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.4);
        }
        ctx.restore();
      }
      if (active) raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [hasSubmitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setIsSubmitting(true);

    const entry: RsvpEntry = {
      id: 'rsvp-' + Date.now(),
      name: name.trim(),
      status,
      guestsCount: status === 'attending' ? guestsCount : 0,
      prayerWish: message.trim() || undefined,
      timestamp: new Date().toISOString(),
    };

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Apps Script does not answer CORS preflights
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
    } catch (err) {
      console.error('Error submitting RSVP:', err);
    } finally {
      setIsSubmitting(false);
      setHasSubmitted(true);
    }
  };

  const resetForm = () => {
    setName('');
    setStatus('attending');
    setGuestsCount(1);
    setMessage('');
    setHasSubmitted(false);
  };

  const choice = (active: boolean) =>
    `rounded-sm border py-4 px-3 font-display text-[11px] sm:text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
      active
        ? 'border-gold-400 bg-gold-500/15 text-gold-100 shadow-[0_0_24px_-8px_rgba(198,167,107,0.6)]'
        : 'border-gold-500/20 bg-ink/40 text-stone-400 hover:border-gold-500/40 hover:text-stone-200'
    }`;

  return (
    <section id="rsvp" className="w-full max-w-2xl mt-28 scroll-mt-24">
      <div className="text-center mb-10">
        <p className="font-display text-[10px] uppercase tracking-[0.45em] text-gold-400">R.S.V.P.</p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl text-stone-100">Kindly Confirm Your Attendance</h2>
        <p className="mt-4 font-serif italic text-lg text-stone-400 max-w-lg mx-auto leading-relaxed">
          Your presence will be an honour and an encouragement to our young talents on {EVENT.dateLong}.
        </p>
      </div>

      <div className="relative rounded-sm border border-gold-500/25 bg-gradient-to-b from-velvet-900/80 to-ink overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/80 to-transparent" />
        <AnimatePresence mode="wait">
          {!hasSubmitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="p-6 sm:p-10 space-y-7"
            >
              <div className="space-y-2">
                <label htmlFor="rsvp-name" className="font-display text-[11px] uppercase tracking-[0.25em] text-gold-200 block">
                  Name &amp; Designation <span className="text-velvet-500">*</span>
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rev. Fr. / Mr. & Mrs. Perera, Parent of Grade 10"
                  className={inputCls}
                />
              </div>

              <div className="space-y-2">
                <span className="font-display text-[11px] uppercase tracking-[0.25em] text-gold-200 block">
                  Will you be attending? <span className="text-velvet-500">*</span>
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setStatus('attending')} className={choice(status === 'attending')}>
                    <CheckCircle2 className="h-4 w-4" /> Will Attend
                  </button>
                  <button type="button" onClick={() => setStatus('declined')} className={choice(status === 'declined')}>
                    <XCircle className="h-4 w-4" /> Unable to Attend
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {status === 'attending' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2 overflow-hidden"
                  >
                    <span className="font-display text-[11px] uppercase tracking-[0.25em] text-gold-200 flex items-center gap-2">
                      <Users className="h-4 w-4 text-gold-400" /> Number of Guests
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setGuestsCount(n)}
                          className={`h-11 w-11 rounded-full font-display text-base transition-all cursor-pointer ${
                            guestsCount === n
                              ? 'bg-gold-gradient text-velvet-900 font-bold shadow-[0_0_20px_-4px_rgba(198,167,107,0.7)]'
                              : 'border border-gold-500/25 text-stone-300 hover:border-gold-400/60'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(Math.min(20, Math.max(1, parseInt(e.target.value) || 1)))}
                        className={`${inputCls} !w-20 text-center !py-2`}
                        aria-label="Custom guest count"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label htmlFor="rsvp-msg" className="font-display text-[11px] uppercase tracking-[0.25em] text-gold-200 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-gold-400" /> A Note of Encouragement <span className="normal-case tracking-normal font-serif italic text-stone-500">(optional)</span>
                </label>
                <textarea
                  id="rsvp-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="A word of good wishes for the students of Christ King College…"
                  className={`${inputCls} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-sm bg-gold-gradient text-velvet-900 font-display text-xs sm:text-sm uppercase tracking-[0.3em] font-bold py-4 flex items-center justify-center gap-2 cursor-pointer shadow-[0_10px_30px_-10px_rgba(198,167,107,0.7)] hover:brightness-110 transition disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-velvet-900 border-t-transparent" />
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" /> Send Response
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="relative p-10 sm:p-14 min-h-[360px] text-center flex flex-col items-center justify-center"
            >
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
              <span className="h-16 w-16 rounded-full bg-gold-500/15 border border-gold-400/40 text-gold-300 flex items-center justify-center">
                <Sparkles className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-xl sm:text-2xl uppercase tracking-[0.2em] text-gold-gradient">Thank You</h3>
              <p className="mt-4 font-serif italic text-lg text-stone-300 max-w-md leading-relaxed">
                {status === 'attending'
                  ? `We look forward to welcoming you to “Domus Crescendi” on ${EVENT.dateLong}. Kindly be seated by ${EVENT.seatedBy}.`
                  : 'We are sorry you will not be able to join us, and we sincerely thank you for your kind response and good wishes.'}
              </p>
              <button
                onClick={resetForm}
                className="mt-8 rounded-full border border-gold-500/30 px-6 py-2 font-display text-[10px] uppercase tracking-[0.25em] text-gold-200 hover:bg-gold-500/10 transition-colors cursor-pointer"
              >
                Submit another response
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
