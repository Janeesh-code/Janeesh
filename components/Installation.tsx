import React, { useState, useEffect } from 'react';

// BootScreen component for restarts during installation
const BootScreen: React.FC = () => {
  return (
    <div className="w-screen h-screen bg-black flex flex-col items-center justify-center">
      <div className="flex flex-col items-center">
        <img
          src="https://i.imgur.com/57Lnthq.png"
          alt="Boot Logo"
          className="w-40 h-auto"
        />
        <div className="w-32 h-1 mt-20 overflow-hidden relative">
          <div className="w-full h-full bg-white absolute animate-progress-slide"></div>
        </div>
      </div>
    </div>
  );
};

interface InstallationProps {
    onComplete: () => void;
}

const Installation: React.FC<InstallationProps> = ({ onComplete }) => {
    const [progress] = useState(100);
    const [isRestarting, setIsRestarting] = useState(false);

    useEffect(() => {
        // Show 100% for 2 seconds, then start restart
        const restartTimer = setTimeout(() => {
            setIsRestarting(true);
        }, 2000);

        return () => clearTimeout(restartTimer);
    }, []);

    useEffect(() => {
        if (isRestarting) {
            // Restart for 3 seconds, then complete
            const completionTimer = setTimeout(() => {
                onComplete();
            }, 3000);
            return () => clearTimeout(completionTimer);
        }
    }, [isRestarting, onComplete]);

    if (isRestarting) {
        return <BootScreen />;
    }

    return (
        <div className="w-screen h-screen bg-blue-800 flex items-center justify-center text-center text-white">
            <div>
                <h1 className="text-2xl mb-4">We are installing windows.</h1>
                <p className="mb-6 text-sm">Don't turn off your pc.</p>
                <div className="w-full max-w-sm bg-gray-600/50 rounded-full h-2 mx-auto">
                    <div 
                        className="bg-white h-2 rounded-full" 
                        style={{ 
                            width: `${progress}%`,
                            transition: 'width 0.5s ease-out'
                        }}
                    ></div>
                </div>
                <p className="mt-2 text-base">{progress}% complete</p>
            </div>
        </div>
    );
};

export default Installation;