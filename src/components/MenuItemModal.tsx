import React from 'react';
import { MenuItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { X, Sparkles, AlertCircle, Utensils, Check, Plus } from 'lucide-react';

interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToFeast: (item: MenuItem) => void;
  isAdded: boolean;
}

export const MenuItemModal: React.FC<MenuItemModalProps> = ({
  item,
  onClose,
  onAddToFeast,
  isAdded
}) => {
  const { language, t } = useLanguage();

  if (!item) return null;

  const itemName = language === 'tr' ? item.name_tr : item.name_en;
  const itemDesc = language === 'tr' ? item.description_tr : item.description_en;
  const itemSides = language === 'tr' ? item.side_dishes_tr : item.side_dishes_en;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-yoruk-cream-border relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors backdrop-blur-md"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image Header */}
        <div className="relative h-60 w-full overflow-hidden bg-yoruk-charcoal">
          <img
            src={item.image || "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"}
            alt={itemName}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {item.is_popular && (
              <span className="px-2.5 py-1 rounded-full bg-yoruk-red text-white text-xs font-bold shadow-sm flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-yoruk-amber-light" />
                <span>{language === 'tr' ? 'En Çok Satan' : 'Best Seller'}</span>
              </span>
            )}
            {item.is_chef_pick && (
              <span className="px-2.5 py-1 rounded-full bg-yoruk-amber text-yoruk-charcoal text-xs font-extrabold shadow-sm">
                ★ {language === 'tr' ? 'Şefin Seçimi' : "Chef's Pick"}
              </span>
            )}
            {item.is_vegetarian && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-700 text-white text-xs font-semibold shadow-sm">
                🌿 {language === 'tr' ? 'Vejetaryen' : 'Vegetarian'}
              </span>
            )}
          </div>

          {/* Price Float on Image */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <h3 className="font-serif text-2xl font-bold text-white leading-tight drop-shadow-md">
              {itemName}
            </h3>
            <span className="text-2xl font-extrabold text-yoruk-amber-light bg-black/40 px-3 py-1 rounded-xl backdrop-blur-md">
              ₺{item.price}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          {/* Servings */}
          {item.serves && (
            <div className="flex items-center space-x-2 text-xs font-bold text-yoruk-amber-dark bg-yoruk-amber/10 px-3 py-1.5 rounded-lg w-fit">
              <Utensils className="w-3.5 h-3.5" />
              <span>{t.menu.serves} {item.serves}</span>
            </div>
          )}

          {/* Description */}
          {itemDesc && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-yoruk-charcoal-light mb-1">
                {language === 'tr' ? 'Açıklama & Malzemeler' : 'Description & Ingredients'}
              </h4>
              <p className="text-sm text-yoruk-charcoal leading-relaxed font-normal">
                {itemDesc}
              </p>
            </div>
          )}

          {/* Side Dishes / Ikramlar */}
          {itemSides && (
            <div className="p-3.5 rounded-xl bg-yoruk-cream border border-yoruk-cream-border">
              <h4 className="text-xs font-bold uppercase tracking-wider text-yoruk-red flex items-center space-x-1.5 mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.menu.sideDishTitle}</span>
              </h4>
              <p className="text-xs sm:text-sm text-yoruk-charcoal font-medium">
                {itemSides}
              </p>
            </div>
          )}

          {/* Allergen Information */}
          {item.allergens && item.allergens.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-yoruk-charcoal-light flex items-center space-x-1 mb-2">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>{t.menu.allergensTitle}</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {item.allergens.map((allergen, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200"
                  >
                    {allergen}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Notice */}
          <p className="text-[11px] text-yoruk-charcoal-light italic pt-2">
            {t.menu.priceNotice}
          </p>
        </div>

        {/* Modal Footer / Action */}
        <div className="p-4 sm:p-6 bg-yoruk-cream border-t border-yoruk-cream-border flex items-center justify-between gap-3">
          <div>
            <div className="text-xs text-yoruk-charcoal-light">{language === 'tr' ? 'Fiyat' : 'Price'}</div>
            <div className="text-xl font-extrabold text-yoruk-red">₺{item.price}</div>
          </div>

          <button
            onClick={() => {
              onAddToFeast(item);
            }}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-warm-sm ${
              isAdded 
                ? 'bg-emerald-700 hover:bg-emerald-800 text-white' 
                : 'bg-yoruk-red hover:bg-yoruk-red-light text-white hover:scale-105'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>{t.menu.addedToFeast}</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>{t.menu.addToFeast}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
