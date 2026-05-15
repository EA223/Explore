import React from 'react';
import { categories } from '../../data/places';
import { Category } from '../../types';
import { useI18n } from '../../i18n/context';
import { cn } from '../../lib/utils';
import * as Icons from 'lucide-react';

interface CategoryFilterProps {
  selected: Category | 'all';
  onSelect: (category: Category | 'all') => void;
}

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  const { t, language } = useI18n();

  return (
    <div className="grid grid-cols-2 md:flex md:flex-wrap items-center gap-4">
      <button
        onClick={() => onSelect('all')}
        className={cn(
          "px-6 py-6 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center text-center",
          selected === 'all' 
            ? "bg-brand-emerald text-brand-gold shadow-xl" 
            : "bg-white text-brand-emerald/30 border border-brand-emerald/5 hover:bg-brand-emerald/5"
        )}
      >
        {t('categories.all')}
      </button>

      {categories.map((cat) => {
        const Icon = (Icons as any)[cat.icon];
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={cn(
              "px-6 py-6 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all duration-300 text-center",
              selected === cat.id 
                ? "bg-brand-emerald text-brand-gold shadow-xl" 
                : "bg-white text-brand-emerald/30 border border-brand-emerald/5 hover:bg-brand-emerald/5"
            )}
          >
            {Icon && <Icon size={24} className={selected === cat.id ? "text-brand-gold" : "text-brand-gold/40"} />}
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">
              {cat.label[language]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
