import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { restaurantInfo } from '../data/restaurantData';
import { getRestaurantLiveStatus } from '../utils/statusHelper';
import { 
  Phone, 
  MapPin, 
  Menu as MenuIcon, 
  X, 
  ShoppingBag,
  Sparkles
} from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
  onOpenFeast: () => void;
  feastItemCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenReservation, 
  onOpenFeast, 
  feastItemCount 
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [status, setStatus] = useState(getRestaurantLiveStatus());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Update live status every minute
    const interval = setInterval(() => {
      setStatus(getRestaurantLiveStatus());
    }, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { name: t.nav.menu, href: "#menu" },
    { name: t.nav.story, href: "#story" },
    { name: t.nav.highlights, href: "#highlights" },
    { name: t.nav.gallery, href: "#gallery" },
    { name: t.nav.reviews, href: "#reviews" },
    { name: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Announcement & Live Status Bar */}
      <div className="bg-yoruk-red text-white py-1.5 px-4 text-xs font-medium border-b border-yoruk-red-dark">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Live Open/Closed Indicator */}
            <div className="flex items-center space-x-1.5 bg-white/10 backdrop-blur-sm px-2 py-0.5 rounded-full">
              <span className={`inline-block w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
              <span className="text-white font-semibold">
                {language === 'tr' ? status.statusTextTR : status.statusTextEN}
              </span>
              <span className="text-white/80 hidden sm:inline">
                • {language === 'tr' ? status.subTextTR : status.subTextEN}
              </span>
            </div>

            <div className="hidden lg:flex items-center space-x-1 bg-white/10 px-2 py-0.5 rounded-full text-[11px] text-yoruk-amber-glow font-bold">
              <span>{language === 'tr' ? '🍽️ Yalnızca Masada Servis • Paket Servis Yoktur' : '🍽️ Dine-in Only • No Food Delivery'}</span>
            </div>

            <div className="hidden md:flex items-center space-x-1 text-white/90">
              <MapPin className="w-3.5 h-3.5 text-yoruk-amber-light" />
              <span>{restaurantInfo.address.split(',')[0]}, Niğde</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <a 
              href={`tel:${restaurantInfo.phoneClean}`} 
              className="flex items-center space-x-1 text-white hover:text-yoruk-amber-glow transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-yoruk-amber-light" />
              <span className="font-semibold">{restaurantInfo.phone}</span>
            </a>

            {/* Language Switcher */}
            <div className="flex items-center bg-black/20 rounded-md p-0.5 border border-white/15">
              <button
                onClick={() => setLanguage('tr')}
                className={`px-2 py-0.5 text-xs font-bold rounded transition-all ${
                  language === 'tr' 
                    ? 'bg-yoruk-amber text-white shadow-sm' 
                    : 'text-white/80 hover:text-white'
                }`}
                title="Türkçe"
              >
                TR
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 text-xs font-bold rounded transition-all ${
                  language === 'en' 
                    ? 'bg-yoruk-amber text-white shadow-sm' 
                    : 'text-white/80 hover:text-white'
                }`}
                title="English"
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-warm-md py-2.5 border-b border-yoruk-cream-border' 
          : 'bg-white/90 backdrop-blur-sm py-3.5 border-b border-yoruk-cream-border/60'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand */}
          <a href="#" className="flex items-center space-x-3 group">
            <img
              src="/logo.png"
              alt="Niğde Yörük Sofrası Logo"
              className="w-12 h-12 rounded-full object-cover border-2 border-yoruk-amber shadow-md group-hover:scale-105 transition-transform"
            />
            <div>
              <span className="font-serif font-bold text-xl md:text-2xl text-yoruk-red tracking-tight block leading-tight">
                Niğde Yörük Sofrası
              </span>
              <span className="text-[10px] tracking-widest uppercase text-yoruk-amber-dark font-semibold block">
                {language === 'tr' ? 'Geleneksel Sac Lezzetleri' : 'Traditional Skillet Flavors'}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-yoruk-charcoal hover:text-yoruk-red transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yoruk-red hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Feast Builder Button */}
            <button
              onClick={onOpenFeast}
              className="relative flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-yoruk-amber/10 hover:bg-yoruk-amber/20 text-yoruk-amber-dark border border-yoruk-amber/30 text-xs font-bold transition-all hover:scale-105"
            >
              <ShoppingBag className="w-4 h-4 text-yoruk-amber-dark" />
              <span>{t.nav.feast}</span>
              {feastItemCount > 0 && (
                <span className="bg-yoruk-red text-white text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center ml-1 animate-bounce">
                  {feastItemCount}
                </span>
              )}
            </button>

            {/* Reserve Table CTA */}
            <button
              onClick={onOpenReservation}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-yoruk-red hover:bg-yoruk-red-light text-white text-xs font-bold shadow-warm-sm hover:shadow-warm-md transition-all hover:-translate-y-0.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-yoruk-amber-light" />
              <span>{t.nav.reserve}</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              onClick={onOpenFeast}
              className="relative p-2 rounded-lg bg-yoruk-amber/10 text-yoruk-amber-dark border border-yoruk-amber/20"
              aria-label="Feast"
            >
              <ShoppingBag className="w-5 h-5" />
              {feastItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yoruk-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {feastItemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-yoruk-charcoal hover:bg-yoruk-cream-muted transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-white border-b border-yoruk-cream-border px-4 pt-3 pb-5 space-y-3 shadow-warm-lg animate-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-yoruk-cream-border">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-md text-sm font-semibold text-yoruk-charcoal hover:bg-yoruk-cream hover:text-yoruk-red transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex flex-col space-y-2 pt-1">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-lg bg-yoruk-red text-white text-sm font-bold shadow-warm-sm"
              >
                <Sparkles className="w-4 h-4 text-yoruk-amber-light" />
                <span>{t.nav.reserve}</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFeast();
                }}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-lg bg-yoruk-amber/15 text-yoruk-amber-dark border border-yoruk-amber/30 text-sm font-bold"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.nav.feast} {feastItemCount > 0 ? `(${feastItemCount})` : ''}</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
