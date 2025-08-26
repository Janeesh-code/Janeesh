import React, { useState, useEffect } from 'react';
import GettingReadyVideo from './GettingReadyVideo';

interface GettingReadyProps {
    onComplete: () => void;
}

const GettingReady: React.FC<GettingReadyProps> = ({ onComplete }) => {
    const [subStep, setSubStep] = useState<'hi' | 'main'>('hi');

    useEffect(() => {
        let mainTimer: number;
        let hiTimer: number;

        if (subStep === 'hi') {
            hiTimer = window.setTimeout(() => {
                setSubStep('main');
            }, 3000); // "Hi" for 3 seconds
        } else if (subStep === 'main') {
            // Wait 60 seconds before completing
            mainTimer = window.setTimeout(() => {
                onComplete();
            }, 60000); 
        }

        return () => {
            window.clearTimeout(hiTimer);
            window.clearTimeout(mainTimer);
        };
    }, [subStep, onComplete]);

    if (subStep === 'hi') {
        return (
            <div className="w-screen h-screen flex items-center justify-center text-center bg-blue-800 text-white">
                <h1 className="text-6xl font-light animate-fade-in-up">Hi</h1>
            </div>
        );
    }
    
    // 'main' sub-step
    return (
         <div className="w-screen h-screen relative overflow-hidden bg-black">
            <GettingReadyVideo src="https://i.imgur.com/9XSbCpt.mp4" />
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center text-white p-4 z-10">
                <h1 className="text-4xl font-semibold animate-fade-in-up" style={{ animationDuration: '0.5s' }}>Getting things ready for you</h1>
                <p className="mt-4 text-lg animate-fade-in-up" style={{ animationDelay: '0.5s', animationDuration: '0.5s' }}>This might take a few minutes. Don't turn off your PC.</p>
            </div>
        </div>
    );
};

export default GettingReady;