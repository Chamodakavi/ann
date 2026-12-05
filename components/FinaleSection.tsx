'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Gift, Award, CheckCircle2 } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '@/data/memories';

export default function FinaleSection() {
  const [redeemed, setRedeemed] = useState(false);

  const triggerConfetti = () => {
    // Fire confetti in gold and rose colors
    const count = 200;
    const defaults = {
      origin: { y: 0.7 }
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
        colors: ['#E11D48', '#BE123C', '#D97706', '#F59E0B', '#FFF9F5']
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  const handleCelebrate = () => {
    setRedeemed(true);
    triggerConfetti();
  };

  return (
    <section className="relative w-full py-16 px-4 flex flex-col items-center text-center z-20">
      {/* Destination Pin Marker */}
      <div className="mb-6 flex flex-col items-center">
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-amber-200 p-1 shadow-lg flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-rose-600">
            <Award className="w-7 h-7" />
          </div>
        </div>
        <span className="mt-2 text-xs uppercase tracking-widest font-semibold text-rose-600 font-sans">
          Destination Reached
        </span>
        <h2 className="text-3xl font-serif italic text-stone-900">
          Year 2 & Forever
        </h2>
      </div>

      {/* Photo Scrapbook Carousel */}
      <div className="w-full max-w-sm mb-12">
        <h3 className="text-sm font-sans text-stone-600 mb-4 flex items-center justify-center space-x-1">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Our Favorite Moments</span>
          <Sparkles className="w-4 h-4 text-amber-500" />
        </h3>

        <div className="flex space-x-3 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none px-2">
          {ANNIVERSARY_CONFIG.gallery.map((imgSrc: string, i: number) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.04 }}
              className="flex-shrink-0 w-36 aspect-[3/4] bg-white p-2 rounded-xl shadow-md border border-stone-100 snap-center relative overflow-hidden"
            >
              <div className="w-full h-full bg-rose-50 rounded-lg overflow-hidden relative">
                <img
                  src={imgSrc}
                  alt={`Memory ${i + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-rose-50 to-amber-50 -z-10 text-center p-2">
                  <Heart className="w-6 h-6 text-rose-400 mb-1" />
                  <span className="text-[10px] text-stone-500 font-serif italic">Photo #{i + 1}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Date Night Voucher Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-sm bg-gradient-to-br from-white via-rose-50/50 to-amber-50/50 p-6 rounded-3xl border border-rose-200/80 shadow-[0_15px_40px_rgba(225,29,72,0.12)] flex flex-col items-center mb-8 relative"
      >
        <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-semibold uppercase tracking-wider mb-3">
          <Gift className="w-3.5 h-3.5 mr-1" />
          <span>Anniversary Surprise Voucher</span>
        </div>

        <h4 className="text-xl font-serif italic text-stone-900 mb-2">
          One Romantic Dinner Date Tonight
        </h4>
        <p className="text-xs text-stone-600 font-sans mb-6">
          Redeemable anytime for your choice of restaurant & endless dessert.
        </p>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleCelebrate}
          className={`w-full py-3.5 px-6 rounded-2xl font-medium shadow-lg flex items-center justify-center space-x-2 text-sm transition-all ${
            redeemed
              ? 'bg-emerald-600 text-white shadow-emerald-600/30'
              : 'bg-gradient-to-r from-rose-600 to-rose-700 text-white shadow-rose-600/30'
          }`}
        >
          {redeemed ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>Voucher Redeemed! Happy 2 Years!</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-200 animate-spin" />
              <span>Celebrate Us & Redeem</span>
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Final Sign-off */}
      <div className="text-center font-serif italic text-stone-500 text-sm mt-4">
        <p>Created with all my love for our 2-Year Anniversary.</p>
        <p className="text-xs font-sans text-stone-400 mt-1">Here is to many more chapters together.</p>
      </div>
    </section>
  );
}
