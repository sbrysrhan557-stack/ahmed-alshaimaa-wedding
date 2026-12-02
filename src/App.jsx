import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import OpeningEnvelope from './components/OpeningEnvelope';
import HeroSection from './components/HeroSection';
import CountdownSection from './components/CountdownSection';
import EventsSection from './components/EventsSection';
import LocationSection from './components/LocationSection';
import FamilyAndFooter from './components/FamilyAndFooter';
import MusicPlayer from './components/MusicPlayer';
import { FloatingPetals } from './components/OrnamentalMotifs';

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [startMusic, setStartMusic] = useState(false);

  const handleOpenInvitation = (playMusic) => {
    setStartMusic(playMusic);
    setTimeout(() => {
      setIsInvitationOpen(true);
    }, 550);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div dir="rtl" className="min-h-screen burgundy-velvet-bg text-[#FAF7F0] relative">
        <FloatingPetals />

        <OpeningEnvelope isOpen={isInvitationOpen} onOpen={handleOpenInvitation} />

        {isInvitationOpen && (
          <main className="relative z-10">
            <HeroSection />
            <CountdownSection />
            <EventsSection />
            <LocationSection />
            <FamilyAndFooter />
          </main>
        )}

        <MusicPlayer shouldStart={startMusic} />
      </div>
    </MotionConfig>
  );
}