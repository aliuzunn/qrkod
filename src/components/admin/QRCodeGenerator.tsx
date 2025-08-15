import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Link } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export const QRCodeGenerator: React.FC = () => {
  const { settings } = useApp();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrUrl, setQrUrl] = useState('');
  const isDark = settings.theme === 'dark';

  useEffect(() => {
    const menuUrl = `${window.location.origin}/menu`;
    setQrUrl(menuUrl);
    generateQRCode(menuUrl);
  }, []);

  const generateQRCode = async (url: string) => {
    if (canvasRef.current) {
      try {
        await QRCode.toCanvas(canvasRef.current, url, {
          width: 300,
          margin: 2,
          color: {
            dark: settings.theme === 'dark' ? '#FFFFFF' : '#000000',
            light: settings.theme === 'dark' ? '#1F2937' : '#FFFFFF'
          }
        });
      } catch (error) {
        console.error('QR kod oluşturulurken hata:', error);
      }
    }
  };

  const downloadQRCode = () => {
    if (canvasRef.current) {
      const link = document.createElement('a');
      link.download = `${settings.restaurant.name}-qr-menu.png`;
      link.href = canvasRef.current.toDataURL();
      link.click();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(qrUrl);
    alert('Link kopyalandı!');
  };

  return (
    <div className="p-6">
      <h2 className={`text-2xl font-bold mb-6 ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        QR Kod Oluşturucu
      </h2>

      <div className="max-w-md">
        <div className={`p-6 rounded-lg border text-center ${
          isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Menü QR Kodu
          </h3>
          
          <canvas
            ref={canvasRef}
            className="mx-auto mb-4 rounded-lg shadow-md"
          />
          
          <div className="space-y-3">
            <div className={`p-3 rounded-lg ${
              isDark ? 'bg-gray-700' : 'bg-gray-100'
            }`}>
              <p className={`text-sm font-mono break-all ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {qrUrl}
              </p>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={downloadQRCode}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg flex items-center justify-center hover:bg-green-700 transition-colors"
              >
                <Download size={16} className="mr-2" />
                İndir
              </button>
              <button
                onClick={copyToClipboard}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <Link size={16} className="mr-2" />
                Link Kopyala
              </button>
            </div>
          </div>
        </div>

        <div className={`mt-6 p-4 rounded-lg border ${
          isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
        }`}>
          <h4 className={`font-semibold mb-2 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Kullanım Talimatları:
          </h4>
          <ul className={`text-sm space-y-1 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <li>• QR kodu yazdırın ve masalarınıza yerleştirin</li>
            <li>• Müşteriler kameralarıyla QR kodu tarayabilir</li>
            <li>• Menü otomatik olarak telefonlarında açılır</li>
            <li>• QR kodu her güncellemede otomatik güncellenir</li>
          </ul>
        </div>
      </div>
    </div>
  );
};