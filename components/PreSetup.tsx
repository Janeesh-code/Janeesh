import React, { useState, useEffect } from 'react';

const TEXTS = ["Preparing the setup", "Getting ready", "Wait a moment"];
const VISIBLE_DURATION = 6000;
const TRANSITION_DURATION = 500;
const BLACKOUT_DURATION = 150;

type AnimationPhase = 'entering' | 'visible' | 'exiting' | 'blackout';

const PreSetup: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [textIndex, setTextIndex] = useState(0);
    const [phase, setPhase] = useState<AnimationPhase>('entering');

    useEffect(() => {
        let timerId: number;

        if (textIndex >= TEXTS.length) {
            // A short delay after the last animation to make the transition to setup feel smoother
            const finalTimer = setTimeout(onComplete, TRANSITION_DURATION);
            return () => clearTimeout(finalTimer);
        }

        switch (phase) {
            case 'entering':
                timerId = window.setTimeout(() => setPhase('visible'), TRANSITION_DURATION);
                break;
            case 'visible':
                timerId = window.setTimeout(() => setPhase('exiting'), VISIBLE_DURATION);
                break;
            case 'exiting':
                timerId = window.setTimeout(() => setPhase('blackout'), TRANSITION_DURATION);
                break;
            case 'blackout':
                timerId = window.setTimeout(() => {
                    setTextIndex(prev => prev + 1);
                    setPhase('entering');
                }, BLACKOUT_DURATION);
                break;
        }

        return () => window.clearTimeout(timerId);
    }, [textIndex, phase, onComplete]);

    const currentText = textIndex < TEXTS.length ? TEXTS[textIndex] : null;

    const getAnimationClasses = () => {
        switch (phase) {
            case 'entering':
            case 'visible':
                return 'opacity-100 translate-y-0';
            case 'exiting':
                // Fly up to disappear "into" the bar above
                return 'opacity-0 -translate-y-full';
            default: // Covers blackout and initial state, flies in from bottom
                return 'opacity-0 translate-y-full';
        }
    };

    const isSpinnerVisible = currentText && phase !== 'exiting' && phase !== 'blackout';

    return (
        <div className="w-screen h-screen bg-black flex flex-col items-center justify-center text-white overflow-hidden">
            {/* Blackout overlay, covers everything during the blackout phase */}
            <div className={`absolute inset-0 bg-black z-20 transition-opacity duration-100 pointer-events-none ${phase === 'blackout' ? 'opacity-100' : 'opacity-0'}`} />

            <div className="flex flex-col items-center">
                <img
                    src="https://i.imgur.com/57Lnthq.png"
                    alt="Boot Logo"
                    className="w-40 h-auto"
                />
                <h1 className="text-4xl font-light mt-4">Windows 12</h1>
                
                <div className="w-32 h-1 mt-12 overflow-hidden relative">
                    <div className="w-full h-full bg-white absolute animate-progress-slide"></div>
                </div>
                
                <div className="h-8 mt-4 relative w-80 flex items-center justify-center">
                    <div className="flex items-center space-x-3">
                        {/* Text Container */}
                        <div className="relative">
                            {/* Ghost element to reserve space and define width */}
                            <p className="text-base opacity-0">{currentText}</p>
                            {currentText && (
                                <div
                                    className={`absolute inset-0 flex items-center justify-start transform transition-all ease-in-out ${getAnimationClasses()}`}
                                    style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
                                >
                                    <p className="text-base">{currentText}</p>
                                </div>
                            )}
                        </div>
                        
                        {/* Spinner */}
                        <div
                            className={`w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin transition-opacity duration-300 ${isSpinnerVisible ? 'opacity-100' : 'opacity-0'}`}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PreSetup;
