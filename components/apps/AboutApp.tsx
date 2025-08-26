import React from 'react';

interface AboutAppProps {
    pcName: string;
    windowsEdition: string;
}

const AboutApp: React.FC<AboutAppProps> = ({ pcName, windowsEdition }) => {
  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-800 h-full text-gray-800 dark:text-white">
      <div className="flex items-center space-x-4 mb-6">
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-blue-500">
            <path d="M11.025 4.002H4v7.025h7.025V4.002zM20 4v7.025h-7.025V4H20zM4 20v-7.025h7.025V20H4zm16-7.025V20h-7.025v-7.025H20z" />
        </svg>
        <div>
            <h2 className="text-3xl font-bold">Windows 12</h2>
            <p className="text-gray-600 dark:text-gray-400">Simulator Edition</p>
        </div>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="font-semibold">PC Name:</span>
          <span>{pcName || 'User-PC'}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="font-semibold">Edition:</span>
          <span>{windowsEdition}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="font-semibold">Version:</span>
          <span>24H2 (Simulated)</span>
        </div>
         <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="font-semibold">Core Tech:</span>
          <span>React, TypeScript, Gemini API</span>
        </div>
      </div>
     
      <p className="text-xs text-gray-500 mt-6">
        This project is a web-based simulation of the Windows 12 desktop experience for demonstration purposes and is not affiliated with Microsoft Corporation.
      </p>
    </div>
  );
};

export default AboutApp;