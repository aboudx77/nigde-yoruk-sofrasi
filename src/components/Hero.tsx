import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { restaurantInfo } from '../data/restaurantData';
import { 
  Flame, 
  Utensils, 
  Star, 
  MapPin, 
  Phone, 
  ArrowRight, 
  Sparkles,
  Clock
} from 'lucide-react';

interface HeroProps {
  onOpenFeast: () => void;
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenFeast, onOpenReservation }) => {
  const { language, t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-yoruk-charcoal text-white pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Background Image with Warm Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2000&q=85"
          alt="Traditional Sac Cooking"
          className="w-full h-full object-cover object-center opacity-30 transform scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-yoruk-charcoal via-yoruk-charcoal/80 to-yoruk-red-dark/70"></div>
        <div className="absolute inset-0 bg-kilim-pattern opacity-10"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Authentic Logo & Badge */}
          <div className="flex items-center space-x-4 mb-6">
            <img
              src="/logo.png"
              alt="Niğde Yörük Sofrası Logo"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-yoruk-amber shadow-glow-amber flex-shrink-0 animate-pulse-subtle"
            />
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-yoruk-amber/20 border border-yoruk-amber/40 text-yoruk-amber-glow text-xs sm:text-sm font-semibold backdrop-blur-md">
                <Flame className="w-3.5 h-3.5 text-yoruk-amber animate-pulse" />
                <span>{t.hero.badge}</span>
              </div>
              <div className="text-xs text-stone-300 mt-1 font-medium">
                {restaurantInfo.address.split(',')[0]} • {restaurantInfo.priceRange}
              </div>
            </div>
          </div>

          {/* Main Editorial Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6">
            {t.hero.titleStart}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yoruk-amber-light via-amber-200 to-yoruk-amber">
              {t.hero.titleHighlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-yoruk-cream-muted leading-relaxed font-light mb-8 max-w-2xl">
            {t.hero.subtitle}
          </p>

          {/* Quick Action Button Suite */}
          <div className="flex flex-wrap gap-3.5 sm:gap-4 mb-12">
            <a
              href="#menu"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-yoruk-red hover:bg-yoruk-red-light text-white font-bold text-sm sm:text-base shadow-warm-lg hover:shadow-glow-amber transition-all duration-200 hover:-translate-y-0.5"
            >
              <Utensils className="w-4 h-4 text-yoruk-amber-light" />
              <span>{t.hero.ctaMenu}</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </a>

            <button
              onClick={onOpenFeast}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-yoruk-amber hover:bg-yoruk-amber-light text-yoruk-charcoal font-extrabold text-sm sm:text-base shadow-warm-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-yoruk-charcoal" />
              <span>{t.hero.ctaFeast}</span>
            </button>

            <a
              href={restaurantInfo.mapUrls.google}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-white/20 transition-all duration-200"
            >
              <MapPin className="w-4 h-4 text-yoruk-amber-light" />
              <span>{t.hero.ctaDirections}</span>
            </a>

            <button
              onClick={onOpenReservation}
              className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-white/20 transition-all duration-200"
            >
              <Sparkles className="w-4 h-4 text-yoruk-amber-light" />
              <span>{t.nav.reserve}</span>
            </button>

            <a
              href={`tel:${restaurantInfo.phoneClean}`}
              className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-white/20 transition-all duration-200"
            >
              <Phone className="w-4 h-4 text-yoruk-amber-light" />
              <span>{t.hero.ctaCall}</span>
            </a>
          </div>

          {/* Social Proof & Trust Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/15">
            {/* Rating */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-yoruk-amber/20 border border-yoruk-amber/30 flex items-center justify-center text-yoruk-amber">
                <Star className="w-5 h-5 fill-yoruk-amber" />
              </div>
              <div>
                <div className="text-lg font-bold text-white leading-none">3.9 / 5.0</div>
                <div className="text-xs text-white/70 mt-1">315+ Google Yorumu</div>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-yoruk-amber-light">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-bold text-white leading-none">08:30 – 19:00</div>
                <div className="text-xs text-white/70 mt-1">Her Gün Açık</div>
              </div>
            </div>

            {/* Kitchen */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-yoruk-amber-light">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-bold text-white leading-none">%100 Odun Sac</div>
                <div className="text-xs text-white/70 mt-1">Geleneksel Ateş</div>
              </div>
            </div>

            {/* Service */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-yoruk-amber-light flex-shrink-0">
                <Utensils className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-bold text-white leading-tight">
                  {language === 'tr' ? 'Mekanda Servis' : 'Dine-In Only'}
                </div>
                <div className="text-[11px] text-amber-300 font-semibold mt-0.5">
                  {language === 'tr' ? 'Paket Servis Yoktur' : 'No Delivery Offered'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
