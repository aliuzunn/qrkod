import React from 'react';
import { MenuItem } from '../types';
import { useApp } from '../contexts/AppContext';

interface MenuCardProps {
  item: MenuItem;
  onClick: () => void;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item, onClick }) => {
  const { settings } = useApp();
  const isDark = settings.theme === 'dark';

  return (
    <div
      onClick={onClick}
      className={`
        cursor-pointer transition-all duration-300 rounded-lg p-4 shadow-md hover:shadow-lg
        ${isDark 
          ? 'bg-gray-800 hover:bg-gray-700 border border-gray-700' 
          : 'bg-white hover:bg-gray-50 border border-gray-200'
        }
        ${!item.available ? 'opacity-60' : ''}
        transform hover:scale-105
      `}
    >
      {item.image && (
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-32 object-cover rounded-lg mb-3"
        />
      )}
      
      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <h3 className={`font-semibold text-lg ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {item.name}
          </h3>
          <span className={`font-bold text-lg ${
            isDark ? 'text-orange-400' : 'text-orange-600'
          }`}>
            ₺{item.price}
          </span>
        </div>
        
        <p className={`text-sm line-clamp-2 ${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {item.description}
        </p>
        
        {!item.available && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            isDark 
              ? 'bg-red-900 text-red-300' 
              : 'bg-red-100 text-red-800'
          }`}>
            Tükendi
          </span>
        )}
      </div>
    </div>
  );
};