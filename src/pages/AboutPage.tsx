import React from 'react';
import Navbar from '../components/layout/Navbar';
import { motion } from 'motion/react';
import { useI18n } from '../i18n/context';

export default function AboutPage() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-brand-silk selection:bg-brand-gold selection:text-brand-emerald">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-6 pt-40 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl md:text-8xl font-serif text-brand-emerald">
            {t('about.title')}
          </h1>

          <div className="prose prose-xl prose-emerald font-light leading-relaxed text-brand-emerald/80 space-y-8">
            <p className="text-2xl font-medium text-brand-emerald italic">
              {t('about.welcome')}
            </p>

            <p>
              {t('about.mission')}
            </p>

            <p>
              {t('about.team')}
            </p>

            <div className="space-y-4">
              <h3 className="text-2xl font-serif text-brand-emerald">{t('about.organize.title')}</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                {t('about.organize.items').split(';').map((item, idx) => (
                  <li key={idx}>{item.trim()}</li>
                ))}
              </ul>
            </div>

            <p>
              {t('about.promise')}
            </p>

            <div className="space-y-4">
              <h3 className="text-2xl font-serif text-brand-emerald">{t('about.why.title')}</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                {t('about.why.items').split(';').map((item, idx) => (
                  <li key={idx}>{item.trim()}</li>
                ))}
              </ul>
            </div>

            <p className="text-xl font-medium text-brand-emerald border-l-4 border-brand-gold pl-6 py-2">
              {t('about.cta')}
            </p>
          </div>
        </motion.div>
      </main>

      <footer className="bg-brand-silk py-20 border-t border-brand-emerald/10 text-center">
        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-emerald/40">
          © {new Date().getFullYear()} EXPLORE KYRGYZSTAN. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
        </div>
      </footer>
    </div>
  );
}
