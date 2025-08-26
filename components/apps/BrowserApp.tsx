import React, { useState, useRef } from 'react';
import { useDownloads } from '../../contexts/DownloadsContext';
import type { DownloadItem } from '../../types';
import SimulatedContent from './browser/SimulatedContent';

// Icons
const BackIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>;
const ForwardIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>;
const RefreshIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4a12 12 0 0116 0M20 20a12 12 0 01-16 0" /></svg>;
const ShieldIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5.002L10 18.451l7.834-13.449A11.954 11.954 0 0110 1.944zM10 3.555a.75.75 0 00-1.428.465l.2 1.344a.75.75 0 001.456 0l.2-1.344A.75.75 0 0010 3.555zM10 6a.75.75 0 00-.75.75v3.5a.75.75 0 001.5 0v-3.5A.75.75 0 0010 6z" clipRule="evenodd" /></svg>;
const DownloadsIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const CloseIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>;

const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

const DownloadsPanel: React.FC<{ closePanel: () => void }> = ({ closePanel }) => {
    const { downloads, startDownload, clearDownloads } = useDownloads();
    const [newUrl, setNewUrl] = useState('');

    const handleDownloadSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newUrl.trim()) {
            startDownload(newUrl);
            setNewUrl('');
        }
    };

    const renderDownloadItem = (item: DownloadItem) => (
        <div key={item.id} className="p-2 border-b border-gray-200 dark:border-gray-700">
            <p className="text-sm font-semibold truncate">{item.fileName}</p>
            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                {item.status === 'downloading' && <span>Downloading...</span>}
                {item.status === 'completed' && <span className="text-green-500">Completed</span>}
                {item.status === 'failed' && <span className="text-red-500">Failed</span>}
                <span>{formatBytes(item.size)}</span>
            </div>
            {item.status === 'downloading' && (
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1 mt-1">
                    <div className="bg-blue-600 h-1 rounded-full" style={{ width: `${item.progress}%` }}></div>
                </div>
            )}
        </div>
    );

    return (
        <div className="absolute top-11 right-2 w-80 max-h-[400px] bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-2xl flex flex-col z-10 animate-fade-in-up">
            <div className="flex justify-between items-center p-2 border-b border-gray-200 dark:border-gray-600">
                <h3 className="font-bold text-sm">Downloads</h3>
                <button onClick={closePanel} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><CloseIcon className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleDownloadSubmit} className="p-2 border-b border-gray-200 dark:border-gray-600">
                <input
                    type="text"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    className="w-full bg-gray-200 dark:bg-gray-700 text-sm rounded-md py-1 px-2 border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Paste a file URL to download"
                />
            </form>
            <div className="flex-grow overflow-y-auto">
                {downloads.length > 0 ? downloads.map(renderDownloadItem) : <p className="p-4 text-sm text-center text-gray-500">No downloads yet.</p>}
            </div>
            {downloads.length > 0 && 
                <div className="p-2 border-t border-gray-200 dark:border-gray-600 text-right">
                    <button onClick={clearDownloads} className="text-xs text-blue-600 hover:underline">Clear all</button>
                </div>
            }
        </div>
    );
};

const BrowserApp: React.FC = () => {
  const [content, setContent] = useState<{ type: 'iframe' | 'component', payload: string }>({ type: 'iframe', payload: 'https://www.bing.com/' });
  const [inputValue, setInputValue] = useState('https://www.bing.com/');
  const [isDownloadsPanelOpen, setDownloadsPanelOpen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const navigate = (input: string) => {
    let newUrl = input.trim();
    if (!newUrl) return;
    
    if (newUrl.includes('.') && !newUrl.startsWith('http')) {
      newUrl = 'https://' + newUrl;
    } else if (!newUrl.startsWith('http')) {
      newUrl = `https://www.bing.com/search?q=${encodeURIComponent(newUrl)}`;
    }

    setInputValue(newUrl);

    try {
        const urlObject = new URL(newUrl);
        const hostname = urlObject.hostname.toLowerCase();
        
        if (hostname.includes('youtube.com')) {
            setContent({ type: 'component', payload: 'youtube' });
        } else if (hostname.includes('google.com') && (urlObject.pathname === '/' || urlObject.pathname === '')) {
            setContent({ type: 'component', payload: 'google' });
        } else {
            setContent({ type: 'iframe', payload: newUrl });
        }
    } catch(e) {
        const searchUrl = `https://www.bing.com/search?q=${encodeURIComponent(newUrl)}`;
        setInputValue(searchUrl);
        setContent({ type: 'iframe', payload: searchUrl });
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(inputValue);
  };
  
  const handleRefresh = () => {
    if (content.type === 'iframe' && iframeRef.current) {
        iframeRef.current.src = content.payload;
    } else {
        navigate(inputValue);
    }
  };

  const handleGoogleSearchInEdge = (query: string) => {
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
      setInputValue(searchUrl);
      setContent({ type: 'iframe', payload: searchUrl });
  }

  return (
    <div className="bg-white dark:bg-gray-800 h-full w-full flex flex-col">
      <div className="flex items-center p-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600 relative">
        <button className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50" disabled><BackIcon className="w-5 h-5 text-gray-700 dark:text-gray-200" /></button>
        <button className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50" disabled><ForwardIcon className="w-5 h-5 text-gray-700 dark:text-gray-200" /></button>
        <button onClick={handleRefresh} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 ml-1"><RefreshIcon className="w-5 h-5 text-gray-700 dark:text-gray-200" /></button>
        <form onSubmit={handleUrlSubmit} className="flex-grow mx-2">
          <div className="relative"><ShieldIcon className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full bg-gray-200 dark:bg-gray-800 text-sm rounded-full py-1 pl-8 pr-2 border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Search or enter web address"
            />
          </div>
        </form>
        <button onClick={() => setDownloadsPanelOpen(p => !p)} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"><DownloadsIcon className="w-5 h-5 text-gray-700 dark:text-gray-200" /></button>
        {isDownloadsPanelOpen && <DownloadsPanel closePanel={() => setDownloadsPanelOpen(false)} />}
      </div>
      <div className="flex-grow relative bg-gray-200 dark:bg-gray-900">
         {content.type === 'iframe' ? (
             <iframe
              ref={iframeRef}
              src={content.payload}
              className="w-full h-full border-none"
              title="Browser"
              sandbox="allow-forms allow-modals allow-pointer-lock allow-popups allow-presentation allow-same-origin allow-scripts"
            ></iframe>
         ) : (
            <SimulatedContent domain={content.payload} onGoogleSearch={handleGoogleSearchInEdge} />
         )}
      </div>
    </div>
  );
};

export default BrowserApp;
