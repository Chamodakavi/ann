'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { Heart, Sparkles, MapPin } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '@/data/memories';
import MilestoneCard from '@/components/MilestoneCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function WindingRoad({ onLightboxOpen }: { onLightboxOpen?: (milestone: typeof ANNIVERSARY_CONFIG.milestones[0]) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();
  const [markerPosition, setMarkerPosition] = useState({ x: 200, y: 0 });
  const [visiblePins, setVisiblePins] = useState<Set<string>>(new Set());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);

  const milestoneCount = ANNIVERSARY_CONFIG.milestones.length;
  const pathHeight = milestoneCount * 400;
  const viewBoxHeight = Math.max(2400, pathHeight);

  const generatePath = (height: number, count: number) => {
    const segmentHeight = height / count;
    let path = `M 200 0 `;
    for (let i = 1; i <= count; i++) {
      const y = i * segmentHeight;
      const x = i % 2 === 0 ? 50 : 350;
      const prevY = (i - 1) * segmentHeight;
      const prevX = i === 1 ? 200 : ((i - 1) % 2 === 0 ? 50 : 350);
      
      // Determine control point directions based on movement direction
      const goingRight = x > prevX;
      const cp1x = prevX + (goingRight ? 150 : -150);
      const cp1y = prevY + segmentHeight * 0.33;
      const cp2x = x + (goingRight ? -150 : 150);
      const cp2y = y - segmentHeight * 0.33;
      path += `C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y} `;
    }
    return path;
  };

  const pathData = generatePath(viewBoxHeight, milestoneCount);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reducedMotion || !pathRef.current) return;
    
    const pathEl = pathRef.current;
    const pathLen = pathEl.getTotalLength();
    const point = pathEl.getPointAtLength(latest * pathLen);
    setMarkerPosition({ x: point.x, y: point.y });
    
    const segmentHeight = viewBoxHeight / milestoneCount;
    ANNIVERSARY_CONFIG.milestones.forEach((milestone, index) => {
      const pinY = (index + 1) * segmentHeight;
      if (point.y >= pinY - 50 && point.y <= pinY + 50) {
        setVisiblePins(prev => new Set(prev).add(milestone.id));
      }
    });
  });

  const parallaxElements = [
    { x: 50, y: 200, size: 40, speed: 0.3, icon: Sparkles, color: "text-rose-400", offset: 20 },
    { x: 350, y: 600, size: 30, speed: 0.5, icon: Sparkles, color: "text-amber-400", offset: -30 },
    { x: 80, y: 1000, size: 35, speed: 0.2, icon: Heart, color: "text-rose-500", offset: 15 },
    { x: 320, y: 1400, size: 25, speed: 0.4, icon: Sparkles, color: "text-amber-500", offset: -25 },
    { x: 60, y: 1800, size: 40, speed: 0.3, icon: Heart, color: "text-rose-400", offset: 10 },
    { x: 340, y: 2200, size: 30, speed: 0.5, icon: Sparkles, color: "text-amber-400", offset: -20 },
  ];

  return (
    <div ref={containerRef} className="relative w-full py-12 overflow-hidden">
      {/* SVG S-Curve Road Background */}
      <div className="absolute inset-0 w-full h-full pointer-events-none flex justify-center z-0 opacity-80">
        <svg
          className="w-full h-full"
          viewBox={`0 0 400 ${viewBoxHeight}`}
          fill="none"
          preserveAspectRatio="none"
        >
          {/* Background dashed/unlit road */}
          <path
            d={pathData}
            stroke="#FDE6E8"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="10 10"
            opacity={0.6}
          />
          
          {/* Animated Gold/Rose Glowing Path */}
          <motion.path
            ref={pathRef}
            d={pathData}
            stroke="url(#roadGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            style={{ pathLength }}
          />
          
          {/* Parallax decorative elements */}
          {!reducedMotion && parallaxElements.map((el, i) => (
            <motion.g
              key={i}
              style={{
                x: useTransform(scrollYProgress, [0, 1], [el.x, el.x + el.offset * el.speed]),
                y: useTransform(scrollYProgress, [0, 1], [el.y, el.y - viewBoxHeight * 0.1 * el.speed]),
              }}
              className="pointer-events-none"
            >
              <el.icon className={`${el.color} opacity-60`} size={el.size} />
            </motion.g>
          ))}
          
          <defs>
            <linearGradient id="roadGradient" x1="0" y1="0" x2="0" y2={viewBoxHeight} gradientUnits="userSpaceOnUse">
              <stop stopColor="#F59E0B" />
              <stop offset="0.5" stopColor="#E11D48" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Traveler marker (heart) following the path */}
      {!reducedMotion && (
        <motion.div
          style={{ x: markerPosition.x, y: markerPosition.y }}
          className="absolute left-1/2 top-0 -translate-x-1/2 pointer-events-none z-10"
        >
          <div className="w-8 h-8 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-6 h-6 text-rose-600 filter drop-shadow-[0_0_10px_rgba(225,29,72,0.8)]"
            >
              <Heart className="w-6 h-6 fill-rose-600" />
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Milestones timeline */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-md mx-auto">
        {ANNIVERSARY_CONFIG.milestones.map((milestone, index) => (
          <MilestoneCard 
            key={milestone.id} 
            milestone={milestone} 
            index={index}
            isPinLit={visiblePins.has(milestone.id)}
          />
        ))}
      </div>
    </div>
  );
}
