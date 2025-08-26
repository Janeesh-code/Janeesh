import React, { useState } from 'react';
import { WALLPAPERS } from '../../constants';

interface SettingsAppProps {
  setWallpaper: (url: string) => void;
  currentWallpaper: string;
  pcName: string;
  windowsEdition: string;
}

type SettingsView = "System" | "Personalization";

const SettingsApp: React.FC<SettingsAppProps> = ({ setWallpaper, currentWallpaper, pcName, windowsEdition }) => {
  const [activeView, setActiveView] = useState<SettingsView>('System');
  
  const sidebarItems: SettingsView[] = ["System", "Personalization"];
  
  const renderView = () => {
      switch(activeView) {
          case 'System':
              return (
                  <div>
                      <h2 className="text-2xl font-bold mb-1">System</h2>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">Device specifications and system info</p>
                      <div className="bg-gray-200/50 dark:bg-gray-900/50 p-4 rounded-lg">
                          <div className="flex items-center space-x-4 mb-4">
                              <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-24 h-24 text-blue-500">
                                  <path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/>
                              </svg>
                              <h3 className="text-3xl font-semibold">{pcName || 'User-PC'}</h3>
                          </div>
                          <div className="space-y-2 text-sm">
                              <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                                  <span className="font-semibold text-gray-600 dark:text-gray-400">PC Name:</span>
                                  <span>{pcName || 'User-PC'}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                                  <span className="font-semibold text-gray-600 dark:text-gray-400">Edition:</span>
                                  <span>{windowsEdition}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                                  <span className="font-semibold text-gray-600 dark:text-gray-400">Version:</span>
                                  <span>24H2 (Simulated)</span>
                              </div>
                          </div>
                      </div>
                  </div>
              );
          case 'Personalization':
              return (
                  <div>
                      <h2 className="text-2xl font-bold mb-1">Personalization</h2>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">Change background image, colors, and more</p>
                      <h3 className="text-lg font-semibold mb-2">Select a theme to apply</h3>
                      <div className="grid grid-cols-3 gap-4">
                          {WALLPAPERS.map((wallpaperUrl, index) => (
                              <div
                                  key={index}
                                  className={`cursor-pointer rounded-lg overflow-hidden shadow-md transition-all duration-200 border-4 ${currentWallpaper === wallpaperUrl ? 'border-blue-500' : 'border-transparent hover:border-blue-300'}`}
                                  onClick={() => setWallpaper(wallpaperUrl)}
                              >
                                  <img src={wallpaperUrl} alt={`Wallpaper ${index + 1}`} className="w-full h-32 object-cover" />
                              </div>
                          ))}
                      </div>
                  </div>
              );
          default:
              return null;
      }
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-800 h-full flex text-gray-900 dark:text-white">
      {/* Sidebar */}
      <div className="w-64 bg-gray-200/50 dark:bg-gray-900/50 p-2 space-y-1">
        <div className="p-2 mb-4">
          <h1 className="text-lg font-bold">Settings</h1>
        </div>
        {sidebarItems.map((item, index) => (
          <button
            key={index}
            onClick={() => setActiveView(item)}
            className={`w-full text-left px-4 py-2 rounded-md text-sm ${activeView === item ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}
          >
            {item}
          </button>
        ))}
      </div>
      
      {/* Main Content */}
      <div className="flex-grow p-6 overflow-y-auto">
          {renderView()}
      </div>
    </div>
  );
};

export default SettingsApp;