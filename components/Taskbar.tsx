import React, { useState, useEffect } from 'react';
import type { WindowInstance, AppDefinition } from '../types';
import StartMenu from './StartMenu';
import SearchMenu from './SearchMenu';
import QuickSettings from './QuickSettings';
import NotificationsPanel from './NotificationsPanel';
import { APPS } from '../constants';
import { useSystemSettings } from '../contexts/SystemSettingsContext';
import {
    WindowsLogo, ChatIcon, SearchIcon, TaskViewIcon,
    WifiIcon, SoundIcon, BatteryIcon
} from '../icons';


interface TaskbarProps {
  openApps: WindowInstance[];
  onAppIconClick: (id: string) => void;
  isStartMenuOpen: boolean;
  setStartMenuOpen: (isOpen: boolean) => void;
  isSearchMenuOpen: boolean;
  setSearchMenuOpen: (isOpen: boolean) => void;
  isQuickSettingsOpen: boolean;
  setQuickSettingsOpen: (isOpen: boolean) => void;
  isNotificationsOpen: boolean;
  setNotificationsOpen: (isOpen: boolean) => void;
  onOpenApp: (appId: string) => void;
  onRestart: () => void;
}

const Taskbar: React.FC<TaskbarProps> = (props) => {
  const { 
      openApps, onAppIconClick, 
      isStartMenuOpen, setStartMenuOpen,
      isSearchMenuOpen, setSearchMenuOpen,
      isQuickSettingsOpen, setQuickSettingsOpen, 
      isNotificationsOpen, setNotificationsOpen,
      onOpenApp, onRestart
  } = props;
  const { systemSettings } = useSystemSettings();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000 * 5); // Update every 5 seconds
    return () => clearInterval(timer);
  }, []);

  const handleStartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setStartMenuOpen(!isStartMenuOpen);
  };
  
  const handleSearchClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSearchMenuOpen(!isSearchMenuOpen);
  };

  const handleAppClick = (win: WindowInstance) => {
    onAppIconClick(win.id);
  }
  
  const handleQuickSettingsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickSettingsOpen(!isQuickSettingsOpen);
  }

  const handleNotificationsClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      setNotificationsOpen(!isNotificationsOpen);
  }

  const pinnedApps = APPS.filter(app => app.isPinned);
  const taskbarIcons: AppDefinition[] = [...pinnedApps];
  const displayedAppIds = new Set(pinnedApps.map(app => app.id));

  openApps.forEach(win => {
    if (!displayedAppIds.has(win.appId)) {
        const appDef = APPS.find(a => a.id === win.appId);
        if (appDef) {
            taskbarIcons.push(appDef);
            displayedAppIds.add(appDef.id);
        }
    }
  });


  return (
    <footer id="taskbar" className="w-full h-12 bg-gray-100/70 dark:bg-gray-900/70 backdrop-blur-2xl flex justify-center z-50 shadow-lg relative">
        <div className="flex items-center space-x-2">
           <div className="relative">
             <button
                id="start-trigger"
                onClick={handleStartClick}
                className={`p-2 rounded-md transition-colors duration-200 ${isStartMenuOpen ? 'bg-blue-500/30' : 'hover:bg-black/10 dark:hover:bg-white/10'}`}
                aria-label="Start Menu"
             >
                <WindowsLogo className="w-8 h-8" />
             </button>
             {isStartMenuOpen && <StartMenu onOpenApp={onOpenApp} closeMenu={() => setStartMenuOpen(false)} onRestart={onRestart} />}
           </div>
           
           <div className="relative">
                <button 
                    id="search-trigger"
                    onClick={handleSearchClick} 
                    className={`p-3 rounded-md transition-colors duration-200 ${isSearchMenuOpen ? 'bg-blue-500/30' : 'hover:bg-black/10 dark:hover:bg-white/10'}`} 
                    aria-label="Search">
                    <SearchIcon className="w-6 h-6 text-gray-800 dark:text-white" />
                </button>
                {isSearchMenuOpen && <SearchMenu onOpenApp={onOpenApp} closeMenu={() => setSearchMenuOpen(false)} />}
           </div>

           {/* Placeholder icons */}
            <button className="p-3 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors" aria-label="Task View"><TaskViewIcon className="w-6 h-6 text-gray-800 dark:text-white" /></button>
            <button className="p-3 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors" aria-label="Chat"><ChatIcon className="w-6 h-6 text-blue-500" /></button>


           {taskbarIcons.map(app => {
              const runningInstance = openApps.find(w => w.appId === app.id);
              const isActive = runningInstance && !runningInstance.isMinimized;
              const Icon = app.icon;
              return (
                  <button
                    key={app.id}
                    onClick={() => runningInstance ? handleAppClick(runningInstance) : onOpenApp(app.id)}
                    className={`p-3 rounded-md transition-colors duration-200 relative ${isActive ? 'bg-blue-500/20' : 'hover:bg-black/10 dark:hover:bg-white/10'}`}
                    title={app.title}
                  >
                    <Icon className="w-6 h-6" />
                    {runningInstance && <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 rounded-full ${isActive ? 'bg-blue-500' : 'bg-gray-500' }`}></div>}
                  </button>
              )
            })}
        </div>

        <div className="absolute right-0 top-0 h-full flex items-center pr-2">
            <button id="quick-settings-trigger" onClick={handleQuickSettingsClick} className={`h-full flex items-center space-x-2 px-2 rounded-md transition-colors duration-200 ${isQuickSettingsOpen ? 'bg-blue-500/30' : 'hover:bg-black/10 dark:hover:bg-white/10'}`}>
                <WifiIcon isOn={systemSettings.isWifiOn} isAirplaneMode={systemSettings.isAirplaneModeOn} className="w-4 h-4 text-gray-800 dark:text-white" />
                <SoundIcon volume={systemSettings.volume} isMuted={systemSettings.isMuted} className="w-4 h-4 text-gray-800 dark:text-white" />
                <BatteryIcon level={80} isEnergySaver={systemSettings.isEnergySaverOn} className="w-4 h-4 text-gray-800 dark:text-white" />
            </button>
            <button id="notifications-trigger" onClick={handleNotificationsClick} className={`h-full text-center px-2 rounded-md transition-colors duration-200 text-xs text-gray-800 dark:text-white ${isNotificationsOpen ? 'bg-blue-500/30' : 'hover:bg-black/10 dark:hover:bg-white/10'}`}>
                <div>{time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</div>
                <div>{time.toLocaleDateString([], { month: 'numeric', day: 'numeric', year: 'numeric' })}</div>
            </button>
        </div>
        
        {isQuickSettingsOpen && <QuickSettings onOpenApp={onOpenApp} />}
        {isNotificationsOpen && <NotificationsPanel />}
    </footer>
  );
};

export default Taskbar;