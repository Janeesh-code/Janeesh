import React, { useState, useCallback, useEffect, useReducer } from 'react';
import type { WindowInstance, SetupStep, SetupState, OsState } from '../types';
import { APPS, WALLPAPERS } from '../constants';
import Desktop from './Desktop';
import Taskbar from './Taskbar';
import Window from './Window';
import Setup from './Setup';
import LockScreen from './LockScreen';
import PreSetup from './PreSetup';
import InstallationCmd from './InstallationCmd';

interface OSProps {
    osState: OsState;
    setOsState: React.Dispatch<React.SetStateAction<OsState>>;
}

const BootScreen: React.FC = () => {
  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center">
      <div className="flex flex-col items-center">
        <img
          src="https://i.imgur.com/57Lnthq.png"
          alt="Boot Logo"
          className="w-40 h-auto"
        />
        <div className="w-32 h-1 mt-20 overflow-hidden relative">
          <div className="w-full h-full bg-white absolute animate-progress-slide"></div>
        </div>
      </div>
    </div>
  );
};

// This is duplicated from VmManager to avoid prop drilling for the reset function
const initialSetupState: SetupState = {
  country: 'United States',
  language: 'English (United States)',
  keyboard: 'US',
  pcName: '',
  pin: '',
  windowsEdition: 'Windows 12 Pro',
};

// This reducer is now only for the 'setupState' part of the OsState
const setupReducer = (state: SetupState, action: { type: string, payload: any }): SetupState => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.payload.field]: action.payload.value };
    default:
      return state;
  }
};


