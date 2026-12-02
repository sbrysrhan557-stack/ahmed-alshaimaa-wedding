import React from 'react';
import { motion } from 'framer-motion';
import {
  FaUtensils,
  FaRing,
  FaGlassCheers,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { weddingData } from '../data/weddingData';
import { GoldDivider } from './OrnamentalMotifs';

const iconMap = {
  dinner: FaUtensils,
  rings: FaRing,
  celebration: FaGlassCheers,
};

export default function EventsSection() {
  return (
    <section id="events" className="relative z-10 py-14 sm:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-12"
        >
          <h2 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-bold text-[#E6C78A]">
            مواعيد الاحتفالات
          </h2>
          <GoldDivider />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {weddingData.events.map((event, index) => {
            const IconComponent = iconMap[event.icon] || FaCalendarAlt;
            const isMainWedding = event.id === 'wedding';

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.14 }}
                whileHover={{ y: -5 }}
                className={`rounded-2xl bg-[#481824]/95 p-7 sm:p-8 text-center card-shadow-lux transition-all duration-300 ${
                  isMainWedding
                    ? 'border-2 border-[#C6A15B] ring-2 ring-[#C6A15B]/25'
                    : 'border border-[#C6A15B]/60'
                }`}
              >
                <div className="mx-auto mb-5 w-14 h-14 rounded-full bg-[#351019] border border-[#C6A15B] text-[#E6C78A] flex items-center justify-center">
                  <IconComponent className="text-2xl" />
                </div>

                <h3 className="font-amiri text-2xl sm:text-3xl font-bold text-[#FAF7F0] mb-4">
                  {event.title}
                </h3>

                <div className="h-[1px] w-16 mx-auto bg-[#C6A15B]/55 mb-4" />

                <div className="space-y-3 text-[#FAF7F0]/90">
                  <p className="flex items-center justify-center gap-2 font-bold text-base sm:text-lg text-[#E6C78A]">
                    <FaCalendarAlt className="text-[#C6A15B] shrink-0" />
                    <span>{event.date}</span>
                  </p>

                  {event.time && (
                    <p className="flex items-center justify-center gap-2 text-sm sm:text-base font-medium text-[#FAF7F0]">
                      <FaClock className="text-[#C6A15B] shrink-0" />
                      <span>{event.time}</span>
                    </p>
                  )}

                  <p className="flex items-center justify-center gap-2 text-sm sm:text-base text-[#FAF7F0]/85 pt-1">
                    <FaMapMarkerAlt className="text-[#C6A15B] shrink-0" />
                    <span>{event.location}</span>
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}