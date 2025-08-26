import React, { useEffect } from 'react';

const WifiOffIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="1" y1="1" x2="23" y2="23" />
    <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
    <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
    <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
    <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <line x1="12" y1="20" x2="12.01" y2="20" />
  </svg>
);

const SetupButton: React.FC<{ onClick: () => void; children: React.ReactNode; primary?: boolean; className?: string }> = ({ onClick, children, primary, className = '' }) => (
  <button
    onClick={onClick}
    className={`px-6 py-1.5 text-xs rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${primary ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 hover:bg-gray-400 text-black'} ${className}`}
  >
    {children}
  </button>
);

interface CheckingForUpdatesProps {
    isConnected: boolean;
    onComplete: () => void;
    onConnect: () => void;
    onSkip: () => void;
}

const CheckingForUpdates: React.FC<CheckingForUpdatesProps> = ({ isConnected, onComplete, onConnect, onSkip }) => {
    useEffect(() => {
        if (isConnected) {
            const timer = setTimeout(() => {
                onComplete();
            }, 2000); // 2 seconds
            return () => clearTimeout(timer);
        }
    }, [isConnected, onComplete]);

    if (!isConnected) {
        return (
           <div className="w-full max-w-xs text-center">
               <WifiOffIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
               <h1 className="text-2xl font-semibold mb-2">You're offline</h1>
               <p className="text-gray-600 text-sm mb-6">We can't check for updates without internet. Connect or continue and we'll check later.</p>
               <div className="flex justify-center space-x-2">
                   <SetupButton onClick={onSkip}>Continue</SetupButton>
                   <SetupButton onClick={onConnect} primary>Connect</SetupButton>
               </div>
           </div>
       );
    }

    return (
        <div className="text-center">
            <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
            <h1 className="text-xl">Checking for updates...</h1>
            <p className="text-sm">Please keep this PC on.</p>
        </div>
    );
};

export default CheckingForUpdates;
