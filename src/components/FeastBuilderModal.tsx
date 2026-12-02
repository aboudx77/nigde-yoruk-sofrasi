import React, { useState } from 'react';
import { FeastItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { restaurantInfo } from '../data/restaurantData';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  Users, 
  ShoppingBag, 
  MessageCircle, 
  Info,
  ShieldAlert
} from 'lucide-react';

interface FeastBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  feastItems: FeastItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearFeast: () => void;
}

export const FeastBuilderModal: React.FC<FeastBuilderModalProps> = ({
  isOpen,
  onClose,
  feastItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearFeast
}) => {
  const { language, t } = useLanguage();
  const [guests, setGuests] = useState<number>(2);

  if (!isOpen) return null;

  // Calculate totals
  const totalAmount = feastItems.reduce((acc, current) => {
    return acc + current.item.price * current.quantity;
  }, 0);

  const perPersonCost = guests > 0 ? Math.round(totalAmount / guests) : 0;

  // Suggestion based on items
  const hasSpreadBreakfast = feastItems.some(f => f.item.id === 'b1');
  const hasSacKavurma = feastItems.some(f => f.item.id === 'm1');

  // Format WhatsApp message
  const generateWhatsAppUrl = () => {
    const lines = [
      language === 'tr' 
        ? `Merhaba Niğde Yörük Sofrası, sitemizden ${guests} kişilik bir sofra planladım:`
        : `Hello Niğde Yörük Sofrası, I planned a feast for ${guests} guests through your website:`,
      ""
    ];

    feastItems.forEach(f => {
      const name = language === 'tr' ? f.item.name_tr : f.item.name_en;
      lines.push(`• ${f.quantity}x ${name} - ₺${f.item.price * f.quantity}`);
    });

    lines.push("");
    lines.push(language === 'tr' ? `Tahmini Toplam: ₺${totalAmount}` : `Estimated Total: ₺${totalAmount}`);
    lines.push(language === 'tr' ? `Kişi Sayısı: ${guests}` : `Guests: ${guests}`);
    lines.push(language === 'tr' ? `Masa durumu ve rezervasyon hakkında bilgi rica ediyorum.` : `I'd like to check table availability.`);

    const encoded = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${restaurantInfo.whatsapp}?text=${encoded}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-yoruk-cream-border animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-yoruk-red text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-yoruk-amber-light">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold">
                {t.feast.title}
              </h3>
              <p className="text-xs text-yoruk-amber-glow/90 font-medium">
                {language === 'tr' ? 'Masanızı donatın, tahmini hesabı çıkarın' : 'Design your table feast and plan your budget'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Feast List */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
          {feastItems.length === 0 ? (
            <div className="text-center py-12 px-4">
              <ShoppingBag className="w-16 h-16 text-yoruk-charcoal-light mx-auto mb-4 opacity-40" />
              <h4 className="font-serif text-xl font-bold text-yoruk-charcoal mb-2">
                {language === 'tr' ? 'Sofranız Boş' : 'Your Feast is Empty'}
              </h4>
              <p className="text-sm text-yoruk-charcoal-muted max-w-md mx-auto mb-6">
                {t.feast.emptyText}
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-yoruk-red text-white text-xs font-bold shadow-warm-sm hover:bg-yoruk-red-light transition-all"
              >
                {language === 'tr' ? 'Menüye Dön ve Seç' : 'Explore Menu to Add'}
              </button>
            </div>
          ) : (
            <>
              {/* Important: No Delivery Alert */}
              <div className="bg-red-50 border border-red-200 rounded-2xl p-3.5 flex items-start space-x-2.5 text-xs text-red-900 font-medium">
                <ShieldAlert className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-red-950">
                    {language === 'tr' ? '⛔ Paket Servis & Eve Teslimat Yoktur' : '⛔ No Food Delivery or Takeout'}
                  </span>
                  <span>{t.feast.noDeliveryAlert}</span>
                </div>
              </div>

              {/* Guest Count Selector */}
              <div className="bg-yoruk-cream p-4 rounded-2xl border border-yoruk-cream-border flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-yoruk-red" />
                  <span className="text-sm font-bold text-yoruk-charcoal">
                    {t.feast.personCount}
                  </span>
                </div>

                <div className="flex items-center space-x-1.5">
                  {[1, 2, 4, 6, 8, 10].map((num) => (
                    <button
                      key={num}
                      onClick={() => setGuests(num)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                        guests === num
                          ? 'bg-yoruk-red text-white shadow-sm'
                          : 'bg-white text-yoruk-charcoal hover:bg-yoruk-cream-muted border border-yoruk-cream-border'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-2.5">
                {feastItems.map(({ item, quantity }) => {
                  const itemName = language === 'tr' ? item.name_tr : item.name_en;

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-yoruk-cream-border shadow-warm-sm gap-3"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <img
                          src={item.image || "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=200&q=80"}
                          alt={itemName}
                          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <h5 className="text-sm font-bold text-yoruk-charcoal truncate">
                            {itemName}
                          </h5>
                          <span className="text-xs text-yoruk-charcoal-muted">
                            ₺{item.price} / adet
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 flex-shrink-0">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-yoruk-cream-border rounded-lg bg-yoruk-cream">
                          <button
                            onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                            className="p-1.5 text-yoruk-charcoal hover:text-yoruk-red transition-colors"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-bold text-yoruk-charcoal">
                            {quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                            className="p-1.5 text-yoruk-charcoal hover:text-yoruk-red transition-colors"
                            aria-label="Increase"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Line total */}
                        <div className="w-16 text-right font-extrabold text-sm text-yoruk-red">
                          ₺{item.price * quantity}
                        </div>

                        {/* Delete button */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1.5 text-stone-400 hover:text-red-600 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Advice box */}
              {(hasSpreadBreakfast || hasSacKavurma) && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start space-x-2.5 text-xs text-amber-900">
                  <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    {hasSpreadBreakfast && (
                      <p className="font-semibold mb-1">
                        {language === 'tr' 
                          ? "• Serpme Kahvaltı 2 kişiliktir ve sınırsız çay ikramı içerir." 
                          : "• Spread breakfast serves 2 guests with unlimited tea."}
                      </p>
                    )}
                    {hasSacKavurma && (
                      <p className="font-semibold">
                        {language === 'tr'
                          ? "• Saç Kavurma yanında sıcak lavaş, çoban salata ve ezme ikramımızdır."
                          : "• Saç Kavurma includes complimentary lavaş, shepherd salad, and ezme."}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer: Totals & WhatsApp */}
        {feastItems.length > 0 && (
          <div className="p-5 sm:p-6 bg-yoruk-cream border-t border-yoruk-cream-border space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-yoruk-charcoal-muted">
                  {t.feast.total}
                </div>
                <div className="text-2xl font-extrabold text-yoruk-red">
                  ₺{totalAmount}
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-yoruk-charcoal-muted">
                  {t.feast.perPerson} ({guests} {language === 'tr' ? 'kişi' : 'guests'})
                </div>
                <div className="text-lg font-bold text-yoruk-amber-dark">
                  ~₺{perPersonCost}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5">
              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-warm-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.feast.orderWhatsapp}</span>
              </a>

              <button
                onClick={onClearFeast}
                className="w-full sm:w-auto px-4 py-3 rounded-xl border border-stone-300 text-stone-600 hover:text-red-700 hover:border-red-300 text-xs font-semibold transition-colors"
              >
                {t.feast.clear}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
