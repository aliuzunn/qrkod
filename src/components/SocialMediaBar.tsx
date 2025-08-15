import React, { useState } from 'react';
import { Instagram, Facebook, Twitter, Globe, Wifi, Share2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export const SocialMediaBar: React.FC = () => {
  const { settings } = useApp();
  const { restaurant } = settings;
  const isDark = settings.theme === 'dark';
  const [showWifi, setShowWifi] = useState(false);

  const socialIcons = [
    { 
      key: 'instagram', 
      icon: Instagram, 
      url: restaurant.socialMedia.instagram ? `https://instagram.com/${restaurant.socialMedia.instagram}` : undefined,
      color: 'text-pink-500'
    },
    { 
      key: 'facebook', 
      icon: Facebook, 
      url: restaurant.socialMedia.facebook ? `https://facebook.com/${restaurant.socialMedia.facebook}` : undefined,
      color: 'text-blue-600'
    },
    { 
      key: 'twitter', 
      icon: Twitter, 
      url: restaurant.socialMedia.twitter ? `https://twitter.com/${restaurant.socialMedia.twitter}` : undefined,
      color: 'text-blue-400'
    },
    { 
      key: 'website', 
      icon: Globe, 
      url: restaurant.socialMedia.website,
      color: 'text-green-600'
    }
  ];

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: restaurant.name,
          text: restaurant.description,
          url: window.location.href
        });
      } catch (error) {
        console.log('Paylaşım iptal edildi');
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link kopyalandı!');
    }
  };

  return (
    <>
      <div className={`
        fixed bottom-0 left-0 right-0 p-4 border-t backdrop-blur-lg
        ${isDark 
          ? 'bg-gray-900/90 border-gray-700' 
          : 'bg-white/90 border-gray-200'
        }
      `}>
        <div className="flex justify-center items-center space-x-6 max-w-md mx-auto">
          {socialIcons.map((social) => {
            if (!social.url) return null;
            
            const IconComponent = social.icon;
            return (
              <a
                key={social.key}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  p-3 rounded-full transition-all duration-300 hover:scale-110
                  ${isDark 
                    ? 'bg-gray-800 hover:bg-gray-700' 
                    : 'bg-gray-100 hover:bg-gray-200'
                  }
                `}
              >
                <IconComponent size={20} className={social.color} />
              </a>
            );
          })}
          
          <button
            onClick={() => setShowWifi(!showWifi)}
            className={`
              p-3 rounded-full transition-all duration-300 hover:scale-110
              ${isDark 
                ? 'bg-gray-800 hover:bg-gray-700' 
                : 'bg-gray-100 hover:bg-gray-200'
              }
            `}
          >
            <Wifi size={20} className="text-blue-500" />
          </button>
          
          <button
            onClick={handleShare}
            className={`
              p-3 rounded-full transition-all duration-300 hover:scale-110
              ${isDark 
                ? 'bg-gray-800 hover:bg-gray-700' 
                : 'bg-gray-100 hover:bg-gray-200'
              }
            `}
          >
            <Share2 size={20} className="text-purple-500" />
          </button>
        </div>
      </div>

      {showWifi && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className={`
            w-full max-w-sm rounded-xl p-6 shadow-xl
            ${isDark ? 'bg-gray-800' : 'bg-white'}
          `}>
            <div className="text-center">
              <Wifi size={32} className="mx-auto mb-4 text-blue-500" />
              <h3 className={`text-lg font-semibold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                WiFi Şifresi
              </h3>
              <p className={`text-2xl font-mono bg-gray-100 dark:bg-gray-700 rounded-lg py-3 px-4 mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                {restaurant.wifiPassword}
              </p>
              <button
                onClick={() => setShowWifi(false)}
                className="w-full bg-blue-600 text-white rounded-lg py-2 font-medium hover:bg-blue-700 transition-colors"
              >
                Tamam
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};