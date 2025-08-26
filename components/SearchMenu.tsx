import React, { useState, useMemo, useEffect } from 'react';
import { APPS } from '../constants';
import type { AppDefinition } from '../types';

interface SearchMenuProps {
  onOpenApp: (appId: string) => void;
  closeMenu: () => void;
}

const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z" clipRule="evenodd" />
    </svg>
);

const AppButton: React.FC<{ app: AppDefinition, onClick: (id: string) => void }> = ({ app, onClick }) => {
  const Icon = app.icon;
  return (
    <button
      onClick={() => onClick(app.id)}
      className="w-full flex items-center p-2 text-gray-800 dark:text-white rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-200 space-x-3"
    >
      <Icon className="w-6 h-6" />
      <span className="text-sm text-left truncate">{app.title}</span>
    </button>
  );
};

const SearchMenu: React.FC<SearchMenuProps> = ({ onOpenApp, closeMenu }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  
  useEffect(() => {
    try {
        const storedHistory = localStorage.getItem('win12_searchHistory');
        if (storedHistory) {
            setSearchHistory(JSON.parse(storedHistory));
        }
    } catch (error) {
        console.error("Failed to load search history from localStorage", error);
    }
  }, []);

  const updateSearchHistory = (newQuery: string) => {
    const updatedHistory = [newQuery, ...searchHistory.filter(h => h !== newQuery)].slice(0, 7);
    setSearchHistory(updatedHistory);
    try {
        localStorage.setItem('win12_searchHistory', JSON.stringify(updatedHistory));
    } catch (error) {
        console.error("Failed to save search history to localStorage", error);
    }
  };

  const handleAppClick = (appId: string) => {
    if(searchQuery.trim()){
      updateSearchHistory(searchQuery.trim());
    }
    onOpenApp(appId);
    closeMenu();
  };
  
  const allApps = useMemo(() => [...APPS].filter(app => !app.isPlaceholder), []);
  
  const filteredApps = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const lowercasedQuery = searchQuery.toLowerCase().trim();
    return allApps.filter(app => 
        app.title.toLowerCase().includes(lowercasedQuery) ||
        app.id.toLowerCase().includes(lowercasedQuery)
    );
  }, [searchQuery, allApps]);
  
  const topApps = useMemo(() => APPS.filter(app => app.isPinned), []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(searchQuery.trim()){
      updateSearchHistory(searchQuery.trim());
    }
    if (filteredApps.length > 0) {
      handleAppClick(filteredApps[0].id);
    }
  }

  return (
    <div
      id="search-menu"
      className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-[600px] h-[550px] bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-2xl rounded-lg shadow-2xl animate-fade-in-up flex flex-col p-4"
      onClick={e => e.stopPropagation()}
    >
      <form onSubmit={handleSearchSubmit}>
        <div className="relative">
          <input
            type="text"
            placeholder="Type here to search"
            className="w-full bg-white/80 dark:bg-black/30 rounded-md py-2.5 px-10 text-base border-none focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-900 dark:text-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
          <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </form>
      
      <div className="flex-grow flex mt-4 overflow-hidden">
        <div className="w-1/3 pr-4 border-r border-black/10 dark:border-white/10">
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-2">Recent</h3>
            <div className="space-y-1">
                {searchHistory.map((historyItem, index) => (
                    <button key={index} onClick={() => setSearchQuery(historyItem)} className="w-full flex items-center p-2 text-gray-700 dark:text-gray-300 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-200 space-x-2 text-left">
                        <ClockIcon className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        <span className="text-sm truncate">{historyItem}</span>
                    </button>
                ))}
            </div>
        </div>
        <div className="w-2/3 pl-4 flex flex-col overflow-y-auto">
            {searchQuery.trim() ? (
                <>
                    <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-2">Best match</h3>
                    {filteredApps.length > 0 ? (
                        <AppButton app={filteredApps[0]} onClick={handleAppClick} />
                    ) : (
                        <p className="text-gray-500 text-sm p-2">No results found.</p>
                    )}
                    
                    {filteredApps.length > 1 && (
                        <>
                            <h3 className="font-semibold text-sm text-gray-900 dark:text-white mt-4 mb-2">Apps</h3>
                            <div className="space-y-1">
                                {filteredApps.slice(1).map(app => (
                                    <AppButton key={app.id} app={app} onClick={handleAppClick} />
                                ))}
                            </div>
                        </>
                    )}
                </>
            ) : (
                <>
                    <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-2">Top apps</h3>
                    <div className="space-y-1">
                        {topApps.map(app => (
                           <AppButton key={app.id} app={app} onClick={handleAppClick} />
                        ))}
                    </div>
                </>
            )}
        </div>
      </div>
    </div>
  );
};

export default SearchMenu;