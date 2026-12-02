import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaEnvelopeOpenText } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';
import { ArtDecoCorner, BurgundyFloralCluster, GoldDivider } from './OrnamentalMotifs';

export default function OpeningEnvelope({ isOpen, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen(true);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 burgundy-velvet-bg overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="دعوة زفاف الدكتور أحمد والدكتورة الشيماء"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={
              isOpening
                ? { y: -24, opacity: 0, scale: 1.03 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative w-full max-w-lg bg-[#4A1A26] arch-card-frame p-3 sm:p-4 card-shadow-lux border border-[#C6A15B]/70"
          >
            <ArtDecoCorner className="hidden sm:block absolute -top-4 -right-4 w-16 h-16 z-20" />
            <BurgundyFloralCluster className="absolute -top-6 -left-6 w-32 h-32 sm:w-44 sm:h-44 z-20" />
            <BurgundyFloralCluster
              flip
              className="absolute -bottom-6 -right-6 w-32 h-32 sm:w-44 sm:h-44 z-20"
            />

            <div className="gold-inner-arch bg-[#39121B]/95 px-6 pt-16 pb-12 sm:px-10 sm:pt-20 sm:pb-14 text-center relative z-10">
              <p className="font-amiri text-xl sm:text-2xl text-[#E6C78A] font-bold">
                {weddingData.bismillah}
              </p>

              <GoldDivider />

              <div className="my-6 space-y-2">
                <h1 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7F0]">
                  {weddingData.couple.groomFull}
                </h1>

                <div className="flex items-center justify-center gap-3 py-1">
                  <span className="h-[1px] w-10 bg-[#C6A15B]/60" />
                  <span className="text-[#E6C78A] text-lg" aria-label="و">
                    <FaHeart />
                  </span>
                  <span className="h-[1px] w-10 bg-[#C6A15B]/60" />
                </div>

                <h2 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-bold text-[#E6C78A]">
                  {weddingData.couple.brideFull}
                </h2>
              </div>

              <GoldDivider className="mb-7" />

              <motion.button
                type="button"
                onClick={handleOpenClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-[#C6A15B] hover:bg-[#D4B26E] text-[#2B0E15] font-cairo font-bold text-base sm:text-lg shadow-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#FAF7F0]"
              >
                <FaEnvelopeOpenText className="text-lg" />
                <span>{weddingData.opening.buttonLabel}</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}