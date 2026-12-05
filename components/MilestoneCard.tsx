"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Milestone } from "@/data/memories";
import ImageWithFallback from "@/components/ImageWithFallback";

interface MilestoneCardProps {
  milestone: Milestone;
  index: number;
  isPinLit?: boolean;
  onLightboxOpen?: (milestone: Milestone) => void;
}

export default function MilestoneCard({
  milestone,
  index,
  isPinLit,
  onLightboxOpen,
}: MilestoneCardProps) {
  const isLeft = milestone.alignment === "left";

  const handleClick = () => {
    if (onLightboxOpen) {
      onLightboxOpen(milestone);
    }
  };

  return (
    <div
      className={`relative w-full flex my-16 sm:my-24 px-4 ${
        isLeft ? "justify-start" : "justify-end"
      }`}
    >
      {/* Road Pin Marker in the center */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none"
        animate={{
          scale: isPinLit ? 1.3 : 1,
          boxShadow: isPinLit ? "0 0 30px rgba(245,158,11,0.8)" : "none",
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="w-8 h-8 rounded-full bg-amber-500/20 backdrop-blur-md flex items-center justify-center animate-pulse">
          <div
            className={`w-4 h-4 rounded-full bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)] flex items-center justify-center text-white transition-all duration-300 ${
              isPinLit ? "scale-125" : ""
            }`}
          >
            <MapPin className="w-2.5 h-2.5 text-white" />
          </div>
        </div>
      </motion.div>

      {/* Polaroid Card Wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 50, rotate: isLeft ? -3 : 3 }}
        whileInView={{ opacity: 1, y: 0, rotate: isLeft ? -2 : 2 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        whileHover={{ scale: 1.02, rotate: 0 }}
        onClick={handleClick}
        className={`w-[82%] sm:w-[320px] bg-white p-3.5 pb-5 rounded-xl shadow-[0_12px_35px_rgba(225,29,72,0.1)] border border-stone-100 cursor-pointer transition-all relative group ${
          isLeft
            ? "mr-auto sm:mr-[calc(50%+30px)]"
            : "ml-auto sm:ml-[calc(50%+30px)]"
        }`}
      >
        {/* Photo frame */}
        <div className="w-full rounded-lg overflow-hidden relative mb-3 shadow-inner bg-rose-50">
          <ImageWithFallback
            src={milestone.image}
            alt={milestone.title}
            aspectRatio="aspect-[4/3]"
            priority={index < 2}
            fallbackIcon="image"
            className="w-full group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute top-2 right-2 z-20 bg-white/85 backdrop-blur-md px-2 py-1 rounded-full text-[10px] text-stone-700 font-sans shadow-sm flex items-center space-x-1 opacity-90">
            <span>Tap</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-rose-600 font-semibold mb-1 uppercase tracking-wider font-sans">
          <span>{milestone.date}</span>
          <span className="text-stone-400 font-normal">
            {milestone.location}
          </span>
        </div>

        <h3 className="text-lg font-serif italic text-stone-900 mb-1.5">
          {milestone.title}
        </h3>

        <p className="text-xs text-stone-600 font-sans line-clamp-2 leading-relaxed">
          {milestone.description}
        </p>
      </motion.div>
    </div>
  );
}
