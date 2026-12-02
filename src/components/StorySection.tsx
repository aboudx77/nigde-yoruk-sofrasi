import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Check, Quote, Sparkles } from 'lucide-react';

export const StorySection: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    t.story.feature1,
    t.story.feature2,
    t.story.feature3,
    t.story.feature4
  ];

  return (
    <section id="story" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Column: Layered Images */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Image */}
              <div className="rounded-3xl overflow-hidden shadow-warm-lg border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=900&q=80"
                  alt="Yörük Flatbread Baking"
                  className="w-full h-80 sm:h-96 object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Accent Card */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-yoruk-red text-white p-5 rounded-2xl shadow-warm-lg max-w-xs border-2 border-white/20">
                <div className="flex items-center space-x-2 text-yoruk-amber-light text-xs font-bold uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Odun Ateşi & Bakır Sahan</span>
                </div>
                <div className="font-serif text-lg font-bold leading-snug">
                  "Közün kokusu, sacın sıcaklığı ve dost sofrası..."
                </div>
              </div>

              {/* Decorative Backdrop */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-yoruk-amber/20 rounded-full blur-2xl -z-10"></div>
            </div>
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-yoruk-amber/15 text-yoruk-amber-dark text-xs font-bold uppercase tracking-wider mb-4">
              <span>{t.story.tag}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-yoruk-charcoal leading-tight mb-6">
              {t.story.title}
            </h2>

            <div className="space-y-4 text-yoruk-charcoal-muted leading-relaxed font-normal mb-8">
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
            </div>

            {/* Quote Box */}
            <div className="bg-yoruk-cream p-5 sm:p-6 rounded-2xl border-l-4 border-yoruk-red mb-8 relative">
              <Quote className="w-8 h-8 text-yoruk-red/20 absolute top-4 right-4" />
              <p className="font-serif italic text-base sm:text-lg text-yoruk-charcoal font-medium relative z-10">
                "{t.story.quote}"
              </p>
            </div>

            {/* Key Checklist Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  </div>
                  <span className="text-sm font-semibold text-yoruk-charcoal">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
