'use client';

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Volume2, VolumeX, MapPin, Heart } from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import { Milestone } from '@/data/memories';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  milestone: Milestone | null;
  allMilestones: Milestone[];
}

export default function Lightbox({ isOpen, onClose, milestone, allMilestones }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPlayingVoice, setIsPlayingVoice] = React.useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previousVoiceClip = useRef<string | null>(null);

  // Update index when milestone changes
  useEffect(() => {
    if (milestone) {
      const index = allMilestones.findIndex(m => m.id === milestone.id);
      if (index !== -1) setCurrentIndex(index);
    }
  }, [milestone, allMilestones]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goToPrevious();
      else if (e.key === 'ArrowRight') goToNext();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, allMilestones.length, onClose]);

  const handleVoicePlay = (clipSrc: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (previousVoiceClip.current === clipSrc && isPlayingVoice) {
      setIsPlayingVoice(false);
      previousVoiceClip.current = null;
      return;
    }
    audioRef.current = new Audio(clipSrc);
    audioRef.current.play().then(() => {
      setIsPlayingVoice(true);
      previousVoiceClip.current = clipSrc;
    }).catch((err) => {
      console.log('Voice clip play error:', err);
      setIsPlayingVoice(false);
    });
    audioRef.current.onended = () => {
      setIsPlayingVoice(false);
      previousVoiceClip.current = null;
    };
  };

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev === 0 ? allMilestones.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev === allMilestones.length - 1 ? 0 : prev + 1));
  };

  if (!isOpen || !milestone) return null;

  const currentMilestone = allMilestones[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md touch-none"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${currentMilestone.title} memory`}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-stone-100 relative overflow-hidden max-h-[90vh] overflow-y-auto touch-none"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors z-10 touch-manipulation"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative">
            <ImageWithFallback
              src={currentMilestone.image}
              alt={currentMilestone.title}
              className="w-full aspect-[4/3]"
              fallbackIcon="image"
            />

            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-stone-900/80 to-transparent">
              <div className="flex items-center justify-between text-white text-sm">
                <span className="font-serif italic">{currentMilestone.date}</span>
                <span className="font-sans text-xs opacity-80">
                  {currentIndex + 1} / {allMilestones.length}
                </span>
              </div>
            </div>

            {allMilestones.length > 1 && (
              <>
                <button
                  onClick={goToPrevious}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-stone-700 shadow-lg touch-manipulation"
                  aria-label="Previous memory"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-stone-700 shadow-lg touch-manipulation"
                  aria-label="Next memory"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div className="p-6">
            <div className="inline-block px-3 py-1 mb-3 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold tracking-wider uppercase font-sans">
              {currentMilestone.date}
            </div>

            <h2 className="text-2xl font-serif italic text-stone-900 mb-1">
              {currentMilestone.title}
            </h2>

            <p className="text-xs text-rose-600 font-medium mb-4 flex items-center">
              <MapPin className="w-3.5 h-3.5 mr-1" />
              {currentMilestone.location}
            </p>

            <div className="w-full h-px bg-stone-100 mb-4" />

            <p className="text-sm text-stone-700 font-sans leading-relaxed mb-6">
              {currentMilestone.memoryNote || currentMilestone.description}
            </p>

            {currentMilestone.voiceClip && (
              <button
                onClick={() => handleVoicePlay(currentMilestone.voiceClip!)}
                className="w-full py-3 px-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 font-medium flex items-center justify-center space-x-2 transition-colors hover:bg-rose-100 touch-manipulation"
              >
                {isPlayingVoice && previousVoiceClip.current === currentMilestone.voiceClip ? (
                  <>
                    <VolumeX className="w-5 h-5" />
                    <span>Stop Voice Note</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5" />
                    <span>Play Voice Note</span>
                  </>
                )}
              </button>
            )}

            <div className="mt-6 flex justify-center">
              <div className="flex items-center space-x-1 text-rose-600 text-xs font-serif italic">
                <Heart className="w-3.5 h-3.5 fill-rose-600" />
                <span>Cherished Memory</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
