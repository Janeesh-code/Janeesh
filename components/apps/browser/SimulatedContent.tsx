import React from 'react';
import FakeGoogle from './FakeGoogle';
import FakeYouTube from './FakeYouTube';

interface SimulatedContentProps {
    domain: 'google' | 'youtube' | string;
    onGoogleSearch: (query: string) => void;
}

const SimulatedContent: React.FC<SimulatedContentProps> = ({ domain, onGoogleSearch }) => {
    switch (domain) {
        case 'google':
            return <FakeGoogle onSearch={onGoogleSearch} />;
        case 'youtube':
            return <FakeYouTube />;
        default:
            return (
                <div className="p-10 text-center bg-gray-100 dark:bg-gray-800 h-full w-full flex flex-col items-center justify-center">
                    <svg className="w-16 h-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Unable to load page</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-md">This website cannot be displayed because its security policy (X-Frame-Options) prevents it from being embedded in other applications.</p>
                </div>
            );
    }
};

export default SimulatedContent;
