import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { restaurantInfo } from '../data/restaurantData';
import { Phone, MapPin, Clock, ArrowUp, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-yoruk-charcoal text-white pt-16 pb-24 sm:pb-16 border-t border-yoruk-red/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src="/logo.png"
                alt="Niğde Yörük Sofrası Logo"
                className="w-12 h-12 rounded-full object-cover border-2 border-yoruk-amber shadow-md"
              />
              <span className="font-serif font-bold text-xl text-white">
                Niğde Yörük Sofrası
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed font-light">
              {t.footer.desc}
            </p>
            <div className="text-xs text-yoruk-amber-light font-semibold">
              ★ {restaurantInfo.rating} / 5.0 Google Puanı (315+ Yorum)
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-bold text-white mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-400">
              <li>
                <a href="#menu" className="hover:text-yoruk-amber-light transition-colors">
                  {t.nav.menu}
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-yoruk-amber-light transition-colors">
                  {t.nav.story}
                </a>
              </li>
              <li>
                <a href="#highlights" className="hover:text-yoruk-amber-light transition-colors">
                  {t.nav.highlights}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-yoruk-amber-light transition-colors">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-yoruk-amber-light transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-yoruk-amber-light transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="font-serif text-base font-bold text-white mb-4">
              {t.footer.workingHours}
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-stone-400">
              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-yoruk-amber-light flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold">Haftanın 7 Günü</div>
                  <div>08:30 – 19:00</div>
                </div>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-xs text-stone-300 space-y-1">
                <div>{language === 'tr' ? '🍽️ Yalnızca Masada Servis Yapılmaktadır.' : '🍽️ On-Premise Dine-In Service Only.'}</div>
                <div className="text-amber-300 font-semibold">{language === 'tr' ? '❌ Paket servis ve eve teslimat YOKTUR.' : '❌ No food delivery or takeout.'}</div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-base font-bold text-white mb-4">
              {t.footer.contactInfo}
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-stone-400">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-yoruk-amber-light flex-shrink-0 mt-0.5" />
                <span>{restaurantInfo.address}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-yoruk-amber-light flex-shrink-0" />
                <a href={`tel:${restaurantInfo.phoneClean}`} className="text-white font-bold hover:text-yoruk-amber-light transition-colors">
                  {restaurantInfo.phone}
                </a>
              </div>
              <div className="pt-2">
                <button
                  onClick={scrollToTop}
                  className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>{language === 'tr' ? 'Yukarı Çık' : 'Back to Top'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <div>
            © {new Date().getFullYear()} Niğde Yörük Sofrası. {t.footer.rights}
          </div>
          <div className="flex items-center space-x-1">
            <span>{t.footer.madeWith}</span>
            <Heart className="w-3.5 h-3.5 text-yoruk-red fill-current" />
          </div>
        </div>
      </div>
    </footer>
  );
};
