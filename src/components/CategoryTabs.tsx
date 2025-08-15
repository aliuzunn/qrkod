import React from 'react';
import * as LucideIcons from 'lucide-react';
import { Category } from '../types';
import { useApp } from '../contexts/AppContext';

interface CategoryTabsProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({ 
  categories, 
  activeCategory, 
  onCategoryChange 
}) => {
  const { settings } = useApp();
  const isDark = settings.theme === 'dark';

  return (
    <div className="flex space-x-2 overflow-x-auto scrollbar-hide py-2">
      {categories.map((category) => {
        const IconComponent = (LucideIcons as any)[category.icon] || LucideIcons.Circle;
        const isActive = activeCategory === category.id;
        
        return (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap
              transition-all duration-300 min-w-fit
              ${isActive
                ? isDark
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-orange-600 text-white shadow-lg'
                : isDark
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm border border-gray-200'
              }
            `}
          >
            <IconComponent size={16} />
            <span className="font-medium">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
};