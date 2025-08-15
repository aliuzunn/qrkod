import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { MenuItem, Category } from '../../types';
import { v4 as uuidv4 } from 'uuid';

export const MenuManagement: React.FC = () => {
  const { 
    settings, 
    addMenuItem, 
    updateMenuItem, 
    deleteMenuItem,
    addCategory,
    updateCategory,
    deleteCategory
  } = useApp();
  
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [showAddItem, setShowAddItem] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [formData, setFormData] = useState<Partial<MenuItem>>({});
  const [categoryData, setCategoryData] = useState<Partial<Category>>({});

  const isDark = settings.theme === 'dark';

  const handleAddItem = () => {
    if (formData.name && formData.description && formData.price && formData.category) {
      const newItem: MenuItem = {
        id: uuidv4(),
        name: formData.name,
        description: formData.description,
        price: Number(formData.price),
        category: formData.category,
        available: true,
        image: formData.image,
        ingredients: formData.ingredients?.filter(i => i.trim()) || [],
        allergens: formData.allergens?.filter(a => a.trim()) || []
      };
      addMenuItem(newItem);
      setFormData({});
      setShowAddItem(false);
    }
  };

  const handleEditItem = (id: string) => {
    const item = settings.menuItems.find(i => i.id === id);
    if (item) {
      setFormData({
        ...item,
        ingredients: item.ingredients || [],
        allergens: item.allergens || []
      });
      setEditingItem(id);
    }
  };

  const handleUpdateItem = () => {
    if (editingItem && formData.name && formData.description && formData.price && formData.category) {
      updateMenuItem(editingItem, {
        ...formData,
        price: Number(formData.price),
        ingredients: formData.ingredients?.filter(i => i.trim()) || [],
        allergens: formData.allergens?.filter(a => a.trim()) || []
      });
      setFormData({});
      setEditingItem(null);
    }
  };

  const handleAddCategory = () => {
    if (categoryData.name && categoryData.icon) {
      const newCategory: Category = {
        id: uuidv4(),
        name: categoryData.name,
        icon: categoryData.icon,
        order: settings.categories.length + 1
      };
      addCategory(newCategory);
      setCategoryData({});
      setShowAddCategory(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className={`text-2xl font-bold mb-6 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Menü Yönetimi
        </h2>

        {/* Categories Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className={`text-lg font-semibold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Kategoriler
            </h3>
            <button
              onClick={() => setShowAddCategory(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition-colors"
            >
              <Plus size={16} className="mr-2" />
              Kategori Ekle
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {settings.categories.map((category) => (
              <div
                key={category.id}
                className={`p-4 rounded-lg border ${
                  isDark 
                    ? 'border-gray-700 bg-gray-800' 
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className={`font-medium ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {category.name}
                    </h4>
                    <p className={`text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Icon: {category.icon}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteCategory(category.id)}
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Items Section */}
        <div className="flex justify-between items-center mb-4">
          <h3 className={`text-lg font-semibold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Menü Öğeleri
          </h3>
          <button
            onClick={() => setShowAddItem(true)}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-orange-700 transition-colors"
          >
            <Plus size={16} className="mr-2" />
            Ürün Ekle
          </button>
        </div>

        <div className="space-y-4">
          {settings.menuItems.map((item) => {
            const category = settings.categories.find(c => c.id === item.category);
            return (
              <div
                key={item.id}
                className={`p-4 rounded-lg border ${
                  isDark 
                    ? 'border-gray-700 bg-gray-800' 
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className={`font-semibold ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      {item.name}
                    </h4>
                    <p className={`text-sm mb-2 ${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {item.description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className={`font-medium ${
                        isDark ? 'text-orange-400' : 'text-orange-600'
                      }`}>
                        ₺{item.price}
                      </span>
                      <span className={`${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {category?.name}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        item.available
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {item.available ? 'Mevcut' : 'Tükendi'}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditItem(item.id)}
                      className="text-blue-500 hover:text-blue-700 p-2"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => deleteMenuItem(item.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Category Modal */}
      {showAddCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className={`w-full max-w-md rounded-xl p-6 ${
            isDark ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h3 className={`text-lg font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Yeni Kategori Ekle
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Kategori Adı"
                value={categoryData.name || ''}
                onChange={(e) => setCategoryData(prev => ({ ...prev, name: e.target.value }))}
                className={`w-full p-3 rounded-lg border ${
                  isDark 
                    ? 'border-gray-600 bg-gray-700 text-white' 
                    : 'border-gray-300 bg-white text-gray-900'
                }`}
              />
              <input
                type="text"
                placeholder="Icon Adı (örn: Coffee, Cake)"
                value={categoryData.icon || ''}
                onChange={(e) => setCategoryData(prev => ({ ...prev, icon: e.target.value }))}
                className={`w-full p-3 rounded-lg border ${
                  isDark 
                    ? 'border-gray-600 bg-gray-700 text-white' 
                    : 'border-gray-300 bg-white text-gray-900'
                }`}
              />
              <div className="flex space-x-2">
                <button
                  onClick={handleAddCategory}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Ekle
                </button>
                <button
                  onClick={() => setShowAddCategory(false)}
                  className={`flex-1 py-2 rounded-lg transition-colors ${
                    isDark 
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  İptal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Item Modal */}
      {(showAddItem || editingItem) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className={`w-full max-w-2xl rounded-xl p-6 max-h-screen overflow-y-auto ${
            isDark ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h3 className={`text-lg font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {editingItem ? 'Ürün Düzenle' : 'Yeni Ürün Ekle'}
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Ürün Adı"
                value={formData.name || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className={`w-full p-3 rounded-lg border ${
                  isDark 
                    ? 'border-gray-600 bg-gray-700 text-white' 
                    : 'border-gray-300 bg-white text-gray-900'
                }`}
              />
              <textarea
                placeholder="Açıklama"
                value={formData.description || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className={`w-full p-3 rounded-lg border h-24 resize-none ${
                  isDark 
                    ? 'border-gray-600 bg-gray-700 text-white' 
                    : 'border-gray-300 bg-white text-gray-900'
                }`}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Fiyat (₺)"
                  value={formData.price || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
                  className={`w-full p-3 rounded-lg border ${
                    isDark 
                      ? 'border-gray-600 bg-gray-700 text-white' 
                      : 'border-gray-300 bg-white text-gray-900'
                  }`}
                />
                <select
                  value={formData.category || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className={`w-full p-3 rounded-lg border ${
                    isDark 
                      ? 'border-gray-600 bg-gray-700 text-white' 
                      : 'border-gray-300 bg-white text-gray-900'
                  }`}
                >
                  <option value="">Kategori Seçin</option>
                  {settings.categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <input
                type="url"
                placeholder="Görsel URL (isteğe bağlı)"
                value={formData.image || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                className={`w-full p-3 rounded-lg border ${
                  isDark 
                    ? 'border-gray-600 bg-gray-700 text-white' 
                    : 'border-gray-300 bg-white text-gray-900'
                }`}
              />
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="available"
                  checked={formData.available !== false}
                  onChange={(e) => setFormData(prev => ({ ...prev, available: e.target.checked }))}
                  className="mr-2"
                />
                <label htmlFor="available" className={`${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Mevcut
                </label>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={editingItem ? handleUpdateItem : handleAddItem}
                  className="flex-1 bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center"
                >
                  <Save size={16} className="mr-2" />
                  {editingItem ? 'Güncelle' : 'Ekle'}
                </button>
                <button
                  onClick={() => {
                    setFormData({});
                    setEditingItem(null);
                    setShowAddItem(false);
                  }}
                  className={`flex-1 py-2 rounded-lg transition-colors flex items-center justify-center ${
                    isDark 
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  <X size={16} className="mr-2" />
                  İptal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};