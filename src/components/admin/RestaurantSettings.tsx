import React, { useState, useRef } from 'react';
import { Save, Upload } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export const RestaurantSettings: React.FC = () => {
  const { settings, updateRestaurant } = useApp();
  const [formData, setFormData] = useState(settings.restaurant);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isDark = settings.theme === 'dark';

  const handleSave = () => {
    updateRestaurant(formData);
    alert('Ayarlar kaydedildi!');
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({ ...prev, logo: e.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-6 max-w-2xl">
      <h2 className={`text-2xl font-bold mb-6 ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        Restoran Ayarları
      </h2>

      <div className="space-y-6">
        {/* Logo Section */}
        <div className={`p-4 rounded-lg border ${
          isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Logo
          </h3>
          <div className="flex items-center space-x-4">
            {formData.logo && (
              <img
                src={formData.logo}
                alt="Logo"
                className="w-16 h-16 object-cover rounded-lg"
              />
            )}
            <div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors"
              >
                <Upload size={16} className="mr-2" />
                Logo Yükle
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <p className={`text-xs mt-1 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                JPG, PNG formatları desteklenir
              </p>
            </div>
          </div>
        </div>

        {/* Basic Information */}
        <div className={`p-4 rounded-lg border ${
          isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Temel Bilgiler
          </h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Restoran Adı"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className={`w-full p-3 rounded-lg border ${
                isDark 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            />
            <textarea
              placeholder="Açıklama"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className={`w-full p-3 rounded-lg border h-24 resize-none ${
                isDark 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            />
            <input
              type="tel"
              placeholder="Telefon"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              className={`w-full p-3 rounded-lg border ${
                isDark 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            />
            <textarea
              placeholder="Adres"
              value={formData.address}
              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
              className={`w-full p-3 rounded-lg border h-20 resize-none ${
                isDark 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            />
            <input
              type="text"
              placeholder="WiFi Şifresi"
              value={formData.wifiPassword}
              onChange={(e) => setFormData(prev => ({ ...prev, wifiPassword: e.target.value }))}
              className={`w-full p-3 rounded-lg border ${
                isDark 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            />
          </div>
        </div>

        {/* Social Media */}
        <div className={`p-4 rounded-lg border ${
          isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Sosyal Medya
          </h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Instagram kullanıcı adı"
              value={formData.socialMedia.instagram || ''}
              onChange={(e) => setFormData(prev => ({ 
                ...prev, 
                socialMedia: { ...prev.socialMedia, instagram: e.target.value }
              }))}
              className={`w-full p-3 rounded-lg border ${
                isDark 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            />
            <input
              type="text"
              placeholder="Facebook kullanıcı adı"
              value={formData.socialMedia.facebook || ''}
              onChange={(e) => setFormData(prev => ({ 
                ...prev, 
                socialMedia: { ...prev.socialMedia, facebook: e.target.value }
              }))}
              className={`w-full p-3 rounded-lg border ${
                isDark 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            />
            <input
              type="text"
              placeholder="Twitter kullanıcı adı"
              value={formData.socialMedia.twitter || ''}
              onChange={(e) => setFormData(prev => ({ 
                ...prev, 
                socialMedia: { ...prev.socialMedia, twitter: e.target.value }
              }))}
              className={`w-full p-3 rounded-lg border ${
                isDark 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            />
            <input
              type="url"
              placeholder="Website URL"
              value={formData.socialMedia.website || ''}
              onChange={(e) => setFormData(prev => ({ 
                ...prev, 
                socialMedia: { ...prev.socialMedia, website: e.target.value }
              }))}
              className={`w-full p-3 rounded-lg border ${
                isDark 
                  ? 'border-gray-600 bg-gray-700 text-white' 
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-orange-600 text-white py-3 rounded-lg flex items-center justify-center hover:bg-orange-700 transition-colors"
        >
          <Save size={16} className="mr-2" />
          Ayarları Kaydet
        </button>
      </div>
    </div>
  );
};