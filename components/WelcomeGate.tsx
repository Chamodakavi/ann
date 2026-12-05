'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Headphones, Sparkles, VolumeX, Music } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '@/data/memories';

interface WelcomeGateProps {
  onStart: (skipAudio?: boolean) => void;
}

export default function WelcomeGate({ onStart }: WelcomeGateProps) {
  const [isExiting, setIsExiting] = useState(false);
  const [daysTogether, setDaysTogether] = useState(0);

  useEffect(() => {
    const start = new Date(ANNIVERSARY_CONFIG.startDate).getTime();
    const now = new Date().getTime();
    const difference = Math.max(0, now - start);
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    setDaysTogether(days);
  }, []);

  useEffect(() => {
    try {
      const hasStarted = sessionStorage.getItem('anniversary-started');
      if (hasStarted === 'true') {
        setIsExiting(true);
        setTimeout(() => onStart(true), 100);
      }
    } catch (e) {
      // sessionStorage not available
    }
  }, [onStart]);

  const handleBegin = (skipAudio = false) => {
    setIsExiting(true);
    try {
      sessionStorage.setItem('anniversary-started', 'true');
    } catch (e) {}
    
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(30);
    }
    
    setTimeout(() => {
      onStart(skipAudio);
    }, 800);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-stone-900/40 backdrop-blur-xl overflow-hidden -webkit-backdrop-filter-blur-xl"
        >
          {/* Decorative background ambient glow */}
          <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-rose-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="relative z-10 w-full max-w-sm p-8 rounded-3xl glass text-center"
          >
            {/* Hero thumbnail fallback circle */}
            <div className="relative w-28 h-28 mb-6 rounded-full p-1 bg-gradient-to-tr from-amber-400 via-rose-500 to-amber-200 shadow-lg mx-auto">
              <div className="w-full h-full rounded-full overflow-hidden bg-rose-100 flex items-center justify-center relative">
                <img
                  src={ANNIVERSARY_CONFIG.heroImage}
                  alt={ANNIVERSARY_CONFIG.coupleNames}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-rose-50/80 -z-10">
                  <Sparkles className="w-10 h-10 text-rose-500 animate-pulse" />
                </div>
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -bottom-1 -right-1 bg-rose-600 text-white p-2 rounded-full shadow-md"
              >
                <Heart className="w-4 h-4 fill-white" />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-block px-3 py-1 mb-3 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold tracking-wider uppercase font-sans"
            >
              {daysTogether} Days of Loving You
            </motion.div>

            <h1 className="text-3xl font-serif italic text-stone-900 mb-2">
              Our 2-Year Journey
            </h1>
            <p className="text-sm text-stone-600 mb-8 font-sans">
              {ANNIVERSARY_CONFIG.coupleNames}
            </p>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleBegin(false)}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-700 text-white font-medium shadow-[0_10px_25px_rgba(225,29,72,0.3)] flex items-center justify-center space-x-3 text-sm transition-all hover:shadow-[0_15px_30px_rgba(225,29,72,0.4)] group touch-manipulation"
            >
              <Headphones className="w-5 h-5 text-rose-200 group-hover:rotate-12 transition-transform" />
              <span>Put on Headphones & Start</span>
              <Heart className="w-4 h-4 fill-white text-white animate-pulse" />
            </motion.button>

            {/* Continue without sound option */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleBegin(true)}
              className="w-full mt-3 py-3 px-4 rounded-xl bg-white/50 hover:bg-white/70 text-stone-600 font-medium text-sm transition-colors flex items-center justify-center space-x-2 touch-manipulation"
            >
              <Music className="w-4 h-4 text-stone-400" />
              <VolumeX className="w-4 h-4 text-stone-400" />
              <span>Continue without sound</span>
            </motion.button>

            <p className="text-[11px] text-stone-400 mt-4 font-sans">
              Tap to begin with ambient sound & music
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
