'use client';

import React, { useState, useRef, useEffect } from 'react';
import WelcomeGate from '@/components/WelcomeGate';
import MusicController from '@/components/MusicController';
import HeroSection from '@/components/HeroHeader';
import WindingRoad from '@/components/WindingRoad';
import Lightbox from '@/components/Lightbox';
import LoveLetterModal from '@/components/LoveLetterModal';
import FinaleSection from '@/components/FinaleSection';
import { ANNIVERSARY_CONFIG } from '@/data/memories';

export default function Home() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxMilestone, setLightboxMilestone] = useState<typeof ANNIVERSARY_CONFIG.milestones[0] | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const voiceNoteRef = useRef<HTMLAudioElement | null>(null);

  // Handle welcome gate start
  const handleStart = (skipAudio = false) => {
    setHasStarted(true);
    if (!skipAudio && audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Audio play prevented or missing file:", err);
      });
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Audio play error:", err);
      });
    }
  };

  // Handle voice note playback (for love letter)
  const playVoiceNote = () => {
    if (voiceNoteRef.current) {
      voiceNoteRef.current.play().catch((err) => {
        console.log("Voice note play error:", err);
      });
    }
  };

  // Open lightbox
  const openLightbox = (milestone: typeof ANNIVERSARY_CONFIG.milestones[0]) => {
    setLightboxMilestone(milestone);
    setLightboxOpen(true);
  };

  // Close lightbox
  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxMilestone(null);
  };

  // Determine if passcode gate should show
  // const showPasscode = ANNIVERSARY_CONFIG.passcode.enabled && !hasStarted;

  return (
    <div className="relative min-h-screen bg-[#FFF9F5] text-[#292524] overflow-x-hidden font-sans">
      {/* Hidden audio tag for background music */}
      <audio
        ref={audioRef}
        src={ANNIVERSARY_CONFIG.audioSrc}
        loop
        preload="auto"
      />

      {/* Voice note audio for love letter */}
      {ANNIVERSARY_CONFIG.voiceNoteSrc && (
        <audio ref={voiceNoteRef} src={ANNIVERSARY_CONFIG.voiceNoteSrc} preload="auto" />
      )}

      {/* Desktop blurred backdrop container */}
      <div className="fixed inset-0 bg-[#FCEEE9]/60 pointer-events-none hidden md:block backdrop-blur-3xl -z-10" />

      {/* Welcome Gate Overlay */}
      {!hasStarted && <WelcomeGate onStart={handleStart} />}

      {/* Main Mobile App Container (Max 480px centered on Desktop) */}
      <main className="relative w-full max-w-[480px] min-h-screen mx-auto bg-[#FFF9F5] shadow-[0_0_50px_rgba(225,29,72,0.06)] border-x border-rose-100/60 pb-16">
        {/* Floating Vinyl Music Controller */}
        <MusicController
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          audioRef={audioRef}
        />

        {/* Phase 3: Hero Section & Live Relationship Counter */}
        <HeroSection />

        {/* Phase 4: Scroll-Linked Winding Road & Milestones */}
        <WindingRoad />

        {/* Phase 5: Interactive Wax-Sealed Love Letter */}
        <LoveLetterModal />

        {/* Phase 6: Finale & Surprise Celebration */}
        <FinaleSection />

        {/* Lightbox Modal */}
        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          milestone={lightboxMilestone}
          allMilestones={ANNIVERSARY_CONFIG.milestones}
        />
      </main>
    </div>
  );
}
