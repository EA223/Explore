import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Place } from '../../types';
import { useI18n } from '../../i18n/context';
import { X, MapPin, Clock, Info, Navigation, Star, History, Image as ImageIcon } from 'lucide-react';

interface PlaceDetailsDrawerProps {
  place: Place | null;
  onClose: () => void;
}

export default function PlaceDetailsDrawer({ place, onClose }: PlaceDetailsDrawerProps) {
  const { language, t } = useI18n();

  if (!place) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-emerald/40 backdrop-blur-sm"
        />

        {/* Drawer Content */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-2xl bg-brand-silk dark:bg-[#032d22] h-full shadow-2xl flex flex-col overflow-y-auto"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-12 h-12 glass rounded-full flex items-center justify-center text-brand-emerald hover:scale-110 transition-transform"
          >
            <X size={24} />
          </button>

          {/* image Gallery / Hero */}
          <div className="relative h-[500px] flex-shrink-0">
            <div className="flex h-full overflow-x-auto snap-x scrollbar-hide">
              {place.images.map((img, idx) => (
                <img 
                  key={idx}
                  src={img}
                  alt={`${place.name[language]} ${idx}`}
                  className="w-full h-full object-cover snap-center flex-shrink-0"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-brand-silk dark:to-[#032d22]" />
            <div className="absolute bottom-10 left-8 flex gap-2">
               <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-white text-sm font-bold border border-white/20">
                 <ImageIcon size={16} />
                 <span>1 / {place.images.length}</span>
               </div>
            </div>
          </div>

          {/* Content Body */}
          <div className="px-8 md:px-12 pb-12 -mt-12 relative">
            <div className="flex items-center gap-3 text-brand-gold mb-4 uppercase tracking-[0.3em] font-bold text-[10px]">
              <MapPin size={12} />
              <span>{place.category}</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-serif text-brand-emerald dark:text-brand-silk mb-6 leading-tight">
              {place.name[language]}
            </h2>

            <div className="flex items-center gap-8 mb-10 border-y border-brand-emerald/10 dark:border-white/10 py-8">
               <div className="text-center">
                 <div className="text-brand-gold font-bold text-3xl">{place.rating}</div>
                 <div className="text-[10px] uppercase font-bold text-brand-emerald/40 dark:text-white/40">{t('place.reviews')}</div>
               </div>
               <div className="text-center">
                 <div className="text-brand-gold font-bold text-xl flex items-center gap-1 justify-center">
                   <Clock size={18} />
                   <span>{place.hours?.[language] || '24h'}</span>
                 </div>
                 <div className="text-[10px] uppercase font-bold text-brand-emerald/40 dark:text-white/40">{t('place.hours')}</div>
               </div>
               <div className="text-center">
                 <div className="text-brand-gold font-bold text-xl">{place.price?.[language] || 'Free'}</div>
                 <div className="text-[10px] uppercase font-bold text-brand-emerald/40 dark:text-white/40">{t('place.price')}</div>
               </div>
            </div>

            {/* Description */}
            <div className="space-y-16">
               <div className="space-y-6">
                  <div className="flex items-center gap-2 text-brand-gold uppercase tracking-widest font-bold text-xs">
                    <Info size={16} />
                    <span>{t('place.description')}</span>
                  </div>
                  <p className="text-brand-emerald dark:text-brand-silk/90 text-2xl leading-relaxed font-light italic">
                    {place.description[language]}
                  </p>
               </div>

               <div className="space-y-4">
                  <div className="flex items-center gap-2 text-brand-gold uppercase tracking-widest font-bold text-xs">
                    <Clock size={16} />
                    <span>{t('place.bestTime')}</span>
                  </div>
                  <p className="text-brand-emerald dark:text-brand-silk/70 font-medium italic text-lg">
                    {place.bestTime?.[language] || 'All year round'}
                  </p>
               </div>
            </div>

            {/* Action Bar */}
            <div className="mt-20 sticky bottom-0 pt-6 pb-2 bg-brand-silk/90 dark:bg-[#032d22]/90 backdrop-blur-md">
               <a 
                 href={`https://2gis.kg/search/${place.name.ru}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex items-center justify-center gap-3 bg-brand-emerald text-white w-full py-6 rounded-2xl font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-brand-emerald/20"
               >
                 <Navigation size={20} className="text-brand-gold" />
                 <span>{t('place.route')}</span>
               </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
