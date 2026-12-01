import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp } from 'lucide-react';
import Curtain from './components/Curtain';
import InvitationCard from './components/InvitationCard';
import Hero from './components/Hero';
import RsvpForm from './components/RsvpForm';
import AudioPlayer from './components/AudioPlayer';
import { CollegeLogo, GoldDust } from './components/Ornaments';
import { EVENT } from './event';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-ink text-stone-200 flex flex-col overflow-x-hidden selection:bg-gold-500/30 selection:text-gold-50">
      <AudioPlayer autoPlayTrigger={isOpen} />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div key="curtain" exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-50">
            <Curtain onOpen={() => setIsOpen(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="relative w-full flex flex-col items-center"
          >
            <GoldDust />
            {/* Header */}
            <header className="sticky top-0 z-40 w-full border-b border-gold-500/15 bg-ink/80 backdrop-blur-md">
              <div className="mx-auto max-w-5xl flex items-center justify-between px-4 sm:px-6 py-3">
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 cursor-pointer">
                  <CollegeLogo medallion className="w-9" />
                  <span className="font-display text-[11px] tracking-[0.3em] text-gold-200 hidden sm:inline">C K C · Weliveriya</span>
                </button>
                <nav className="flex items-center gap-4 sm:gap-6 font-display text-[10px] uppercase tracking-[0.25em] text-stone-400">
                  <button onClick={() => scrollTo('invitation')} className="hover:text-gold-200 transition-colors cursor-pointer">Invitation</button>
                  <button onClick={() => scrollTo('rsvp')} className="hover:text-gold-200 transition-colors cursor-pointer">RSVP</button>
                  <button
                    onClick={() => scrollTo('venue')}
                    className="rounded-full bg-gold-gradient text-velvet-900 font-bold px-4 py-1.5 cursor-pointer hover:brightness-110 transition"
                  >
                    Venue
                  </button>
                </nav>
              </div>
            </header>

            <Hero onNext={() => scrollTo('invitation')} />

            <main className="relative z-10 w-full max-w-5xl px-4 py-20 flex flex-col items-center scroll-mt-20">
              <InvitationCard />
              <RsvpForm />
            </main>

            {/* Footer */}
            <footer className="relative z-10 w-full mt-10 bg-velvet-900/60 border-t border-gold-500/20 py-16 px-6 text-center">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
              <CollegeLogo medallion className="w-24 mx-auto" />
              <p className="mt-4 font-display text-xs uppercase tracking-[0.35em] text-gold-200">{EVENT.college}</p>
              <p className="mt-1 font-serif italic text-gold-400/80">“{EVENT.motto}”</p>
              <p className="mt-5 font-serif italic text-xl text-gold-100/90 max-w-md mx-auto">
                “Sing to the Lord a new song; play skilfully, and shout for joy.”
              </p>
              <p className="mt-2 font-display text-[10px] uppercase tracking-[0.4em] text-gold-400/80">Psalm 33:3</p>
              <div className="mt-8 pt-6 border-t border-gold-500/10 max-w-xs mx-auto">
                <p className="font-display text-[10px] uppercase tracking-[0.3em] text-stone-500">
                  Domus Crescendi · Talent Show 2026
                </p>
                <p className="text-gold-400/80 text-xs mt-2 font-sans tracking-wider">
                  Want an invitation like this? Create yours with{' '}
                  <a
                    target="_blank"
                    rel="noreferrer"
                    className="text-gold-100 underline decoration-gold-500/60 underline-offset-2 hover:text-gold-300 transition-colors"
                    href="https://wa.me/94707819074"
                  >
                    invitemint
                  </a>
                </p>
              </div>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="mt-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/30 text-gold-300 hover:text-gold-100 transition-colors cursor-pointer"
                title="Back to top"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
