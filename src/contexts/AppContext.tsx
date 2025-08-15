import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppSettings, MenuItem, Category, Restaurant } from '../types';

interface AppContextType {
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => void;
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (id: string, item: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  addCategory: (category: Category) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  updateRestaurant: (restaurant: Partial<Restaurant>) => void;
  toggleTheme: () => void;
}

const defaultSettings: AppSettings = {
  restaurant: {
    name: 'Kafe Örnek',
    description: 'En taze kahve ve lezzetli atıştırmalıklar',
    phone: '+90 555 123 45 67',
    address: 'Örnek Mahallesi, Kahve Sokağı No:1',
    wifiPassword: 'wifi123',
    socialMedia: {
      instagram: 'kafeornek',
      facebook: 'kafeornek',
      website: 'www.kafeornek.com'
    }
  },
  categories: [
    { id: '1', name: 'Kahveler', icon: 'Coffee', order: 1 },
    { id: '2', name: 'Çaylar', icon: 'Cup', order: 2 },
    { id: '3', name: 'Soğuk İçecekler', icon: 'IceCream', order: 3 },
    { id: '4', name: 'Tatlılar', icon: 'Cake', order: 4 },
    { id: '5', name: 'Tuzlular', icon: 'Sandwich', order: 5 }
  ],
  menuItems: [
    {
      id: '1',
      name: 'Espresso',
      description: 'Geleneksel İtalyan espressosu',
      price: 25,
      category: '1',
      available: true,
      ingredients: ['Espresso kahve çekirdeği']
    },
    {
      id: '2',
      name: 'Cappuccino',
      description: 'Köpüklü süt ile hazırlanmış kahve',
      price: 35,
      category: '1',
      available: true,
      ingredients: ['Espresso', 'Buğulanmış süt', 'Süt köpüğü']
    },
    {
      id: '3',
      name: 'Türk Çayı',
      description: 'Geleneksel demlenmiş çay',
      price: 15,
      category: '2',
      available: true
    },
    {
      id: '4',
      name: 'Cheesecake',
      description: 'Ev yapımı cheesecake',
      price: 45,
      category: '4',
      available: true,
      allergens: ['Süt ürünleri', 'Yumurta']
    }
  ],
  theme: 'light'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('qr-menu-settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('qr-menu-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const addMenuItem = (item: MenuItem) => {
    setSettings(prev => ({
      ...prev,
      menuItems: [...prev.menuItems, item]
    }));
  };

  const updateMenuItem = (id: string, item: Partial<MenuItem>) => {
    setSettings(prev => ({
      ...prev,
      menuItems: prev.menuItems.map(menuItem =>
        menuItem.id === id ? { ...menuItem, ...item } : menuItem
      )
    }));
  };

  const deleteMenuItem = (id: string) => {
    setSettings(prev => ({
      ...prev,
      menuItems: prev.menuItems.filter(item => item.id !== id)
    }));
  };

  const addCategory = (category: Category) => {
    setSettings(prev => ({
      ...prev,
      categories: [...prev.categories, category]
    }));
  };

  const updateCategory = (id: string, category: Partial<Category>) => {
    setSettings(prev => ({
      ...prev,
      categories: prev.categories.map(cat =>
        cat.id === id ? { ...cat, ...category } : cat
      )
    }));
  };

  const deleteCategory = (id: string) => {
    setSettings(prev => ({
      ...prev,
      categories: prev.categories.filter(cat => cat.id !== id),
      menuItems: prev.menuItems.filter(item => item.category !== id)
    }));
  };

  const updateRestaurant = (restaurant: Partial<Restaurant>) => {
    setSettings(prev => ({
      ...prev,
      restaurant: { ...prev.restaurant, ...restaurant }
    }));
  };

  const toggleTheme = () => {
    setSettings(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }));
  };

  return (
    <AppContext.Provider value={{
      settings,
      updateSettings,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      addCategory,
      updateCategory,
      deleteCategory,
      updateRestaurant,
      toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};