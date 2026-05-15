import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useI18n } from '../../i18n/context';
import { Language } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { language, setLanguage, t } = useI18n();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages: { code: Language; label: string }[] = [
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
    { code: 'ky', label: 'Кыргызча' },
  ];

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navItems = [
    { id: 'home', path: '/' },
    { id: 'places', path: '/#places' },
    { id: 'about', path: '/about' },
  ];

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 h-20 flex items-center',
      isScrolled || location.pathname !== '/' ? 'glass border-b border-brand-emerald/10' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center group cursor-pointer">
          <span className={cn(
            "text-2xl font-serif tracking-widest font-bold italic transition-colors duration-300",
            isScrolled || location.pathname !== '/' ? "text-brand-emerald dark:text-brand-gold" : "text-white drop-shadow-md"
          )}>
            EXPLORE
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navItems.map((item) => (
            <Link 
              key={item.id}
              to={item.path} 
              className={cn(
                "text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 hover:text-brand-gold",
                isScrolled || location.pathname !== '/' ? "text-brand-emerald/70 dark:text-white/60" : "text-white/90 drop-shadow-sm"
              )}
            >
              {t(`nav.${item.id}`)}
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="nav-underline"
                  className="h-px bg-brand-gold mt-1"
                />
              )}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="relative">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className={cn(
                "p-2 rounded-full hover:bg-white/10 transition-colors flex items-center gap-1",
                isScrolled ? "text-brand-emerald" : "text-white"
              )}
            >
              <Globe size={20} />
              <span className="text-xs uppercase font-bold">{language}</span>
            </button>
            
            <AnimatePresence>
              {isLangOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-40 glass rounded-2xl overflow-hidden shadow-2xl p-2"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-brand-emerald/5 transition-colors",
                        language === lang.code ? "text-brand-gold font-bold" : "text-brand-emerald"
                      )}
                    >
                      {lang.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu className={isScrolled ? "text-brand-emerald" : "text-white"} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass mt-4 rounded-[2rem] overflow-hidden border border-brand-emerald/10 shadow-2xl"
          >
            <div className="p-8 flex flex-col gap-6">
              {[
                { id: 'home', path: '/' },
                { id: 'places', path: '/#places' },
                { id: 'about', path: '/about' },
                { id: 'contacts', path: '/#contacts' }
              ].map((item, idx) => (
                <Link 
                  key={item.id} 
                  to={item.path}
                  className="text-2xl font-serif text-brand-emerald border-b border-brand-emerald/5 pb-4 flex items-center justify-between group"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="flex items-center gap-4">
                    <span className="text-xs font-bold text-brand-gold italic">0{idx + 1}.</span>
                    {t(`nav.${item.id}`)}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-gold">
                    →
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
