import React, { useEffect } from 'react';
import { WALLPAPERS } from '../constants';

interface TransitionScreenProps {
    onComplete: () => void;
}

const TransitionScreen: React.FC<TransitionScreenProps> = ({ onComplete }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete();
        }, 3000); // Animation is 2.5s, give it a bit of buffer
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div 
            className="w-screen h-screen bg-cover bg-center"
            style={{ backgroundImage: `url(${WALLPAPERS[0]})` }}
        >
            <div className="w-full h-full flex items-center justify-center overflow-hidden">
                <img
                    src="https://i.imgur.com/57Lnthq.png"
                    alt="Boot Logo"
                    className="w-40 h-auto animate-logo-transition"
                />
            </div>
        </div>
    );
};

export default TransitionScreen;
