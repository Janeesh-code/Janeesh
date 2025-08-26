import React, { useState, useEffect } from 'react';

// Props interface
interface LockScreenProps {
    wallpaper: string;
    pcName: string;
    onUnlockAttempt: (pin: string) => boolean;
    onUnlockSuccess: () => void;
}

const LockScreen: React.FC<LockScreenProps> = ({ wallpaper, pcName, onUnlockAttempt, onUnlockSuccess }) => {
    // State for time, pin input, errors, and login status
    const [time, setTime] = useState(new Date());
    const [enteredPin, setEnteredPin] = useState('');
    const [error, setError] = useState('');
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    // Effect to update time every second
    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    // Form submission handler
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        if (onUnlockAttempt(enteredPin)) {
            // Correct PIN
            setIsLoggingIn(true);
            setTimeout(() => {
                onUnlockSuccess(); // Transition to desktop
            }, 2500);
        } else {
            // Incorrect PIN
            setError('The PIN is incorrect. Try again.');
            setEnteredPin('');
        }
    };

    return (
        <div 
            className="w-screen h-screen bg-cover bg-center flex flex-col items-center text-white transition-all duration-500"
            style={{ backgroundImage: `url(${wallpaper})` }}
        >
            {/* Blurred overlay */}
            <div className="w-full h-full absolute top-0 left-0 bg-black/30 backdrop-blur-xl z-0"></div>

            {/* Content container */}
            <div className="z-10 flex flex-col items-center justify-center flex-grow w-full">
                {/* Main login form */}
                <div className="flex flex-col items-center transition-opacity duration-300" style={{ opacity: isLoggingIn ? 0 : 1 }}>
                    <div className="w-32 h-32 rounded-full bg-gray-500/50 mb-4 border-2 border-white/50">
                        {/* Avatar placeholder */}
                    </div>
                    <h1 className="text-4xl font-semibold" style={{textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>
                        {pcName || 'User'}
                    </h1>
                    <form onSubmit={handleSubmit} className="mt-4 w-64">
                        <input
                            type="password"
                            value={enteredPin}
                            onChange={(e) => setEnteredPin(e.target.value)}
                            className="w-full bg-white/20 rounded-sm py-2 px-4 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-white placeholder-white/70"
                            placeholder="PIN"
                            autoFocus
                        />
                        {error && <p className="mt-2 text-sm text-red-300 text-left">{error}</p>}
                        <div className="flex justify-end mt-4">
                            <button type="submit" className="bg-white/20 hover:bg-white/30 px-6 py-1.5 rounded-sm font-semibold transition-colors">
                                Sign in
                            </button>
                        </div>
                    </form>
                    <button className="mt-8 text-sm hover:underline" style={{textShadow: '0 1px 2px rgba(0,0,0,0.5)'}}>
                        I forgot my PIN
                    </button>
                </div>
                
                {/* Logging in view */}
                {isLoggingIn && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-transparent transition-opacity duration-300">
                        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mb-6"></div>
                        <h2 className="text-3xl font-light">Welcome</h2>
                    </div>
                )}
            </div>
            
            {/* Time and Date display */}
            <div className="z-10 text-center self-end pb-8">
                <p className="text-6xl font-thin" style={{textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>
                    {time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                </p>
                <p className="text-xl" style={{textShadow: '0 1px 2px rgba(0,0,0,0.5)'}}>
                    {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
            </div>
        </div>
    );
};

export default LockScreen;
