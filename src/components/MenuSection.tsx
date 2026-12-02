import React, { useState, useMemo } from 'react';
import { MenuItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { menuData } from '../data/menuData';
import { 
  Search, 
  Sparkles, 
  Plus, 
  Check, 
  Info, 
  Flame, 
  UtensilsCrossed, 
  Coffee,
  X,
  Star
} from 'lucide-react';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onAddToFeast: (item: MenuItem) => void;
  feastItemIds: Set<string>;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onSelectItem,
  onAddToFeast,
  feastItemIds
}) => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("breakfast");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<'all' | 'popular' | 'chef' | 'vegetarian'>('all');

  const categoryIcons: Record<string, React.ReactNode> = {
    breakfast: <UtensilsCrossed className="w-4 h-4" />,
    flatbreads: <Flame className="w-4 h-4" />,
    mains: <Star className="w-4 h-4" />,
    beverages: <Coffee className="w-4 h-4" />
  };

  // Filtered Items logic
  const filteredCategories = useMemo(() => {
    return menuData.map(category => {
      const items = category.items.filter(item => {
        // Search query filter
        const nameTR = item.name_tr.toLowerCase();
        const nameEN = item.name_en.toLowerCase();
        const descTR = (item.description_tr || "").toLowerCase();
        const descEN = (item.description_en || "").toLowerCase();
        const query = searchQuery.trim().toLowerCase();

        const matchesQuery = !query || 
          nameTR.includes(query) || 
          nameEN.includes(query) || 
          descTR.includes(query) || 
          descEN.includes(query);

        if (!matchesQuery) return false;

        // Dietary filter
        if (activeFilter === 'popular' && !item.is_popular) return false;
        if (activeFilter === 'chef' && !item.is_chef_pick) return false;
        if (activeFilter === 'vegetarian' && !item.is_vegetarian) return false;

        return true;
      });

      return {
        ...category,
        items
      };
    });
  }, [searchQuery, activeFilter]);

  // If user is searching, show all categories with matches. Otherwise show active category.
  const isSearching = searchQuery.trim().length > 0;
  const categoriesToRender = isSearching 
    ? filteredCategories.filter(cat => cat.items.length > 0)
    : filteredCategories.filter(cat => cat.category_id === activeCategory);

  return (
    <section id="menu" className="py-20 md:py-28 bg-yoruk-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-yoruk-red/10 text-yoruk-red text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-yoruk-red" />
            <span>{t.menu.badge}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-yoruk-charcoal">
            {t.menu.title}
          </h2>
          <p className="mt-3 text-yoruk-charcoal-muted text-sm sm:text-base font-normal">
            {language === 'tr' 
              ? "Taş fırın ve odun közünde, en taze yerel malzemelerle hazırlanan lezzetlerimiz." 
              : "Crafted on stone ovens and wood embers with the freshest local ingredients."}
          </p>
          <div className="w-16 h-1 bg-yoruk-red mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Search & Filter Bar Controls */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-yoruk-charcoal-light" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              className="w-full pl-12 pr-10 py-3.5 bg-white rounded-2xl border border-yoruk-cream-border text-yoruk-charcoal placeholder-yoruk-charcoal-light text-sm shadow-warm-sm focus:outline-none focus:ring-2 focus:ring-yoruk-red/20 focus:border-yoruk-red transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-yoruk-charcoal-light hover:text-yoruk-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Filter Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeFilter === 'all'
                  ? 'bg-yoruk-charcoal text-white shadow-sm'
                  : 'bg-white text-yoruk-charcoal-muted hover:bg-yoruk-cream-muted border border-yoruk-cream-border'
              }`}
            >
              {t.menu.filters.all}
            </button>
            <button
              onClick={() => setActiveFilter('popular')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center space-x-1 ${
                activeFilter === 'popular'
                  ? 'bg-yoruk-red text-white shadow-sm'
                  : 'bg-white text-yoruk-charcoal-muted hover:bg-yoruk-cream-muted border border-yoruk-cream-border'
              }`}
            >
              <Sparkles className="w-3 h-3 text-yoruk-amber-light" />
              <span>{t.menu.filters.popular}</span>
            </button>
            <button
              onClick={() => setActiveFilter('chef')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center space-x-1 ${
                activeFilter === 'chef'
                  ? 'bg-yoruk-amber text-yoruk-charcoal shadow-sm'
                  : 'bg-white text-yoruk-charcoal-muted hover:bg-yoruk-cream-muted border border-yoruk-cream-border'
              }`}
            >
              <Star className="w-3 h-3 fill-current" />
              <span>{t.menu.filters.chef}</span>
            </button>
            <button
              onClick={() => setActiveFilter('vegetarian')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center space-x-1 ${
                activeFilter === 'vegetarian'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-white text-yoruk-charcoal-muted hover:bg-yoruk-cream-muted border border-yoruk-cream-border'
              }`}
            >
              <span>🌿 {t.menu.filters.vegetarian}</span>
            </button>
          </div>

          {/* Service Policy Clarification Banner */}
          <div className="flex items-center justify-center space-x-2 text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200/80 py-2 px-4 rounded-xl text-center shadow-sm max-w-xl mx-auto">
            <span>🍽️ {t.menu.serviceNotice}</span>
          </div>
        </div>

        {/* Category Tabs (shown when not searching) */}
        {!isSearching && (
          <div className="flex justify-center mb-10 overflow-x-auto pb-2 scrollbar-none">
            <div className="inline-flex p-1.5 rounded-2xl bg-white border border-yoruk-cream-border shadow-warm-sm space-x-1 sm:space-x-2">
              {menuData.map((cat) => {
                const isActive = activeCategory === cat.category_id;
                const catName = language === 'tr' ? cat.category_name_tr : cat.category_name_en;

                return (
                  <button
                    key={cat.category_id}
                    onClick={() => setActiveCategory(cat.category_id)}
                    className={`flex items-center space-x-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-yoruk-red text-white shadow-warm-sm'
                        : 'text-yoruk-charcoal hover:bg-yoruk-cream hover:text-yoruk-red'
                    }`}
                  >
                    <span>{categoryIcons[cat.category_id]}</span>
                    <span>{catName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {categoriesToRender.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-yoruk-cream-border max-w-lg mx-auto p-8">
            <UtensilsCrossed className="w-12 h-12 text-yoruk-charcoal-light mx-auto mb-3" />
            <p className="text-yoruk-charcoal font-semibold text-base mb-2">
              {t.menu.emptySearch}
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveFilter('all');
              }}
              className="mt-2 text-xs font-bold text-yoruk-red hover:underline"
            >
              {language === 'tr' ? 'Filtreleri Temizle' : 'Clear Filters'}
            </button>
          </div>
        )}

        {/* Menu Cards Grid */}
        <div className="space-y-12">
          {categoriesToRender.map((cat) => {
            const catName = language === 'tr' ? cat.category_name_tr : cat.category_name_en;

            return (
              <div key={cat.category_id} className="space-y-6">
                {isSearching && (
                  <div className="flex items-center space-x-3 pb-2 border-b border-yoruk-cream-border">
                    <span className="text-yoruk-red">{categoryIcons[cat.category_id]}</span>
                    <h3 className="font-serif text-2xl font-bold text-yoruk-charcoal">
                      {catName}
                    </h3>
                    <span className="text-xs text-yoruk-charcoal-light font-semibold">
                      ({cat.items.length})
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cat.items.map((item) => {
                    const itemName = language === 'tr' ? item.name_tr : item.name_en;
                    const itemDesc = language === 'tr' ? item.description_tr : item.description_en;
                    const isAdded = feastItemIds.has(item.id);

                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl overflow-hidden border border-yoruk-cream-border shadow-warm-sm hover:shadow-warm-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
                      >
                        {/* Card Image */}
                        <div 
                          className="relative h-48 w-full overflow-hidden bg-stone-100 cursor-pointer"
                          onClick={() => onSelectItem(item)}
                        >
                          <img
                            src={item.image || "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"}
                            alt={itemName}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                            {item.is_popular && (
                              <span className="px-2 py-0.5 rounded-md bg-yoruk-red text-white text-[10px] font-bold shadow-sm">
                                {language === 'tr' ? 'Popüler' : 'Popular'}
                              </span>
                            )}
                            {item.is_chef_pick && (
                              <span className="px-2 py-0.5 rounded-md bg-yoruk-amber text-yoruk-charcoal text-[10px] font-extrabold shadow-sm">
                                ★ {language === 'tr' ? 'Şefin Seçimi' : "Chef's Pick"}
                              </span>
                            )}
                            {item.is_vegetarian && (
                              <span className="px-2 py-0.5 rounded-md bg-emerald-700 text-white text-[10px] font-semibold shadow-sm">
                                🌿
                              </span>
                            )}
                          </div>

                          {/* Serves Badge */}
                          {item.serves && (
                            <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-semibold backdrop-blur-sm">
                              {item.serves}
                            </span>
                          )}

                          {/* Price Tag Overlay */}
                          <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl shadow-md">
                            <span className="text-base font-extrabold text-yoruk-red">₺{item.price}</span>
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div 
                              className="cursor-pointer"
                              onClick={() => onSelectItem(item)}
                            >
                              <h4 className="font-serif text-lg font-bold text-yoruk-charcoal group-hover:text-yoruk-red transition-colors mb-1.5 leading-snug">
                                {itemName}
                              </h4>
                              {itemDesc && (
                                <p className="text-xs text-yoruk-charcoal-muted line-clamp-2 leading-relaxed mb-3">
                                  {itemDesc}
                                </p>
                              )}
                            </div>

                            {/* Side Dish Preview */}
                            {(item.side_dishes_tr || item.side_dishes_en) && (
                              <div className="text-[11px] bg-yoruk-cream px-2.5 py-1.5 rounded-lg border border-yoruk-cream-border text-yoruk-charcoal-muted mb-3 font-medium line-clamp-1">
                                <span className="font-bold text-yoruk-red mr-1">İkram:</span>
                                {language === 'tr' ? item.side_dishes_tr : item.side_dishes_en}
                              </div>
                            )}
                          </div>

                          {/* Card Actions */}
                          <div className="pt-3 border-t border-yoruk-cream-border/70 flex items-center justify-between gap-2">
                            <button
                              onClick={() => onSelectItem(item)}
                              className="text-xs font-semibold text-yoruk-charcoal-light hover:text-yoruk-charcoal flex items-center space-x-1"
                            >
                              <Info className="w-3.5 h-3.5" />
                              <span>{t.menu.detailsBtn}</span>
                            </button>

                            <button
                              onClick={() => onAddToFeast(item)}
                              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                isAdded
                                  ? 'bg-emerald-700 text-white'
                                  : 'bg-yoruk-red hover:bg-yoruk-red-light text-white shadow-warm-sm'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{t.menu.addedToFeast}</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>{t.menu.addToFeast}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12 text-xs text-yoruk-charcoal-light">
          {t.menu.priceNotice}
        </div>
      </div>
    </section>
  );
};
