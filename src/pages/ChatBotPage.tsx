import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, ArrowLeft, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/context';
import { getChatResponse } from '../services/gemini';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function ChatBotPage() {
  const { t, language } = useI18n();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await getChatResponse(input, history);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-brand-silk flex flex-col">
      {/* Header */}
      <header className="bg-brand-emerald text-white py-6 px-6 sticky top-0 z-20 shadow-xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:text-brand-gold transition-colors group">
            <ArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-black uppercase tracking-widest">{t('nav.home')}</span>
          </Link>
          <div className="text-center">
            <h1 className="text-xl font-serif">{t('chatbot.title')}</h1>
          </div>
          <div className="w-10 h-10 bg-brand-gold/20 rounded-full flex items-center justify-center">
            <Sparkles size={20} className="text-brand-gold animate-pulse" />
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-6 flex flex-col">
        <div 
          ref={scrollRef}
          className="flex-1 space-y-6 overflow-y-auto mb-6 pr-2 scrollbar-thin scrollbar-thumb-brand-emerald/10"
        >
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-40">
              <div>
                <h3 className="text-2xl font-serif text-brand-emerald">{t('chatbot.welcome')}</h3>
              </div>
            </div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                  m.role === 'user' ? 'bg-brand-gold text-brand-emerald' : 'bg-white text-brand-emerald border border-brand-emerald/5'
                }`}>
                  {m.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className={`max-w-[80%] px-6 py-4 rounded-[2rem] shadow-sm leading-relaxed text-sm ${
                  m.role === 'user' 
                    ? 'bg-brand-emerald text-white rounded-tr-none' 
                    : 'bg-white text-brand-emerald border border-brand-emerald/5 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center border border-brand-emerald/5 shadow-lg">
                <Loader2 size={20} className="animate-spin text-brand-gold" />
              </div>
              <div className="bg-white/50 px-6 py-4 rounded-[2rem] rounded-tl-none border border-brand-emerald/5">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="relative">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('chatbot.placeholder')}
            className="w-full bg-white border border-brand-emerald/10 rounded-full px-8 py-5 pr-16 focus:outline-none focus:ring-4 focus:ring-brand-gold/20 transition-all shadow-2xl text-brand-emerald placeholder:text-brand-emerald/30"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-emerald text-brand-gold rounded-full flex items-center justify-center hover:bg-brand-emerald/90 transition-all disabled:opacity-50 disabled:grayscale group"
          >
            <Send size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
        <p className="text-[8px] text-center mt-4 uppercase tracking-[0.3em] font-black text-brand-emerald/30">
          Powered by Gemini AI • Kyrgyz Travel Assistant
        </p>
      </main>
    </div>
  );
}
