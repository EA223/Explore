import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/context';
import { Search, MapPin } from 'lucide-react';

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background with Ethno Pattern Overlay */}
      <div className="absolute inset-0 bg-brand-emerald">
        <img 
          src="https://asiamountains.net/upload/slide/slide-1960x857-07.jpg" 
          alt="Kyrgyzstan Mountains"
          className="w-full h-full object-cover opacity-60 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-emerald/40 via-transparent to-brand-silk/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-left px-4"
        >
          <span className="text-brand-gold font-serif italic text-xl md:text-2xl mb-4 block">
            Небесные Горы
          </span>
          
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] font-serif font-black mb-6 md:mb-8 leading-[0.9] sm:leading-[0.8] tracking-tighter uppercase text-white drop-shadow-2xl">
            Исследуй <br/><span className="text-brand-silk">Кыргызстан</span>
          </h1>

          <p className="max-w-md text-white/80 text-base md:text-lg font-light leading-relaxed mb-8 md:mb-12">
            Откройте для себя нетронутую природу Центральной Азии. От альпийских озер до величественных хребтов Тянь-Шаня.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 md:gap-6">
            <Link 
              to="/chatbot"
              className="bg-brand-gold hover:bg-brand-gold/90 text-brand-emerald font-bold py-4 md:py-5 px-8 md:px-12 rounded-full transition-all flex items-center justify-center gap-2 group/btn uppercase tracking-widest text-[10px]"
            >
              {t('hero.cta')}
              <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Gold Accents */}
      <div className="absolute right-[-10%] top-[20%] w-96 h-96 bg-brand-gold/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-[-5%] bottom-0 w-80 h-80 bg-brand-emerald/20 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
}
