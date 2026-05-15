import React, { useState, useMemo } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Hero from './components/layout/Hero';
import { I18nProvider, useI18n } from './i18n/context';
import { Category, Place } from './types';
import { places } from './data/places';
import CategoryFilter from './components/ui/CategoryFilter';
import PlaceCard from './components/ui/PlaceCard';
import PlaceDetailsDrawer from './components/ui/PlaceDetailsDrawer';
import AIRecommendations from './components/sections/AIRecommendations';
import AboutPage from './pages/AboutPage';
import ChatBotPage from './pages/ChatBotPage';
import { motion, AnimatePresence } from 'motion/react';
import { Map as MapIcon } from 'lucide-react';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  
  React.useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function HomeContent() {
  const { t } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const filteredPlaces = useMemo(() => {
    return places.filter(p => {
      const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
      return matchCategory;
    });
  }, [selectedCategory]);

  return (
    <div id="home" className="min-h-screen bg-brand-silk selection:bg-brand-gold selection:text-brand-emerald">
      <Navbar />
      <Hero />

      {/* Main Content Section */}
      <main id="places" className="max-w-7xl mx-auto px-6 py-32">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-10"
          >
            <h2 className="text-6xl md:text-8xl font-serif text-brand-emerald group cursor-default">
              {t('nav.places')}
            </h2>
            
            <div>
              <CategoryFilter 
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />
            </div>
          </motion.div>
        </div>

        {/* Places Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredPlaces.map((place) => (
              <PlaceCard 
                key={place.id} 
                place={place} 
                onClick={setSelectedPlace} 
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </main>

      <AIRecommendations />

      {/* Footer Info / Map Contact */}
      <footer id="contacts" className="bg-brand-silk py-32 border-t border-brand-emerald/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-24 items-start">
              <div className="space-y-10">
                 <div className="text-3xl font-bold tracking-tighter flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-emerald rounded-full flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-brand-gold rotate-45"></div>
                    </div>
                    <span className="uppercase italic font-serif">EXPLORE</span>
                 </div>
                 <p className="text-brand-emerald/60 font-light leading-relaxed text-lg">
                   Откройте для себя лучшее в Кыргызстане с EXPLORE. Ваш премиальный вход в самое сердце Центральной Азии.
                 </p>
                 <div className="space-y-4 pt-6 border-t border-brand-emerald/5">
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-gold">{t('emergency.title')}</h5>
                    <div className="grid grid-cols-1 gap-3">
                      <div className="flex justify-between items-center text-xs font-bold bg-white/40 p-3 rounded-2xl border border-brand-emerald/5">
                        <span className="text-brand-emerald/60 uppercase tracking-tighter">{t('emergency.gas')}</span>
                        <span className="text-brand-gold font-black">104</span>
                      </div>
                      <div className="flex justify-between items-center text-xs font-bold bg-white/40 p-3 rounded-2xl border border-brand-emerald/5">
                        <span className="text-brand-emerald/60 uppercase tracking-tighter">{t('emergency.police')}</span>
                        <span className="text-brand-gold font-black">102</span>
                      </div>
                      <div className="flex justify-between items-center text-xs font-bold bg-brand-emerald text-white p-3 rounded-2xl shadow-lg shadow-brand-emerald/10">
                        <span className="uppercase tracking-tighter opacity-80">{t('emergency.rescue')}</span>
                        <span className="font-black text-brand-gold">112</span>
                      </div>
                    </div>
                  </div>
                 <div className="flex gap-4">
                 </div>
              </div>

              <div className="space-y-10 md:col-span-2">
                 <h4 className="text-xs uppercase tracking-[0.3em] font-black text-brand-gold">{t('nav.map')}</h4>
                 <a 
                   href="https://www.google.com/maps/place/Kyrgyzstan/@41.2229986,70.5284168,7z/"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="block h-96 md:h-[500px] bg-white rounded-[40px] overflow-hidden relative shadow-2xl group cursor-pointer border border-brand-emerald/5 transition-all duration-500 hover:shadow-brand-emerald/10"
                 >
                    <img 
                      src="https://images.unsplash.com/photo-1541018939203-36eeab6d9f21?q=80&w=1200&auto=format&fit=crop" 
                      className="w-full h-full object-cover grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#0D2B24]/10 mix-blend-multiply opacity-40" style={{ backgroundImage: 'radial-gradient(#0D2B24 0.5px, transparent 0.5px)', backgroundSize: '10px 10px' }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="bg-white/80 backdrop-blur-md px-10 py-5 rounded-full flex items-center gap-4 text-brand-emerald font-black uppercase text-[10px] tracking-widest border border-white/20 shadow-xl group-hover:scale-110 transition-transform duration-500">
                          <MapIcon size={20} className="text-brand-gold" />
                          <span>Открыть Google Карты</span>
                       </div>
                    </div>
                 </a>
              </div>
           </div>

           <div className="mt-32 pt-8 border-t border-brand-emerald/10 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-brand-emerald/40">
              <div className="flex gap-10">
                <span>7 Областей</span>
                <span>1,900+ Локаций</span>
                <span>AI Ассистент Готов</span>
              </div>
              <div className="flex items-center gap-4">
                 <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                 <span>EXPLORE LIVE ОБНОВЛЕНИЯ</span>
              </div>
           </div>
        </div>
      </footer>

      {/* Place Details Drawer */}
      <PlaceDetailsDrawer 
        place={selectedPlace} 
        onClose={() => setSelectedPlace(null)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomeContent />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/chatbot" element={<ChatBotPage />} />
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  );
}
