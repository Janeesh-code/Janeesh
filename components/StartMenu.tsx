import React, { useState, useMemo } from 'react';
import { APPS } from '../constants';
import type { AppDefinition } from '../types';

interface StartMenuProps {
  onOpenApp: (appId: string) => void;
  closeMenu: () => void;
  onRestart: () => void;
}

const PowerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-1.93.78-3.68 2.05-4.95L5.64 5.17A8.96 8.96 0 0 0 3 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-2.49-1-4.75-2.67-6.42z"/>
    </svg>
);

const RestartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
    </svg>
);

const AppButton: React.FC<{ app: AppDefinition, onClick: (id: string) => void, isListItem?: boolean }> = ({ app, onClick, isListItem }) => {
  const Icon = app.icon;
  if (isListItem) {
    return (
      <button
        onClick={() => onClick(app.id)}
        className="w-full flex items-center p-2 text-gray-800 dark:text-white rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-200 space-x-3"
      >
        <Icon className="w-6 h-6" />
        <span className="text-sm text-left truncate">{app.title}</span>
      </button>
    );
  }
  return (
    <button
      onClick={() => onClick(app.id)}
      className="flex flex-col items-center justify-center p-2 text-gray-800 dark:text-white rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-200 space-y-2"
    >
      <Icon className="w-8 h-8" />
      <span className="text-xs text-center truncate w-full">{app.title}</span>
    </button>
  );
};

const StartMenu: React.FC<StartMenuProps> = ({ onOpenApp, closeMenu, onRestart }) => {
  const [showAllApps, setShowAllApps] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAppClick = (appId: string) => {
    onOpenApp(appId);
    closeMenu();
  };

  const pinnedApps = useMemo(() => APPS.filter(app => app.isPinned), []);
  const allAppsSorted = useMemo(() => [...APPS].filter(app => !app.isPlaceholder).sort((a, b) => a.title.localeCompare(b.title)), []);
  
  const filteredApps = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const lowercasedQuery = searchQuery.toLowerCase().trim();
    return allAppsSorted.filter(app => 
        app.title.toLowerCase().includes(lowercasedQuery) ||
        app.id.toLowerCase().includes(lowercasedQuery)
    );
  }, [searchQuery, allAppsSorted]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if(e.target.value.trim()){
      setShowAllApps(false);
    }
  }

  return (
    <div
      id="start-menu"
      className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-[550px] h-[600px] bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-2xl rounded-lg shadow-2xl animate-fade-in-up flex flex-col p-6"
      onClick={e => e.stopPropagation()}
    >
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Type here to search"
          className="w-full bg-white/80 dark:bg-black/30 rounded-full py-2 px-10 text-sm border-none focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-900 dark:text-white"
          value={searchQuery}
          onChange={handleSearchChange}
          autoFocus
        />
        <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      </div>

      {searchQuery.trim() ? (
        <>
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-2">Search Results</h3>
            <div className="flex-grow overflow-y-auto pr-2">
                <div className="grid grid-cols-1 gap-1">
                {filteredApps.length > 0 ? (
                    filteredApps.map(app => <AppButton key={app.id} app={app} onClick={handleAppClick} isListItem />)
                ) : (
                    <p className="text-gray-500 text-sm p-2">No results found for "{searchQuery}"</p>
                )}
                </div>
            </div>
        </>
      ) : showAllApps ? (
        <>
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-sm text-gray-900 dark:text-white">All apps</h3>
            <button onClick={() => setShowAllApps(false)} className="text-xs bg-gray-200 dark:bg-gray-700/50 px-3 py-1 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600/50">&lt; Back</button>
          </div>
          <div className="flex-grow overflow-y-auto pr-2">
            <div className="grid grid-cols-1 gap-1">
              {allAppsSorted.map(app => <AppButton key={app.id} app={app} onClick={handleAppClick} isListItem />)}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-sm text-gray-900 dark:text-white">Pinned</h3>
              <button onClick={() => setShowAllApps(true)} className="text-xs bg-gray-200 dark:bg-gray-700/50 px-3 py-1 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600/50">All apps &gt;</button>
            </div>
            <div className="grid grid-cols-6 gap-4">
              {pinnedApps.map(app => <AppButton key={app.id} app={app} onClick={handleAppClick} />)}
            </div>
          </div>
          <div className="flex-grow">
            <h3 className="font-semibold text-sm mb-2 text-gray-900 dark:text-white">Recommended</h3>
            <div className="bg-white/50 dark:bg-black/20 rounded-md h-full flex items-center justify-center">
              <p className="text-gray-500 text-sm">No recent items</p>
            </div>
          </div>
        </>
      )}

      <div className="mt-auto pt-4 border-t border-black/10 dark:border-white/10 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-gray-500"></div>
          <span className="font-semibold text-gray-800 dark:text-white">User</span>
        </div>
        <div className="flex items-center space-x-1">
            <button onClick={onRestart} className="p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-md" title="Restart">
                <RestartIcon className="w-5 h-5 text-gray-800 dark:text-white" />
            </button>
            <button className="p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-md" title="Shut down">
                <PowerIcon className="w-5 h-5 text-gray-800 dark:text-white" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default StartMenu;