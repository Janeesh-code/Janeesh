import React from 'react';

interface PlaceholderAppProps {
  title: string;
  icon: React.FC<{ className?: string }>;
}

const PlaceholderApp: React.FC<PlaceholderAppProps> = ({ title, icon: Icon }) => {
  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-800 h-full text-gray-800 dark:text-white flex flex-col items-center justify-center text-center">
      <Icon className="w-24 h-24 mb-6 text-gray-400 dark:text-gray-500 opacity-70" />
      <h2 className="text-3xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600 dark:text-gray-400">This application is currently under construction in the Windows 11 simulator.</p>
      <p className="mt-4 text-xs text-gray-500">Check back later for updates!</p>
    </div>
  );
};

export default PlaceholderApp;
