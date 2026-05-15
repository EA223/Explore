import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Place } from '../../types';
import { useI18n } from '../../i18n/context';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PlaceCardProps {
  place: Place;
  onClick: (place: Place) => void;
  key?: string | number;
}

export default function PlaceCard({ place, onClick }: PlaceCardProps) {
  const { t, language } = useI18n();

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer h-[520px] border border-brand-emerald/5"
      onClick={() => onClick(place)}
    >
      {/* image Container */}
      <div className="absolute inset-0">
        <img 
          src={place.images[0]} 
          alt={place.name[language]}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-emerald via-brand-emerald/10 to-transparent opacity-90" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-10 flex flex-col justify-end">
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-brand-silk/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-brand-gold">
               ★ {place.rating}
            </span>
          </div>
        </div>

        <h3 className="text-4xl font-serif text-white mb-3 leading-[0.9] group-hover:text-brand-gold transition-colors duration-300 uppercase italic">
          {place.name[language]}
        </h3>

        <p className="text-white/85 text-sm font-light leading-relaxed mb-8 line-clamp-2 max-w-[85%]">
          {place.description[language]}
        </p>

        <button 
          className="w-full py-4 border border-white/30 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-white hover:bg-white hover:text-brand-emerald transition-all duration-500"
        >
          {t('place.explore')}
        </button>
      </div>

      {/* Ethno Corner Patterns */}
      <div className="absolute top-6 right-6 w-12 h-12 border-t border-r border-brand-gold/30 opacity-40 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}