const OS: React.FC<OSProps> = ({ osState, setOsState }) => {
  const { setupStep, setupState, windows, wallpaper, isLocked, isBooting, isActivated } = osState;
  
  const [nextZIndex, setNextZIndex] = useState<number>(10);
  const [isStartMenuOpen, setStartMenuOpen] = useState(false);
  const [isSearchMenuOpen, setSearchMenuOpen] = useState(false);
  const [isQuickSettingsOpen, setQuickSettingsOpen] = useState(false);
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);
  const [isInstallCmdOpen, setIsInstallCmdOpen] = useState(false);
  
  // This state is local to the OS component and doesn't need to be persisted
  const [isConnected, setIsConnected] = useState(false);

  // We only need the dispatch function for setupState
  const setupDispatch = (action: {type: string, payload: any}) => {
    setOsState(prev => ({
        ...prev,
        setupState: setupReducer(prev.setupState, action)
    }));
  }

  const setSetupStep = (step: SetupStep) => {
    setOsState(prev => ({ ...prev, setupStep: step }));
  }

  // Key listener for installation CMD
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        // Only allow opening during setup phase
        if (osState.setupStep !== 'desktop' && e.shiftKey && e.key === 'F12') {
            e.preventDefault();
            setIsInstallCmdOpen(prev => !prev);
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [osState.setupStep]);

  // Global click handler to close pop-up menus
  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (isStartMenuOpen) {
          const startMenu = document.getElementById('start-menu');
          const startTrigger = document.getElementById('start-trigger');
          if (startMenu && !startMenu.contains(target) && startTrigger && !startTrigger.contains(target)) {
              setStartMenuOpen(false);
          }
      }
      if (isSearchMenuOpen) {
          const searchMenu = document.getElementById('search-menu');
          const searchTrigger = document.getElementById('search-trigger');
          if (searchMenu && !searchMenu.contains(target) && searchTrigger && !searchTrigger.contains(target)) {
              setSearchMenuOpen(false);
          }
      }
      if (isQuickSettingsOpen) {
          const quickSettings = document.getElementById('quick-settings-panel');
          const quickSettingsTrigger = document.getElementById('quick-settings-trigger');
          if (quickSettings && !quickSettings.contains(target) && quickSettingsTrigger && !quickSettingsTrigger.contains(target)) {
              setQuickSettingsOpen(false);
          }
      }
       if (isNotificationsOpen) {
          const notificationsPanel = document.getElementById('notifications-panel');
          const notificationsTrigger = document.getElementById('notifications-trigger');
          if (notificationsPanel && !notificationsPanel.contains(target) && notificationsTrigger && !notificationsTrigger.contains(target)) {
              setNotificationsOpen(false);
          }
      }
    };
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [isStartMenuOpen, isSearchMenuOpen, isQuickSettingsOpen, isNotificationsOpen]);
  
  const handleRestart = useCallback(() => {
    const bootSound = new Audio('https://archive.org/download/WindowsXPHomeEditionStartupSound/Windows%20XP%20Home%20Edition%20Startup%20Sound.mp3');
    bootSound.play().catch(error => {
      console.error("Error playing boot sound.", error);
    });

    setStartMenuOpen(false);
    setSearchMenuOpen(false);
    setQuickSettingsOpen(false);
    setNotificationsOpen(false);

    setOsState(prev => ({
        ...prev,
        windows: [],
        isLocked: false,
        isBooting: true,
    }));
  }, [setOsState]);

  // Turn off booting state after timeout
  useEffect(() => {
    if (isBooting) {
        const timer = setTimeout(() => {
            setOsState(prev => ({
                ...prev,
                isBooting: false,
                isLocked: prev.setupStep === 'desktop' && !!prev.setupState.pin,
            }));
        }, 5000); // 5-second boot time
        return () => clearTimeout(timer);
    }
  }, [isBooting, setOsState]);

  const openApp = useCallback((appId: string) => {
    const appDef = APPS.find(app => app.id === appId);
    if (!appDef) return;

    const existingWindow = windows.find(w => w.appId === appId);
    if (existingWindow) {
      focusWindow(existingWindow.id);
      return;
    }

    const newWindow: WindowInstance = {
      id: `${appId}-${Date.now()}`,
      appId: appDef.id,
      title: appDef.title,
      position: { x: 150 + windows.length * 20, y: 100 + windows.length * 20 },
      size: appDef.defaultSize || { width: 600, height: 400 },
      zIndex: nextZIndex,
      isMinimized: false,
    };

    setOsState(prev => ({...prev, windows: [...prev.windows, newWindow]}));
    setNextZIndex(prev => prev + 1);
    setStartMenuOpen(false);
    setSearchMenuOpen(false);
    setQuickSettingsOpen(false);
    setNotificationsOpen(false);
  }, [windows, nextZIndex, setOsState]);

  const closeWindow = useCallback((id: string) => {
    setOsState(prev => ({...prev, windows: prev.windows.filter(w => w.id !== id)}));
  }, [setOsState]);
  
  const focusWindow = useCallback((id: string) => {
    setOsState(prev => ({
        ...prev,
        windows: prev.windows.map(w => {
            if (w.id === id) {
                if (w.zIndex < nextZIndex - 1) {
                setNextZIndex(z => z + 1);
                return { ...w, zIndex: nextZIndex, isMinimized: false };
                }
                return { ...w, isMinimized: false };
            }
            return w;
        })
    }));
  }, [nextZIndex, setOsState]);

  const toggleMinimize = useCallback((id: string) => {
    setOsState(prev => ({...prev, windows: prev.windows.map(w => w.id === id ? { ...w, isMinimized: !w.isMinimized } : w)}));
  }, [setOsState]);

  const updateWindowPosition = useCallback((id: string, position: {x: number, y: number}) => {
    setOsState(prev => ({...prev, windows: prev.windows.map(w => w.id === id ? { ...w, position } : w)}));
  }, [setOsState]);
  
  const updateWindowSize = useCallback((id: string, size: {width: number, height: number}) => {
    setOsState(prev => ({...prev, windows: prev.windows.map(w => w.id === id ? { ...w, size } : w)}));
  }, [setOsState]);

  const handleUnlockAttempt = (enteredPin: string): boolean => {
      return enteredPin === setupState.pin;
  };

  const onUnlockSuccess = () => {
      setOsState(prev => ({ ...prev, isLocked: false }));
  };

  const setWallpaper = (newWallpaper: string) => {
      setOsState(prev => ({...prev, wallpaper: newWallpaper}));
  }

  const setIsActivated = (activated: boolean) => {
      setOsState(prev => ({...prev, isActivated: activated}));
  }

    // Bypass setup callback
  const handleBypassSetup = useCallback(() => {
    setOsState(prev => ({
        ...prev,
        setupStep: 'desktop',
        setupState: {
            ...prev.setupState,
            pcName: prev.setupState.pcName || 'Admin-PC',
            pin: '',
        },
        isActivated: true,
        isLocked: false,
        isBooting: false,
    }));
    setIsInstallCmdOpen(false);
  }, [setOsState]);

  // Restart setup callback
  const handleRestartSetup = useCallback(() => {
    setOsState(prev => ({
        ...prev,
        setupStep: 'preSetup',
        setupState: initialSetupState,
        windows: [],
        isLocked: false,
        isBooting: false,
        isActivated: false,
    }));
    setIsInstallCmdOpen(false);
  }, [setOsState]);
  
  const AppToRender = ({ win }: { win: WindowInstance }) => {
    const appDef = APPS.find(app => app.id === win.appId);
    if (!appDef) return null;
    
    const Component = appDef.component;
    
    if (appDef.isPlaceholder) {
        return <Component title={appDef.title} icon={appDef.icon} />;
    }
    switch(appDef.id) {
        case 'settings':
            return <Component currentWallpaper={wallpaper} setWallpaper={setWallpaper} pcName={setupState.pcName} windowsEdition={setupState.windowsEdition} />;
        case 'about':
            return <Component pcName={setupState.pcName} windowsEdition={setupState.windowsEdition} />;
        case 'winver':
            return <Component onClose={() => closeWindow(win.id)} windowsEdition={setupState.windowsEdition} />;
        case 'task_manager':
            return <Component windows={windows} onEndTask={closeWindow} onFocus={focusWindow} />;
        case 'photos':
            return <Component wallpapers={WALLPAPERS} />;
        default:
            return <Component />;
    }
  };

  if (setupStep === 'preSetup') {
    return <PreSetup onComplete={() => setSetupStep('language')} />;
  }

  if (setupStep !== 'desktop') {
    return (
        <div className="w-full h-full absolute inset-0">
            <Setup 
                step={setupStep} 
                setStep={setSetupStep} 
                setupState={setupState}
                dispatch={setupDispatch}
                isConnected={isConnected}
                setIsConnected={setIsConnected}
                onActivate={() => setIsActivated(true)}
            />
            {isInstallCmdOpen && <InstallationCmd 
                onClose={() => setIsInstallCmdOpen(false)}
                onBypass={handleBypassSetup}
                onRestart={handleRestartSetup}
            />}
        </div>
    );
  }
  
  if (isBooting) {
    return <BootScreen />;
  }
  
  if (isLocked) {
      return (
          <LockScreen
              wallpaper={wallpaper}
              pcName={setupState.pcName}
              onUnlockAttempt={handleUnlockAttempt}
              onUnlockSuccess={onUnlockSuccess}
          />
      );
  }

  return (
    <div className="w-full h-full bg-black overflow-hidden flex flex-col">
      <Desktop wallpaper={wallpaper} onOpenApp={openApp} isActivated={isActivated}>
        {windows.map(win => (
            !win.isMinimized && (
              <Window
                key={win.id}
                id={win.id}
                appId={win.appId}
                title={win.title}
                position={win.position}
                size={win.size}
                zIndex={win.zIndex}
                onClose={closeWindow}
                onFocus={focusWindow}
                onMinimize={toggleMinimize}
                onPositionChange={updateWindowPosition}
                onSizeChange={updateWindowSize}
              >
                <AppToRender win={win} />
              </Window>
            )
        ))}
      </Desktop>
      <Taskbar
        openApps={windows}
        onAppIconClick={focusWindow}
        isStartMenuOpen={isStartMenuOpen}
        setStartMenuOpen={setStartMenuOpen}
        isSearchMenuOpen={isSearchMenuOpen}
        setSearchMenuOpen={setSearchMenuOpen}
        isQuickSettingsOpen={isQuickSettingsOpen}
        setQuickSettingsOpen={setQuickSettingsOpen}
        isNotificationsOpen={isNotificationsOpen}
        setNotificationsOpen={setNotificationsOpen}
        onOpenApp={openApp}
        onRestart={handleRestart}
      />
    </div>
  );
};

export default OS;
