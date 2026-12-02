import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { highlightsData } from '../data/restaurantData';
import { Flame, Leaf, HeartHandshake, Award } from 'lucide-react';

export const Highlights: React.FC = () => {
  const { language, t } = useLanguage();

  const icons = [
    <Flame className="w-6 h-6 text-yoruk-red" />,
    <Leaf className="w-6 h-6 text-emerald-700" />,
    <HeartHandshake className="w-6 h-6 text-yoruk-amber-dark" />,
    <Award className="w-6 h-6 text-amber-600" />
  ];

  return (
    <section id="highlights" className="py-16 md:py-24 bg-yoruk-cream-muted/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-yoruk-amber-dark uppercase block mb-2">
            {t.highlights.subtitle}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-yoruk-charcoal">
            {t.highlights.title}
          </h2>
          <div className="w-16 h-1 bg-yoruk-red mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlightsData.map((item, index) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 sm:p-7 shadow-warm-sm hover:shadow-warm-md transition-all duration-300 border border-yoruk-cream-border hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-yoruk-cream flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {icons[index]}
                </div>
                <h3 className="font-serif text-xl font-bold text-yoruk-charcoal mb-2.5 group-hover:text-yoruk-red transition-colors">
                  {language === 'tr' ? item.title_tr : item.title_en}
                </h3>
                <p className="text-sm text-yoruk-charcoal-muted leading-relaxed">
                  {language === 'tr' ? item.desc_tr : item.desc_en}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-yoruk-cream-border/60 flex items-center text-xs font-semibold text-yoruk-amber-dark">
                <span>0{index + 1}</span>
                <span className="mx-2 text-yoruk-cream-border">•</span>
                <span>{language === 'tr' ? 'Kadim Miras' : 'Ancient Heritage'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
