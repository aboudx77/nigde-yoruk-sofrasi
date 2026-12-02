import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { restaurantInfo } from '../data/restaurantData';
import { X, Calendar, Clock, Users, Phone, MessageCircle, AlertCircle, Sparkles } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const { language, t } = useLanguage();
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00');
  const [guests, setGuests] = useState('3-4 Kişi');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();

    const textLines = [
      language === 'tr' ? "Merhabalar, Niğde Yörük Sofrası için masa rezervasyonu talebim var:" : "Hello, I would like to request a table reservation at Niğde Yörük Sofrası:",
      "",
      `• ${language === 'tr' ? 'İsim' : 'Name'}: ${name || (language === 'tr' ? 'Belirtilmedi' : 'Not specified')}`,
      `• ${language === 'tr' ? 'Telefon' : 'Phone'}: ${phone || (language === 'tr' ? 'Belirtilmedi' : 'Not specified')}`,
      `• ${language === 'tr' ? 'Tarih' : 'Date'}: ${date || (language === 'tr' ? 'Bugün' : 'Today')}`,
      `• ${language === 'tr' ? 'Saat' : 'Time'}: ${time}`,
      `• ${language === 'tr' ? 'Kişi Sayısı' : 'Guests'}: ${guests}`,
    ];

    if (notes) {
      textLines.push(`• ${language === 'tr' ? 'Notlar' : 'Notes'}: ${notes}`);
    }

    const encoded = encodeURIComponent(textLines.join('\n'));
    window.open(`https://wa.me/${restaurantInfo.whatsapp}?text=${encoded}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-yoruk-cream-border animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-yoruk-red text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-yoruk-amber-light">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold">
                {t.reservation.title}
              </h3>
              <p className="text-xs text-yoruk-amber-glow/90 font-medium">
                {t.reservation.subtitle}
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

        {/* Form Body */}
        <form onSubmit={handleWhatsAppSend} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Policy Notice */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 flex items-start space-x-2.5 text-xs text-red-950 font-medium">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <span>{t.reservation.policyNotice}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-yoruk-charcoal mb-1">
                {t.reservation.name} *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ahmet Yılmaz"
                className="w-full px-3.5 py-2.5 bg-yoruk-cream rounded-xl border border-yoruk-cream-border text-sm text-yoruk-charcoal focus:outline-none focus:ring-2 focus:ring-yoruk-red/20 focus:border-yoruk-red"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-yoruk-charcoal mb-1">
                {t.reservation.phone} *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0538 782 23 22"
                className="w-full px-3.5 py-2.5 bg-yoruk-cream rounded-xl border border-yoruk-cream-border text-sm text-yoruk-charcoal focus:outline-none focus:ring-2 focus:ring-yoruk-red/20 focus:border-yoruk-red"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-yoruk-charcoal mb-1 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-yoruk-red" />
                <span>{t.reservation.date}</span>
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-yoruk-cream rounded-xl border border-yoruk-cream-border text-xs text-yoruk-charcoal focus:outline-none focus:border-yoruk-red"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-yoruk-charcoal mb-1 flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-yoruk-red" />
                <span>{t.reservation.time}</span>
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 bg-yoruk-cream rounded-xl border border-yoruk-cream-border text-xs text-yoruk-charcoal focus:outline-none focus:border-yoruk-red"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-yoruk-charcoal mb-1 flex items-center space-x-1">
                <Users className="w-3.5 h-3.5 text-yoruk-red" />
                <span>{t.reservation.guests}</span>
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-2.5 py-2 bg-yoruk-cream rounded-xl border border-yoruk-cream-border text-xs text-yoruk-charcoal focus:outline-none focus:border-yoruk-red"
              >
                {t.reservation.guestOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-yoruk-charcoal mb-1">
              {t.reservation.notes}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={language === 'tr' ? "Bahçe masası, çocuk sandalyesi veya özel istekleriniz..." : "Garden table, baby chair or any special preferences..."}
              className="w-full px-3.5 py-2 bg-yoruk-cream rounded-xl border border-yoruk-cream-border text-xs text-yoruk-charcoal focus:outline-none focus:border-yoruk-red"
            ></textarea>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-warm-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.reservation.sendWhatsapp}</span>
            </button>

            <a
              href={`tel:${restaurantInfo.phoneClean}`}
              className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-yoruk-charcoal hover:bg-black text-white text-xs sm:text-sm font-bold transition-all"
            >
              <Phone className="w-4 h-4 text-yoruk-amber-light" />
              <span>{t.reservation.directCall}</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
