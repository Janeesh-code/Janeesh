import React, { useState } from 'react';

interface FakeGoogleProps {
    onSearch: (query: string) => void;
}

const FakeGoogle: React.FC<FakeGoogleProps> = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <div className="bg-white h-full w-full flex flex-col items-center justify-center">
            <img src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png" alt="Google" className="w-64 mb-6" />
            <form onSubmit={handleSubmit} className="w-full max-w-lg px-4">
                <div className="relative">
                    <svg className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        autoFocus
                        className="w-full border border-gray-300 rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>
                <div className="flex justify-center mt-6 space-x-4">
                    <button type="submit" className="bg-gray-100 py-2 px-4 rounded-md text-sm text-gray-700 hover:shadow-sm border border-gray-200">Google Search</button>
                    <button type="button" className="bg-gray-100 py-2 px-4 rounded-md text-sm text-gray-700 hover:shadow-sm border border-gray-200">I'm Feeling Lucky</button>
                </div>
            </form>
        </div>
    );
};

export default FakeGoogle;
