import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { reviewsData, restaurantInfo } from '../data/restaurantData';
import { Star, MessageSquare, ExternalLink, CheckCircle2 } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="reviews" className="py-20 md:py-28 bg-yoruk-cream-muted/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-yoruk-red/10 text-yoruk-red text-xs font-bold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.reviews.badge}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-yoruk-charcoal">
            {t.reviews.title}
          </h2>
          <p className="mt-3 text-yoruk-charcoal-muted text-sm sm:text-base font-normal">
            {t.reviews.subtitle}
          </p>
          <div className="w-16 h-1 bg-yoruk-red mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Overall Rating Banner */}
        <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 shadow-warm-sm border border-yoruk-cream-border mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-yoruk-amber/20 border border-yoruk-amber/30 flex flex-col items-center justify-center text-yoruk-amber-dark flex-shrink-0">
              <span className="text-2xl font-black leading-none">{restaurantInfo.rating}</span>
              <div className="flex text-amber-500 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-2.5 h-2.5 fill-current" />
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-yoruk-charcoal text-base">Google Haritalar Puanı</span>
                <CheckCircle2 className="w-4 h-4 text-blue-500" />
              </div>
              <p className="text-xs text-yoruk-charcoal-muted mt-0.5">
                {restaurantInfo.reviewCount}+ doğrulanmış misafir değerlendirmesi
              </p>
            </div>
          </div>

          <a
            href={restaurantInfo.mapUrls.google}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-yoruk-charcoal hover:bg-black text-white text-xs font-bold transition-all shadow-warm-sm"
          >
            <span>{t.reviews.googleReviewBtn}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviewsData.map((rev) => {
            const comment = language === 'tr' ? rev.comment_tr : rev.comment_en;
            const highlight = language === 'tr' ? rev.highlight_tr : rev.highlight_en;
            const date = language === 'tr' ? rev.date_tr : rev.date_en;

            return (
              <div
                key={rev.id}
                className="bg-white rounded-2xl p-6 shadow-warm-sm hover:shadow-warm-md transition-all duration-300 border border-yoruk-cream-border flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] text-yoruk-charcoal-light">{date}</span>
                  </div>

                  {/* Highlight Pill */}
                  <div className="inline-block px-2.5 py-1 rounded-md bg-yoruk-cream text-yoruk-red text-xs font-bold mb-3 border border-yoruk-cream-border">
                    {highlight}
                  </div>

                  {/* Comment */}
                  <p className="text-xs sm:text-sm text-yoruk-charcoal leading-relaxed">
                    "{comment}"
                  </p>
                </div>

                {/* Author */}
                <div className="mt-5 pt-3.5 border-t border-yoruk-cream-border flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-yoruk-red text-white flex items-center justify-center text-xs font-bold">
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-yoruk-charcoal">{rev.author}</h5>
                    <span className="text-[10px] text-yoruk-charcoal-light">Google Rehber</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
