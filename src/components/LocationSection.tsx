import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { restaurantInfo } from '../data/restaurantData';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Navigation, 
  Copy, 
  Check, 
  ShieldAlert, 
  Compass
} from 'lucide-react';

export const LocationSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(restaurantInfo.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-yoruk-red/10 text-yoruk-red text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>{t.contact.badge}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-yoruk-charcoal">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-yoruk-charcoal-muted text-sm sm:text-base font-normal">
            {t.contact.subtitle}
          </p>
          <div className="w-16 h-1 bg-yoruk-red mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Information Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Address Card */}
              <div className="bg-yoruk-cream p-5 sm:p-6 rounded-2xl border border-yoruk-cream-border">
                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-yoruk-red/10 flex items-center justify-center text-yoruk-red flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-serif text-lg font-bold text-yoruk-charcoal mb-1">
                      {t.contact.addressTitle}
                    </h4>
                    <p className="text-xs sm:text-sm text-yoruk-charcoal-muted leading-relaxed mb-3">
                      {restaurantInfo.address}
                    </p>
                    <button
                      onClick={handleCopyAddress}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white border border-yoruk-cream-border text-xs font-semibold text-yoruk-charcoal hover:text-yoruk-red transition-all shadow-sm"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">{t.contact.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.contact.copyAddress}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Phone & Working Hours */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-yoruk-cream p-5 rounded-2xl border border-yoruk-cream-border">
                  <div className="w-9 h-9 rounded-xl bg-yoruk-amber/20 flex items-center justify-center text-yoruk-amber-dark mb-3">
                    <Phone className="w-4 h-4" />
                  </div>
                  <h5 className="font-bold text-xs uppercase tracking-wider text-yoruk-charcoal-light mb-1">
                    {t.contact.phoneTitle}
                  </h5>
                  <a
                    href={`tel:${restaurantInfo.phoneClean}`}
                    className="text-sm font-extrabold text-yoruk-red hover:underline block"
                  >
                    {restaurantInfo.phone}
                  </a>
                </div>

                <div className="bg-yoruk-cream p-5 rounded-2xl border border-yoruk-cream-border">
                  <div className="w-9 h-9 rounded-xl bg-yoruk-amber/20 flex items-center justify-center text-yoruk-amber-dark mb-3">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h5 className="font-bold text-xs uppercase tracking-wider text-yoruk-charcoal-light mb-1">
                    {t.contact.hoursTitle}
                  </h5>
                  <div className="text-sm font-extrabold text-yoruk-charcoal">
                    {t.contact.hoursText}
                  </div>
                </div>
              </div>

              {/* Service Policy Banner */}
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 shadow-sm">
                <div className="flex items-center space-x-2 text-xs font-bold text-yoruk-charcoal mb-2">
                  <ShieldAlert className="w-4 h-4 text-yoruk-red" />
                  <span>{t.contact.policyTitle}</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center space-x-2 text-emerald-800 font-semibold bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200">
                    <span>✅</span>
                    <span>{language === 'tr' ? 'Mekanda Masada Servis (Dine-in): MEVCUT' : 'Dine-In Table Service: AVAILABLE'}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-red-800 font-bold bg-red-50 px-2.5 py-1.5 rounded-lg border border-red-200">
                    <span>❌</span>
                    <span>{language === 'tr' ? 'Paket Servis & Eve Teslimat (Delivery): KESİNLİKLE YOKTUR' : 'Food Delivery & Takeout: NOT OFFERED'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation App Links Suite */}
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-yoruk-charcoal-light mb-3">
                {language === 'tr' ? 'Navigasyon Uygulamalarında Aç:' : 'Open in Navigation App:'}
              </h5>
              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={restaurantInfo.mapUrls.google}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-yoruk-cream hover:bg-yoruk-red hover:text-white text-yoruk-charcoal border border-yoruk-cream-border text-xs font-bold transition-all text-center group"
                >
                  <Navigation className="w-4 h-4 mb-1 text-yoruk-red group-hover:text-white" />
                  <span>Google</span>
                </a>

                <a
                  href={restaurantInfo.mapUrls.apple}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-yoruk-cream hover:bg-yoruk-red hover:text-white text-yoruk-charcoal border border-yoruk-cream-border text-xs font-bold transition-all text-center group"
                >
                  <Navigation className="w-4 h-4 mb-1 text-yoruk-red group-hover:text-white" />
                  <span>Apple</span>
                </a>

                <a
                  href={restaurantInfo.mapUrls.yandex}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-yoruk-cream hover:bg-yoruk-red hover:text-white text-yoruk-charcoal border border-yoruk-cream-border text-xs font-bold transition-all text-center group"
                >
                  <Navigation className="w-4 h-4 mb-1 text-yoruk-red group-hover:text-white" />
                  <span>Yandex</span>
                </a>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7 h-[420px] lg:h-auto min-h-[400px] rounded-3xl overflow-hidden border border-yoruk-cream-border shadow-warm-md relative bg-stone-100">
            {/* Interactive Map Iframe */}
            <iframe
              title="Niğde Yörük Sofrası Konum"
              src={restaurantInfo.mapUrls.embed}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
            ></iframe>

            {/* Quick Map Tag */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md border border-yoruk-cream-border flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-yoruk-red" />
              <span className="text-xs font-bold text-yoruk-charcoal">
                Niğde Yörük Sofrası
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
