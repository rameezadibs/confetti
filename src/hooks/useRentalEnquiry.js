import { useState, useEffect } from 'react';

const ENQUIRY_STORAGE_KEY = 'confetti_rental_enquiry_items_v1';

export function useRentalEnquiry() {
  const [items, setItems] = useState(() => {
    try {
      const saved = sessionStorage.getItem(ENQUIRY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore session storage errors
    }
  }, [items]);

  const addItem = (product, quantity = 1, configuration = null) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + (quantity || 1),
          configuration: configuration || next[existingIndex].configuration
        };
        return next;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          category: product.category,
          productType: product.productType,
          image: product.image,
          quantity: quantity || 1,
          configuration: configuration || (product.configurations ? product.configurations[0] : null)
        }
      ];
    });
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  const clearEnquiry = () => {
    setItems([]);
  };

  const totalItemCount = items.reduce((acc, curr) => acc + curr.quantity, 0);

  return {
    items,
    totalItemCount,
    isDrawerOpen,
    setIsDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    removeItem,
    updateQuantity,
    clearEnquiry
  };
}

