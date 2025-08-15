import React, { useState } from 'react';
import { Settings, Menu, QrCode, Palette } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { MenuManagement } from './MenuManagement';
import { RestaurantSettings } from './RestaurantSettings';
import { QRCodeGenerator } from './QRCodeGenerator';

type AdminTab = 'menu' | 'settings' | 'qr' | 'theme';

export const AdminPanel: React.FC = () => {
  const { settings, toggleTheme } = useApp();
  const [activeTab, setActiveTab] = useState<AdminTab>('menu');
  const isDark = settings.theme === 'dark';

  const tabs = [
    { id: 'menu', name: 'Menü Yönetimi', icon: Menu },
    { id: 'settings', name: 'Restoran Ayarları', icon: Settings },
    { id: 'qr', name: 'QR Kod', icon: QrCode },
    { id: 'theme', name: 'Tema', icon: Palette }
  ] as const;

  const handleThemeClick = () => {
    toggleTheme();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'menu':
        return <MenuManagement />;
      case 'settings':
        return <RestaurantSettings />;
      case 'qr':
        return <QRCodeGenerator />;
      case 'theme':
        return (
          <div className="p-6">
            <h2 className={`text-2xl font-bold mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Tema Ayarları
            </h2>
            <div className="space-y-4">
              <div className={`p-4 rounded-lg border ${
                isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
              }`}>
                <h3 className={`text-lg font-semibold mb-2 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Aktif Tema: {settings.theme === 'light' ? 'Açık' : 'Koyu'}
                </h3>
                <button
                  onClick={handleThemeClick}
                  className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                >
                  Temayı Değiştir
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="flex">
        {/* Sidebar */}
        <div className={`w-64 min-h-screen border-r ${
          isDark 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-gray-200'
        }`}>
          <div className="p-6">
            <h1 className={`text-xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Admin Panel
            </h1>
          </div>
          
          <nav className="mt-8">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => tab.id === 'theme' ? handleThemeClick() : setActiveTab(tab.id)}
                  className={`
                    w-full flex items-center px-6 py-3 text-left transition-colors
                    ${activeTab === tab.id && tab.id !== 'theme'
                      ? isDark
                        ? 'bg-orange-600 text-white'
                        : 'bg-orange-600 text-white'
                      : isDark
                        ? 'text-gray-300 hover:bg-gray-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <IconComponent size={20} className="mr-3" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};