import React, { useState } from 'react';
import { Moon, Sun, ArrowLeft, MapPin, Phone } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { MenuItem } from '../types';
import { CategoryTabs } from './CategoryTabs';
import { MenuCard } from './MenuCard';
import { MenuItemModal } from './MenuItemModal';
import { SocialMediaBar } from './SocialMediaBar';

export const CustomerMenu: React.FC = () => {
  const { settings, toggleTheme } = useApp();
  const [activeCategory, setActiveCategory] = useState(settings.categories[0]?.id || '');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const isDark = settings.theme === 'dark';
  
  const filteredItems = settings.menuItems.filter(
    item => item.category === activeCategory
  );

  const sortedCategories = [...settings.categories].sort((a, b) => a.order - b.order);

  return (
    <div className={`min-h-screen pb-24 ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      {/* Header */}
      <div className={`sticky top-0 z-40 backdrop-blur-lg border-b ${
        isDark 
          ? 'bg-gray-900/90 border-gray-700' 
          : 'bg-white/90 border-gray-200'
      }`}>
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            {settings.restaurant.logo ? (
              <img
                src={settings.restaurant.logo}
                alt={settings.restaurant.name}
                className="h-10 w-auto"
              />
            ) : (
              <h1 className={`text-xl font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {settings.restaurant.name}
              </h1>
            )}
            
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${
                isDark 
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <p className={`text-sm mb-4 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {settings.restaurant.description}
          </p>

          <div className="flex items-center space-x-4 text-xs mb-4">
            <div className={`flex items-center ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <Phone size={12} className="mr-1" />
              {settings.restaurant.phone}
            </div>
            <div className={`flex items-center ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <MapPin size={12} className="mr-1" />
              {settings.restaurant.address}
            </div>
          </div>

          <CategoryTabs
            categories={sortedCategories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              onClick={() => setSelectedItem(item)}
            />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className={`text-center py-12 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            <p>Bu kategoride henüz ürün bulunmuyor.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <MenuItemModal
        item={selectedItem!}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      {/* Social Media Bar */}
      <SocialMediaBar />
    </div>
  );
};