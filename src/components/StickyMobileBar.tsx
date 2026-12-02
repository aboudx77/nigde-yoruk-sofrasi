import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { restaurantInfo } from '../data/restaurantData';
import { Phone, Utensils, Navigation, ShoppingBag, Calendar } from 'lucide-react';

interface StickyMobileBarProps {
  onOpenFeast: () => void;
  onOpenReservation: () => void;
  feastItemCount: number;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({
  onOpenFeast,
  onOpenReservation,
  feastItemCount
}) => {
  const { language } = useLanguage();

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-yoruk-cream-border py-2 px-3 shadow-2xl">
      <div className="grid grid-cols-5 gap-1 items-center text-center">
        {/* Call */}
        <a
          href={`tel:${restaurantInfo.phoneClean}`}
          className="flex flex-col items-center justify-center p-1.5 rounded-lg text-yoruk-charcoal hover:text-yoruk-red active:scale-95 transition-all"
        >
          <Phone className="w-5 h-5 text-yoruk-red mb-0.5" />
          <span className="text-[10px] font-bold">
            {language === 'tr' ? 'Ara' : 'Call'}
          </span>
        </a>

        {/* Menu */}
        <a
          href="#menu"
          className="flex flex-col items-center justify-center p-1.5 rounded-lg text-yoruk-charcoal hover:text-yoruk-red active:scale-95 transition-all"
        >
          <Utensils className="w-5 h-5 text-yoruk-charcoal-light mb-0.5" />
          <span className="text-[10px] font-bold">
            {language === 'tr' ? 'Menü' : 'Menu'}
          </span>
        </a>

        {/* Feast Builder (Center Highlight) */}
        <button
          onClick={onOpenFeast}
          className="relative flex flex-col items-center justify-center p-1.5 rounded-xl bg-yoruk-amber/20 text-yoruk-amber-dark active:scale-95 transition-all border border-yoruk-amber/30 -mt-3 shadow-md bg-white"
        >
          <ShoppingBag className="w-5 h-5 text-yoruk-amber-dark mb-0.5" />
          <span className="text-[10px] font-extrabold">
            {language === 'tr' ? 'Sofra' : 'Feast'}
          </span>
          {feastItemCount > 0 && (
            <span className="absolute -top-1.5 -right-1 bg-yoruk-red text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
              {feastItemCount}
            </span>
          )}
        </button>

        {/* Reserve */}
        <button
          onClick={onOpenReservation}
          className="flex flex-col items-center justify-center p-1.5 rounded-lg text-yoruk-charcoal hover:text-yoruk-red active:scale-95 transition-all"
        >
          <Calendar className="w-5 h-5 text-yoruk-red mb-0.5" />
          <span className="text-[10px] font-bold">
            {language === 'tr' ? 'Masa' : 'Book'}
          </span>
        </button>

        {/* Directions */}
        <a
          href={restaurantInfo.mapUrls.google}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center p-1.5 rounded-lg text-yoruk-charcoal hover:text-yoruk-red active:scale-95 transition-all"
        >
          <Navigation className="w-5 h-5 text-yoruk-charcoal-light mb-0.5" />
          <span className="text-[10px] font-bold">
            {language === 'tr' ? 'Tarif' : 'Route'}
          </span>
        </a>
      </div>
    </div>
  );
};
