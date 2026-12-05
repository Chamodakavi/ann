'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Disc3, Volume2, VolumeX } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '@/data/memories';

interface MusicControllerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  onDuck?: (duck: boolean) => void;
}

const DUCKED_VOLUME = 0.2;
const NORMAL_VOLUME = 1;

export default function MusicController({ 
  isPlaying, 
  onTogglePlay, 
  audioRef, 
  onDuck 
}: MusicControllerProps) {
  const previousVolumeRef = useRef<number>(NORMAL_VOLUME);

  // Handle visibility change - pause when tab is hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && audioRef.current && isPlaying) {
        audioRef.current.pause();
      } else if (!document.hidden && audioRef.current && !isPlaying) {
        // Only resume if it was playing before (we could track this with a ref)
        // For now, we'll let the user manually resume
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [audioRef, isPlaying]);

  // Duck/unduck background music
  const duckMusic = (duck: boolean) => {
    if (!audioRef.current) return;
    
    if (duck) {
      previousVolumeRef.current = audioRef.current.volume;
      audioRef.current.volume = DUCKED_VOLUME;
    } else {
      audioRef.current.volume = previousVolumeRef.current || NORMAL_VOLUME;
    }
    onDuck?.(duck);
  };

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="fixed top-4 right-4 z-50 flex items-center safe-top safe-right"
    >
      <button
        onClick={onTogglePlay}
        aria-label="Toggle background music"
        className="flex items-center space-x-2 py-2 px-3.5 rounded-full glass-strong text-stone-800 transition-all hover:bg-white/95 active:scale-95 touch-manipulation"
      >
        <motion.div
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={isPlaying ? { repeat: Infinity, duration: 3, ease: "linear" } : { duration: 0 }}
          className="text-rose-600 flex items-center justify-center"
        >
          <Disc3 className="w-5 h-5" />
        </motion.div>

        <div className="flex flex-col text-left max-w-[100px] sm:max-w-[140px] overflow-hidden">
          <span className="text-[10px] uppercase tracking-wider text-rose-500 font-semibold truncate">
            {isPlaying ? "Playing" : "Paused"}
          </span>
          <span className="text-xs font-serif italic truncate text-stone-700">
            {ANNIVERSARY_CONFIG.songTitle}
          </span>
        </div>

        <div className="w-7 h-7 rounded-full bg-rose-50 flex items-center justify-center text-rose-600">
          {isPlaying ? <Volume2 className="w-3.5 h-3.5 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5" />}
        </div>
      </button>
    </motion.div>
  );
}
