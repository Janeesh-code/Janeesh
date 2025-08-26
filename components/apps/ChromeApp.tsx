import React, { useState, useRef, useEffect, useCallback } from 'react';
import { performGoogleSearch, summarizeUrl } from '../../services/geminiService';
import type { GenerateContentResponse } from '@google/genai';
import { PRIVACY_POLICY_TEXT } from '../../data/GoogleSearchPrivacyPolicy';
import { TERMS_TEXT } from '../../data/GoogleSearchTerms';


// --- ICONS ---
const BackIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>;
const ForwardIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>;
const RefreshIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4a12 12 0 0116 0M20 20a12 12 0 01-16 0" /></svg>;
const LockIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a2 2 0 00-2 2v2H7a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2v-6a2 2 0 00-2-2h-1V5a2 2 0 00-2-2zm-2 4h4V5a2 2 0 10-4 0v2z" clipRule="evenodd" /></svg>;
const WebIcon: React.FC<{ className?: string }> = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.944a5.963 5.963 0 012.392-3.873 5.918 5.918 0 013.237-1.002.75.75 0 000-1.484 7.418 7.418 0 00-4.232 1.252A7.463 7.463 0 002.5 9c0 1.52.474 2.932 1.272 4.111a.75.75 0 001.2-1.034A5.94 5.94 0 014.332 8.944zM10 12a2 2 0 100-4 2 2 0 000 4zm-7.408 2.65a7.418 7.418 0 004.232 1.252.75.75 0 000-1.484A5.918 5.918 0 013.59 10.123a5.963 5.963 0 01-2.392-3.873.75.75 0 10-1.458.344A7.463 7.463 0 007.5 15.001a7.418 7.418 0 004.38-1.288.75.75 0 10-1.048-1.063z" clipRule="evenodd"/></svg>;

// --- State and Types ---
type View = 
    | { type: 'home' } 
    | { type: 'loading', data: { query: string } } 
    | { type: 'results', data: { query: string, response: GenerateContentResponse, isUrlSummary?: boolean } } 
    | { type: 'iframe', data: { url: string } }
    | { type: 'static', data: { title: string, content: string } }
    | { type: 'error', data: { message: string, failedQuery?: string } };

// --- VIEW COMPONENTS ---

const HomePage: React.FC<{ onSearch: (query: string) => void; onNavigate: (view: View) => void }> = ({ onSearch, onNavigate }) => {
    const [query, setQuery] = useState('');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };
    return (
        <div className="bg-white h-full w-full flex flex-col items-center justify-center">
            <div className="flex-grow flex flex-col items-center justify-center w-full">
                <img src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png" alt="Google" className="w-64 mb-6" />
                <form onSubmit={handleSubmit} className="w-full max-w-lg px-4">
                    <div className="relative">
                        <svg className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} autoFocus className="w-full border border-gray-300 rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                    </div>
                    <div className="flex justify-center mt-6 space-x-4">
                        <button type="submit" className="bg-gray-100 py-2 px-4 rounded-md text-sm text-gray-700 hover:shadow-sm border border-gray-200">Google Search</button>
                        <button type="button" className="bg-gray-100 py-2 px-4 rounded-md text-sm text-gray-700 hover:shadow-sm border border-gray-200">I'm Feeling Lucky</button>
                    </div>
                </form>
            </div>
             <footer className="w-full p-4 text-center text-xs text-gray-500 space-x-4">
                <button onClick={() => onNavigate({ type: 'static', data: { title: 'Privacy Policy', content: PRIVACY_POLICY_TEXT } })} className="hover:underline">Privacy</button>
                <button onClick={() => onNavigate({ type: 'static', data: { title: 'Terms of Service', content: TERMS_TEXT } })} className="hover:underline">Terms</button>
            </footer>
        </div>
    );
};

const LoadingPage: React.FC<{ query: string }> = ({ query }) => (
    <div className="bg-white h-full w-full flex flex-col items-center justify-center text-gray-600">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
        <p>Searching for "{query}"...</p>
    </div>
);

