"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Heart, Sparkles, Sunrise, Clock } from "lucide-react";
import { ANNIVERSARY_CONFIG } from "@/data/memories";

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);
  const [secondaryStats, setSecondaryStats] = useState({
    weeks: 0,
    totalHours: 0,
    sunrises: 0,
  });

  useEffect(() => {
    setMounted(true);

    const calculateTime = () => {
      const start = new Date(ANNIVERSARY_CONFIG.startDate).getTime();
      const now = new Date().getTime();
      const difference = Math.max(0, now - start);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });

      const weeks = Math.floor(days / 7);
      const totalHours = Math.floor(difference / (1000 * 60 * 60));
      const sunrises = days;
      setSecondaryStats({ weeks, totalHours, sunrises });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
      <section className="relative w-full h-[100svh] flex flex-col items-center justify-between p-6 text-center select-none overflow-hidden">
        <div className="w-full h-12" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center max-w-sm mx-auto my-auto"
        >
          <div className="relative w-36 h-36 mb-6 rounded-full p-1.5 bg-gradient-to-tr from-amber-400 via-rose-500 to-amber-200 shadow-[0_10px_30px_rgba(225,29,72,0.2)]">
            <div className="w-full h-full rounded-full overflow-hidden bg-rose-50 relative flex items-center justify-center">
              <img
                src="/images/main.jpg"
                alt={ANNIVERSARY_CONFIG.coupleNames}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center bg-rose-50/90 -z-10">
                <Sparkles className="w-12 h-12 text-rose-500 animate-pulse" />
              </div>
            </div>
            <div className="absolute bottom-2 right-2 bg-rose-600 text-white p-2 rounded-full shadow-lg">
              <Heart className="w-4 h-4 fill-white" />
            </div>
          </div>
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs uppercase tracking-[0.2em] text-rose-600 font-semibold mb-2 font-sans"
          >
            Celebrating 2 Years
          </motion.span>
          <h1 className="text-4xl sm:text-5xl font-serif italic text-stone-900 mb-3 tracking-tight">
            {ANNIVERSARY_CONFIG.coupleNames}
          </h1>
          <p className="text-sm text-stone-600 font-sans mb-8 max-w-xs">
            Every second with you is a gift written in the stars.
          </p>
          <div className="grid grid-cols-4 gap-2 w-full max-w-xs p-3.5 rounded-2xl glass border border-white/60 shadow-[0_8px_30px_rgb(225,29,72,0.06)]">
            <div className="flex flex-col items-center">
              <span className="text-xl font-serif font-bold text-rose-600">
                —
              </span>
              <span className="text-[10px] uppercase tracking-wider text-stone-500">
                Days
              </span>
            </div>
            <div className="flex flex-col items-center border-l border-stone-200">
              <span className="text-xl font-serif font-bold text-stone-800">
                —
              </span>
              <span className="text-[10px] uppercase tracking-wider text-stone-500">
                Hours
              </span>
            </div>
            <div className="flex flex-col items-center border-l border-stone-200">
              <span className="text-xl font-serif font-bold text-stone-800">
                —
              </span>
              <span className="text-[10px] uppercase tracking-wider text-stone-500">
                Mins
              </span>
            </div>
            <div className="flex flex-col items-center border-l border-stone-200">
              <span className="text-xl font-serif font-bold text-stone-800">
                —
              </span>
              <span className="text-[10px] uppercase tracking-wider text-stone-500">
                Secs
              </span>
            </div>
          </div>
        </motion.div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center pb-6 text-stone-500"
        >
          <span className="text-xs font-sans tracking-wide mb-1 text-stone-500">
            Scroll down to walk our road
          </span>
          <ChevronDown className="w-5 h-5 text-rose-500 animate-bounce" />
        </motion.div>
      </section>
    );
  }

  return (
    <section className="relative w-full h-[100svh] flex flex-col items-center justify-between p-6 text-center select-none overflow-hidden">
      {/* Top spacer */}
      <div className="w-full h-12" />

      {/* Center hero content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex flex-col items-center max-w-sm mx-auto my-auto"
      >
        {/* Photo avatar */}
        <div className="relative w-36 h-36 mb-6 rounded-full p-1.5 bg-gradient-to-tr from-amber-400 via-rose-500 to-amber-200 shadow-[0_10px_30px_rgba(225,29,72,0.2)]">
          <div className="w-full h-full rounded-full overflow-hidden bg-rose-50 relative flex items-center justify-center">
            <img
              src="/images/main.jpg"
              alt={ANNIVERSARY_CONFIG.coupleNames}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-rose-50/90 -z-10">
              <Sparkles className="w-12 h-12 text-rose-500 animate-pulse" />
            </div>
          </div>
          <div className="absolute bottom-2 right-2 bg-rose-600 text-white p-2 rounded-full shadow-lg">
            <Heart className="w-4 h-4 fill-white" />
          </div>
        </div>

        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xs uppercase tracking-[0.2em] text-rose-600 font-semibold mb-2 font-sans"
        >
          Celebrating 2 Years
        </motion.span>

        <h1 className="text-4xl sm:text-5xl font-serif italic text-stone-900 mb-3 tracking-tight">
          {ANNIVERSARY_CONFIG.coupleNames}
        </h1>

        <p className="text-sm text-stone-600 font-sans mb-8 max-w-xs">
          Every second with you is a gift written in the stars.
        </p>

        {/* Live Relationship Counter */}
        <div className="grid grid-cols-4 gap-2 w-full max-w-xs p-3.5 rounded-2xl glass border border-white/60 shadow-[0_8px_30px_rgb(225,29,72,0.06)]">
          <div className="flex flex-col items-center">
            <span className="text-xl font-serif font-bold text-rose-600">
              {timeLeft.days}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-stone-500">
              Days
            </span>
          </div>
          <div className="flex flex-col items-center border-l border-stone-200">
            <span className="text-xl font-serif font-bold text-stone-800">
              {timeLeft.hours}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-stone-500">
              Hours
            </span>
          </div>
          <div className="flex flex-col items-center border-l border-stone-200">
            <span className="text-xl font-serif font-bold text-stone-800">
              {timeLeft.minutes}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-stone-500">
              Mins
            </span>
          </div>
          <div className="flex flex-col items-center border-l border-stone-200">
            <span className="text-xl font-serif font-bold text-stone-800">
              {timeLeft.seconds}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-stone-500">
              Secs
            </span>
          </div>
        </div>

        {/* Secondary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-stone-500 font-sans"
        >
          <div className="flex items-center space-x-1 bg-white/50 px-3 py-1.5 rounded-full border border-stone-100">
            <Sunrise className="w-3.5 h-3.5 text-rose-500" />
            <span>{secondaryStats.sunrises} sunrises together</span>
          </div>
          <div className="flex items-center space-x-1 bg-white/50 px-3 py-1.5 rounded-full border border-stone-100">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>{secondaryStats.totalHours.toLocaleString()} hours</span>
          </div>
          <div className="flex items-center space-x-1 bg-white/50 px-3 py-1.5 rounded-full border border-stone-100">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>{secondaryStats.weeks} weeks</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="flex flex-col items-center pb-6 text-stone-500"
      >
        <span className="text-xs font-sans tracking-wide mb-1 text-stone-500">
          Scroll down to walk our road
        </span>
        <ChevronDown className="w-5 h-5 text-rose-500 animate-bounce" />
      </motion.div>
    </section>
  );
}
