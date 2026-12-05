'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, X, Sparkles } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '@/data/memories';

export default function LoveLetterModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSealBroken, setIsSealBroken] = useState(false);

  const handleOpenEnvelope = () => {
    setIsSealBroken(true);
    setTimeout(() => {
      setIsOpen(true);
    }, 600);
  };

  return (
    <div className="relative my-20 flex flex-col items-center justify-center px-4 text-center z-20">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center max-w-xs"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-rose-600 font-semibold mb-3 font-sans">
          A Special Note For You
        </span>

        {/* Envelope trigger card */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleOpenEnvelope}
          className="w-full bg-amber-50/80 backdrop-blur-md p-6 rounded-2xl border border-amber-200/80 shadow-[0_15px_35px_rgba(217,119,6,0.12)] cursor-pointer flex flex-col items-center justify-center relative overflow-hidden group"
        >
          <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center mb-4 relative">
            <Mail className="w-8 h-8 text-rose-600 group-hover:scale-110 transition-transform" />
            
            {/* Crimson Wax Seal Button */}
            <motion.div
              animate={isSealBroken ? { scale: [1, 1.3, 0], opacity: [1, 0.8, 0] } : { scale: [1, 1.08, 1] }}
              transition={isSealBroken ? { duration: 0.5 } : { repeat: Infinity, duration: 2.5 }}
              className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-tr from-rose-700 via-rose-600 to-rose-800 shadow-md border-2 border-amber-200 flex items-center justify-center"
            >
              <Heart className="w-4 h-4 fill-amber-200 text-amber-200" />
            </motion.div>
          </div>

          <h3 className="text-xl font-serif italic text-stone-900 mb-1">
            Wax-Sealed Love Letter
          </h3>
          <p className="text-xs text-stone-600 font-sans">
            Tap to break the seal and read my heart
          </p>
        </motion.div>
      </motion.div>

      {/* Love Letter Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-200/60 relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Decorative background paper watermark texture */}
              <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-rose-500/5 pointer-events-none" />

              <div className="flex items-center space-x-2 text-rose-600 mb-6">
                <Sparkles className="w-5 h-5" />
                <span className="text-xs uppercase tracking-widest font-semibold font-sans">
                  2-Year Anniversary Letter
                </span>
              </div>

              {/* Greeting */}
              <h2 className="text-2xl font-serif italic text-stone-900 mb-4 text-left">
                {ANNIVERSARY_CONFIG.loveLetter.greeting}
              </h2>

              {/* Paragraphs with typewriter fade */}
              <div className="space-y-4 text-stone-700 font-sans text-sm leading-relaxed text-left">
                {ANNIVERSARY_CONFIG.loveLetter.paragraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.2, duration: 0.5 }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Sign Off */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-8 text-right font-serif italic text-lg text-rose-700"
              >
                <p>{ANNIVERSARY_CONFIG.loveLetter.signOff}</p>
                <p className="font-semibold">{ANNIVERSARY_CONFIG.coupleNames}</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
