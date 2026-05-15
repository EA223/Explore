import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { useI18n } from '../../i18n/context';
import { Sparkles, Loader2, MapPin, Compass } from 'lucide-react';
import { motion } from 'motion/react';

export default function AIRecommendations() {
  const { t, language } = useI18n();
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<string | null>(null);

  const generateRecommendation = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a premium luxury travel guide for Kyrgyzstan. Provide 3 unique, specific travel ideas based on the language: ${language}. Focus on culture, nature, and hidden gems. Format as a clean markdown list with short descriptions.`,
      });
      setRecommendation(response.text || '');
    } catch (error) {
      console.error(error);
      setRecommendation(language === 'ru' ? "Извините, сейчас я не могу составить рекомендации. Попробуйте Иссык-Куль!" : "Sorry, I can't provide recommendations right now. Try Issyk-Kul!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-brand-emerald relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
             <div className="flex items-center gap-3 text-brand-gold mb-6">
               <Sparkles className="animate-pulse" />
               <span className="text-xs font-bold uppercase tracking-[0.3em]">{t('recommendations.title')}</span>
             </div>
             <h2 className="text-5xl md:text-6xl text-white font-serif mb-8 leading-tight">
               {t('recommendations.subtitle')}
             </h2>
             <button 
               onClick={generateRecommendation}
               disabled={loading}
               className="group flex items-center gap-4 bg-brand-gold text-brand-emerald px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
             >
               {loading ? <Loader2 className="animate-spin" /> : <Compass className="group-hover:rotate-180 transition-transform duration-500" />}
               {language === 'ru' ? 'Получить совет AI' : language === 'ky' ? 'AI кеңешин алуу' : 'Ask AI Guide'}
             </button>
          </div>

          <div className="flex-1 w-full min-h-[300px]">
             {recommendation ? (
               <motion.div 
                 initial={{ opacity: 0, x: 50 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="glass p-10 rounded-[3rem] text-white/90 leading-relaxed prose prose-invert max-w-none"
               >
                 <div className="whitespace-pre-line">{recommendation}</div>
               </motion.div>
             ) : (
               <div className="w-full h-full border border-white/10 rounded-[3rem] border-dashed flex items-center justify-center text-white/30 p-12 text-center">
                 {language === 'ru' ? 'Нажмите кнопку, чтобы получить персональные рекомендации от ИИ' : 'Click the button to get personalized AI recommendations'}
               </div>
             )}
          </div>
        </div>
      </div>
    </section>
  );
}
