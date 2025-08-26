import React from 'react';

interface WinverAppProps {
    onClose: () => void;
    windowsEdition: string;
}

const WinverApp: React.FC<WinverAppProps> = ({ onClose, windowsEdition }) => {
    return (
        <div className="p-6 bg-gray-100 dark:bg-gray-800 h-full text-gray-800 dark:text-white flex flex-col">
            <div className="flex-grow">
                <div className="flex items-start space-x-4 mb-6">
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-blue-500 flex-shrink-0">
                        <path d="M11.025 4.002H4v7.025h7.025V4.002zM20 4v7.025h-7.025V4H20zM4 20v-7.025h7.025V20H4zm16-7.025V20h-7.025v-7.025H20z" />
                    </svg>
                    <h1 className="text-2xl font-semibold">About Windows</h1>
                </div>
                
                <div className="pl-16 border-t border-gray-200 dark:border-gray-700 pt-4">
                     <h2 className="text-3xl font-light mb-4">{windowsEdition}</h2>
                     <p className="text-sm">Microsoft Windows</p>
                     <p className="text-sm">Version 24H2 (OS Build 23456.1000)</p>
                     <p className="text-sm mt-2">© Microsoft Corporation. All rights reserved.</p>
                     <p className="text-xs mt-4 text-gray-600 dark:text-gray-400">
                        The {windowsEdition} operating system and its user interface are protected by trademark and other pending or existing intellectual property rights in the United States and other countries/regions.
                    </p>
                </div>
            </div>
            <div className="flex justify-end pt-4">
                <button
                    onClick={onClose}
                    className="px-8 py-1.5 text-sm rounded-sm bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    OK
                </button>
            </div>
        </div>
    );
};

export default WinverApp;