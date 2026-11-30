import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { EVENT } from '../event';

export default function AudioPlayer({ autoPlayTrigger }: { autoPlayTrigger: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(EVENT.music.src);
    audio.loop = true;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const play = () => {
    audioRef.current
      ?.play()
      .then(() => setIsPlaying(true))
      .catch((err) => console.error('Audio playback failed:', err));
  };
  const pause = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  useEffect(() => {
    if (!autoPlayTrigger) return;
    const t = setTimeout(play, 400);
    return () => clearTimeout(t);
  }, [autoPlayTrigger]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
      {isPlaying && (
        <div className="hidden sm:flex h-9 items-center gap-2 rounded-full bg-velvet-900/90 backdrop-blur border border-gold-500/30 px-4 text-xs text-gold-100 font-serif italic">
          <span>{EVENT.music.label}</span>
          <span className="flex items-end gap-[3px] h-3" aria-hidden="true">
            {[0.9, 0.6, 1.1, 0.75].map((d, i) => (
              <span key={i} className="w-[2px] h-full bg-gold-400 origin-bottom animate-pulse" style={{ animationDuration: `${d}s` }} />
            ))}
          </span>
        </div>
      )}
      <button
        onClick={isPlaying ? pause : play}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 bg-velvet-900/90 backdrop-blur text-gold-300 shadow-[0_0_24px_-6px_rgba(198,167,107,0.6)] hover:text-gold-100 transition-colors active:scale-95 cursor-pointer"
        title={isPlaying ? 'Pause music' : 'Play music'}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 text-stone-400" />}
      </button>
    </div>
  );
}