const ResultsPage: React.FC<{ query: string; response: GenerateContentResponse; isUrlSummary?: boolean; onUrlNavigate: (url: string) => void; onSearch: (query: string) => void; }> = ({ query, response, isUrlSummary, onUrlNavigate, onSearch }) => {
    const [searchQuery, setSearchQuery] = useState(isUrlSummary ? '' : query);
    const sources = response?.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const webSources = sources.filter(s => s.web && s.web.uri);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(searchQuery);
    };

    return (
        <div className="bg-white h-full w-full overflow-y-auto">
            <div className="p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
                <form onSubmit={handleSubmit} className="flex items-center space-x-2">
                    <img src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png" alt="Google" className="h-6" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="flex-grow border border-gray-300 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                    <button type="submit" className="p-2 rounded-full hover:bg-gray-100"><svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg></button>
                </form>
            </div>
            <div className="p-4 md:p-6 lg:px-24">
                <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <h2 className="text-xl font-semibold mb-2">{isUrlSummary ? `AI Summary of ${query}` : 'AI-powered overview'}</h2>
                    <p className="text-gray-800 whitespace-pre-wrap">{response.text || "No summary available."}</p>
                </div>
                {webSources.length > 0 && <h3 className="text-lg font-semibold mb-4 text-gray-700">Sources:</h3>}
                {webSources.map((source, index) => (
                    <div key={index} className="mb-6 group">
                        <a onClick={() => onUrlNavigate(source.web.uri)} className="cursor-pointer">
                            <div className="flex items-center space-x-2">
                                <WebIcon className="w-5 h-5 text-gray-600" />
                                <span className="text-sm text-gray-600 truncate">{source.web.uri}</span>
                            </div>
                            <h3 className="text-xl text-blue-800 group-hover:underline">{source.web.title || "Untitled"}</h3>
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

const IFramePage: React.FC<{ url: string; fwdRef: React.RefObject<HTMLIFrameElement> }> = ({ url, fwdRef }) => (
     <div className="p-10 text-center bg-gray-100 dark:bg-gray-800 h-full w-full flex flex-col items-center justify-center">
        <svg className="w-16 h-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Unable to Load Website</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-md">This website cannot be displayed directly due to its security policy (X-Frame-Options), which is designed to prevent clickjacking.</p>
        <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-md">Instead, use the search results page to get an AI-powered summary of the content.</p>
    </div>
);

const StaticPage: React.FC<{ title: string; content: string }> = ({ title, content }) => (
    <div className="bg-white h-full w-full overflow-y-auto p-8">
        <h1 className="text-2xl font-bold mb-4">{title}</h1>
        <pre className="whitespace-pre-wrap text-gray-700 font-sans">{content}</pre>
    </div>
);


const ErrorPage: React.FC<{ message: string; onRetry?: () => void }> = ({ message, onRetry }) => (
    <div className="bg-white h-full w-full flex flex-col items-center justify-center p-4 text-center">
        <svg className="w-16 h-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <h2 className="text-xl font-bold">Something went wrong</h2>
        <p className="text-gray-600 mt-2">{message}</p>
        {onRetry && <button onClick={onRetry} className="mt-6 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600">Try Again</button>}
    </div>
);


// --- Main Component ---

const ChromeApp: React.FC = () => {
    const [history, setHistory] = useState<View[]>([{ type: 'home' }]);
    const [historyIndex, setHistoryIndex] = useState(0);
    const [inputValue, setInputValue] = useState('');
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const currentView = history[historyIndex];

    const navigateTo = useCallback((view: View) => {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(view);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    }, [history, historyIndex]);

    const handleSearch = useCallback(async (query: string) => {
        if (!query.trim()) return;
        navigateTo({ type: 'loading', data: { query } });
        try {
            const response = await performGoogleSearch(query);
            navigateTo({ type: 'results', data: { query, response } });
        } catch (error) {
            const message = error instanceof Error ? error.message : "An unknown error occurred.";
            navigateTo({ type: 'error', data: { message, failedQuery: query } });
        }
    }, [navigateTo]);

    const handleUrlNavigation = useCallback(async (url: string) => {
        if (!url.trim()) return;
        navigateTo({ type: 'loading', data: { query: `Summarizing ${url}...` } });
        try {
            const response = await summarizeUrl(url);
            navigateTo({ type: 'results', data: { query: url, response, isUrlSummary: true } });
        } catch (error) {
            const message = error instanceof Error ? error.message : "An unknown error occurred.";
            navigateTo({ type: 'error', data: { message, failedQuery: url } });
        }
    }, [navigateTo]);


    const handleUrlSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const input = inputValue.trim();
        const isUrl = input.startsWith('http') || (input.includes('.') && !input.includes(' '));
        if (isUrl) {
            handleUrlNavigation(input.startsWith('http') ? input : `https://${input}`);
        } else {
            handleSearch(input);
        }
    };
    
    const goBack = () => { if (historyIndex > 0) setHistoryIndex(i => i - 1); };
    const goForward = () => { if (historyIndex < history.length - 1) setHistoryIndex(i => i + 1); };
    
    const goRefresh = () => {
        const view = history[historyIndex];
        switch (view.type) {
            case 'results':
                if(view.data.isUrlSummary) {
                    handleUrlNavigation(view.data.query);
                } else {
                    handleSearch(view.data.query);
                }
                break;
            case 'error':
                 if (view.data.failedQuery) {
                    const isUrl = view.data.failedQuery.startsWith('http');
                    if (isUrl) {
                        handleUrlNavigation(view.data.failedQuery);
                    } else {
                        handleSearch(view.data.failedQuery);
                    }
                }
                break;
            case 'home':
                // Do nothing
                break;
            default:
                // Create a copy of the current view to trigger a re-render
                setHistory(h => [...h.slice(0, historyIndex), { ...view }, ...h.slice(historyIndex + 1)]);
        }
    };

    useEffect(() => {
        switch (currentView.type) {
            case 'home': setInputValue(''); break;
            case 'loading': setInputValue(currentView.data.query); break;
            case 'results': setInputValue(currentView.data.query); break;
            case 'iframe': setInputValue(currentView.data.url); break;
            case 'error': setInputValue(currentView.data.failedQuery || ''); break;
            case 'static': setInputValue(''); break;
            default: setInputValue('');
        }
    }, [currentView]);

    const renderContent = () => {
        switch (currentView.type) {
            case 'home': return <HomePage onSearch={handleSearch} onNavigate={navigateTo} />;
            case 'loading': return <LoadingPage query={currentView.data.query} />;
            case 'results': return <ResultsPage {...currentView.data} onUrlNavigate={handleUrlNavigation} onSearch={handleSearch} />;
            case 'iframe': return <IFramePage url={currentView.data.url} fwdRef={iframeRef} />;
            case 'static': return <StaticPage {...currentView.data} />;
            case 'error': 
                const retryQuery = currentView.data.failedQuery;
                const retryFn = retryQuery 
                    ? (retryQuery.startsWith('http') ? () => handleUrlNavigation(retryQuery) : () => handleSearch(retryQuery))
                    : undefined;
                return <ErrorPage message={currentView.data.message} onRetry={retryFn} />;
            default: return <ErrorPage message="An unexpected view was encountered." />;
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 h-full w-full flex flex-col">
            <div className="flex items-center p-2 bg-gray-200 dark:bg-gray-700 border-b border-gray-300 dark:border-gray-600 relative">
                <button onClick={goBack} className="p-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50" disabled={historyIndex === 0}><BackIcon className="w-5 h-5 text-gray-800 dark:text-gray-200" /></button>
                <button onClick={goForward} className="p-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50" disabled={historyIndex === history.length - 1}><ForwardIcon className="w-5 h-5 text-gray-800 dark:text-gray-200" /></button>
                <button onClick={goRefresh} className="p-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 ml-1"><RefreshIcon className="w-5 h-5 text-gray-800 dark:text-gray-200" /></button>
                <form onSubmit={handleUrlSubmit} className="flex-grow mx-2">
                    <div className="relative">
                        <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} className="w-full bg-white dark:bg-gray-800 text-sm rounded-full py-1 pl-9 pr-2 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Search Google or type a URL"/>
                    </div>
                </form>
            </div>
            <div className="flex-grow relative bg-white dark:bg-gray-900">
                {renderContent()}
            </div>
        </div>
    );
};

export default ChromeApp;