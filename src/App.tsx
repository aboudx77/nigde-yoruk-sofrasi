import React, { useState, useEffect } from 'react';
import { MenuItem, FeastItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { MenuItemModal } from './components/MenuItemModal';
import { FeastBuilderModal } from './components/FeastBuilderModal';
import { ReservationModal } from './components/ReservationModal';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { StickyMobileBar } from './components/StickyMobileBar';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  // Feast / Table items state
  const [feastItems, setFeastItems] = useState<FeastItem[]>(() => {
    try {
      const saved = localStorage.getItem('yoruk_feast_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save feast items to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('yoruk_feast_items', JSON.stringify(feastItems));
    } catch {
      // ignore
    }
  }, [feastItems]);

  // Modal states
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);
  const [isFeastModalOpen, setIsFeastModalOpen] = useState(false);
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);

  // Set of added item IDs for fast checking
  const feastItemIds = new Set(feastItems.map(f => f.item.id));
  const totalFeastItemCount = feastItems.reduce((sum, item) => sum + item.quantity, 0);

  // Feast actions
  const handleAddToFeast = (item: MenuItem) => {
    setFeastItems(prev => {
      const existingIndex = prev.findIndex(f => f.item.id === item.id);
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += 1;
        return copy;
      } else {
        return [...prev, { item, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
    } else {
      setFeastItems(prev => prev.map(f => f.item.id === itemId ? { ...f, quantity: newQty } : f));
    }
  };

  const handleRemoveItem = (itemId: string) => {
    setFeastItems(prev => prev.filter(f => f.item.id !== itemId));
  };

  const handleClearFeast = () => {
    setFeastItems([]);
  };

  return (
    <div className="min-h-screen bg-yoruk-cream text-yoruk-charcoal font-sans antialiased selection:bg-yoruk-amber/20 selection:text-yoruk-red flex flex-col justify-between">
      <div>
        {/* Navigation Bar */}
        <Navbar
          onOpenReservation={() => setIsReservationModalOpen(true)}
          onOpenFeast={() => setIsFeastModalOpen(true)}
          feastItemCount={totalFeastItemCount}
        />

        {/* Hero Banner */}
        <Hero
          onOpenFeast={() => setIsFeastModalOpen(true)}
          onOpenReservation={() => setIsReservationModalOpen(true)}
        />

        {/* Cultural Highlights Pillars */}
        <Highlights />

        {/* Heritage Story */}
        <StorySection />

        {/* Interactive Digital Menu */}
        <MenuSection
          onSelectItem={(item) => setSelectedMenuItem(item)}
          onAddToFeast={handleAddToFeast}
          feastItemIds={feastItemIds}
        />

        {/* Visual Ambience Gallery */}
        <GallerySection />

        {/* Verified Customer Reviews */}
        <ReviewsSection />

        {/* Location, Directions & Contact */}
        <LocationSection />
      </div>

      {/* Footer */}
      <Footer />

      {/* Sticky Mobile Bottom Navigation */}
      <StickyMobileBar
        onOpenFeast={() => setIsFeastModalOpen(true)}
        onOpenReservation={() => setIsReservationModalOpen(true)}
        feastItemCount={totalFeastItemCount}
      />

      {/* Dish Detail Modal */}
      <MenuItemModal
        item={selectedMenuItem}
        onClose={() => setSelectedMenuItem(null)}
        onAddToFeast={handleAddToFeast}
        isAdded={selectedMenuItem ? feastItemIds.has(selectedMenuItem.id) : false}
      />

      {/* "Sofranı Kur" Feast & Bill Estimator Modal */}
      <FeastBuilderModal
        isOpen={isFeastModalOpen}
        onClose={() => setIsFeastModalOpen(false)}
        feastItems={feastItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearFeast={handleClearFeast}
      />

      {/* Reservation / Inquiry Modal */}
      <ReservationModal
        isOpen={isReservationModalOpen}
        onClose={() => setIsReservationModalOpen(false)}
      />
    </div>
  );
};
