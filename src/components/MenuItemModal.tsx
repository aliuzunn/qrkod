import React from 'react';
import { X, Clock, AlertCircle } from 'lucide-react';
import { MenuItem } from '../types';
import { useApp } from '../contexts/AppContext';

interface MenuItemModalProps {
  item: MenuItem;
  isOpen: boolean;
  onClose: () => void;
}

export const MenuItemModal: React.FC<MenuItemModalProps> = ({ item, isOpen, onClose }) => {
  const { settings } = useApp();
  const isDark = settings.theme === 'dark';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`
        relative w-full max-w-md rounded-xl shadow-xl transition-all duration-300
        ${isDark ? 'bg-gray-800' : 'bg-white'}
      `}>
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
            isDark 
              ? 'hover:bg-gray-700 text-gray-300' 
              : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          <X size={20} />
        </button>

        {item.image && (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover rounded-t-xl"
          />
        )}

        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className={`text-2xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {item.name}
            </h2>
            <span className={`text-2xl font-bold ${
              isDark ? 'text-orange-400' : 'text-orange-600'
            }`}>
              ₺{item.price}
            </span>
          </div>

          <p className={`text-base mb-6 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {item.description}
          </p>

          {item.ingredients && item.ingredients.length > 0 && (
            <div className="mb-4">
              <h3 className={`font-semibold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                İçindekiler:
              </h3>
              <ul className={`text-sm space-y-1 ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {item.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-center">
                    <span className="w-1 h-1 bg-current rounded-full mr-2"></span>
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.allergens && item.allergens.length > 0 && (
            <div className="mb-4">
              <h3 className={`font-semibold mb-2 flex items-center ${
                isDark ? 'text-yellow-400' : 'text-yellow-600'
              }`}>
                <AlertCircle size={16} className="mr-1" />
                Alerjen Uyarısı:
              </h3>
              <div className="flex flex-wrap gap-2">
                {item.allergens.map((allergen, index) => (
                  <span
                    key={index}
                    className={`text-xs px-2 py-1 rounded-full ${
                      isDark 
                        ? 'bg-yellow-900 text-yellow-300' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {allergen}
                  </span>
                ))}
              </div>
            </div>
          )}

          {!item.available && (
            <div className={`flex items-center justify-center p-3 rounded-lg ${
              isDark ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-800'
            }`}>
              <Clock size={16} className="mr-2" />
              <span className="font-medium">Bu ürün şu anda mevcut değil</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};