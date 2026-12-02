import React, { useState } from 'react';
import { GalleryPhoto } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { galleryData } from '../data/restaurantData';
import { Camera, X, Maximize2 } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | 'food' | 'prep' | 'ambience'>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const filteredPhotos = galleryData.filter(photo => {
    if (activeCategory === 'all') return true;
    return photo.category === activeCategory;
  });

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-yoruk-amber/15 text-yoruk-amber-dark text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>{t.gallery.badge}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-yoruk-charcoal">
            {t.gallery.title}
          </h2>
          <div className="w-16 h-1 bg-yoruk-red mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 rounded-xl bg-yoruk-cream border border-yoruk-cream-border">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'all'
                  ? 'bg-yoruk-red text-white shadow-sm'
                  : 'text-yoruk-charcoal hover:text-yoruk-red'
              }`}
            >
              {t.gallery.all}
            </button>
            <button
              onClick={() => setActiveCategory('food')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'food'
                  ? 'bg-yoruk-red text-white shadow-sm'
                  : 'text-yoruk-charcoal hover:text-yoruk-red'
              }`}
            >
              {t.gallery.food}
            </button>
            <button
              onClick={() => setActiveCategory('prep')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'prep'
                  ? 'bg-yoruk-red text-white shadow-sm'
                  : 'text-yoruk-charcoal hover:text-yoruk-red'
              }`}
            >
              {t.gallery.prep}
            </button>
            <button
              onClick={() => setActiveCategory('ambience')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeCategory === 'ambience'
                  ? 'bg-yoruk-red text-white shadow-sm'
                  : 'text-yoruk-charcoal hover:text-yoruk-red'
              }`}
            >
              {t.gallery.ambience}
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => {
            const title = language === 'tr' ? photo.title_tr : photo.title_en;

            return (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-warm-sm hover:shadow-warm-lg transition-all duration-300 cursor-pointer border border-yoruk-cream-border"
              >
                <img
                  src={photo.url}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-yoruk-amber-light tracking-wider block mb-1">
                      {photo.category === 'prep' ? 'Sac & Pişirme' : photo.category === 'food' ? 'Özel Lezzet' : 'Mekan'}
                    </span>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-white leading-snug">
                      {title}
                    </h4>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:scale-110 transition-transform flex-shrink-0">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedPhoto(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={selectedPhoto.url}
              alt={language === 'tr' ? selectedPhoto.title_tr : selectedPhoto.title_en}
              className="w-full max-h-[80vh] object-contain"
            />

            <div className="p-4 bg-black/90 text-white text-center">
              <h4 className="font-serif text-lg font-bold">
                {language === 'tr' ? selectedPhoto.title_tr : selectedPhoto.title_en}
              </h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
