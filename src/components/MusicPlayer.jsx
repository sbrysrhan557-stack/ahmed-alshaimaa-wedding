import React, { useEffect, useRef, useState } from 'react';
import { FaMusic, FaPause } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';

export default function MusicPlayer({ shouldStart }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!shouldStart || !audioRef.current) return;

    const audio = audioRef.current;
    audio.volume = 0.45;

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setHasError(false);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [shouldStart]);

  const toggleAudio = () => {
    if (!audioRef.current || hasError) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setHasError(true));
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2">
      <audio
        ref={audioRef}
        src={weddingData.audio.src}
        loop
        preload="none"
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      {hasError ? (
        <div
          className="max-w-[250px] rounded-xl bg-[#3A141E]/95 border border-[#C6A15B] px-3.5 py-2.5 text-xs text-[#FAF7F0] shadow-lg leading-relaxed"
          role="status"
        >
          {weddingData.audio.fallbackNote}
        </div>
      ) : (
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#C6A15B] hover:bg-[#D4B26E] text-[#2B0E15] font-bold shadow-lg text-xs sm:text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FAF7F0]"
        >
          <span className="w-7 h-7 rounded-full bg-[#2B0E15]/15 flex items-center justify-center">
            {isPlaying ? <FaPause /> : <FaMusic />}
          </span>
          <span>{isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}</span>
        </button>
      )}
    </div>
  );
}