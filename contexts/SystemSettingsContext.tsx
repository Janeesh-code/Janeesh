import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import type { SystemSettings, FocusSession } from '../types';

interface SystemSettingsContextType {
  systemSettings: SystemSettings;
  focusSession: FocusSession;
  dispatch: React.Dispatch<any>;
}

const SystemSettingsContext = createContext<SystemSettingsContextType | undefined>(undefined);

const initialSystemSettings: SystemSettings = {
  volume: 80,
  isMuted: false,
  brightness: 75,
  isWifiOn: true,
  wifiNetwork: 'Worryfreetec',
  isBluetoothOn: false,
  isAirplaneModeOn: false,
  isEnergySaverOn: false,
  isNightLightOn: false,
  isRotationLockOn: true,
  isLiveCaptionsOn: false,
  isMobileHotspotOn: false,
  isNearbySharingOn: false,
  isCastOn: false,
  isProjectOn: false,
  isDoNotDisturbOn: false,
  accessibility: {
    magnifier: false,
    narrator: false,
    colorFilters: false,
    liveCaptions: false,
    monoAudio: false,
    voiceAccess: false,
    stickyKeys: false,
  }
};

const initialFocusSession: FocusSession = {
  isActive: false,
  duration: 30,
  startTime: null,
  timeRemaining: 30 * 60,
};

const reducer = (state: { settings: SystemSettings, focus: FocusSession }, action: { type: string; payload?: any }) => {
  switch (action.type) {
    case 'SET_VOLUME':
      return { ...state, settings: { ...state.settings, volume: action.payload, isMuted: action.payload === 0 } };
    case 'TOGGLE_MUTE':
      return { ...state, settings: { ...state.settings, isMuted: !state.settings.isMuted } };
    case 'SET_BRIGHTNESS':
      return { ...state, settings: { ...state.settings, brightness: action.payload } };
    case 'TOGGLE_AIRPLANE_MODE':
      const newAirplaneState = !state.settings.isAirplaneModeOn;
      return {
        ...state,
        settings: {
          ...state.settings,
          isAirplaneModeOn: newAirplaneState,
          isWifiOn: newAirplaneState ? false : true,
          isBluetoothOn: newAirplaneState ? false : false, // Assuming BT stays off when airplane mode is toggled off
        }
      };
    case 'TOGGLE_WIFI':
        return { ...state, settings: { ...state.settings, isWifiOn: !state.settings.isWifiOn, isAirplaneModeOn: false } };
    case 'TOGGLE_BLUETOOTH':
        return { ...state, settings: { ...state.settings, isBluetoothOn: !state.settings.isBluetoothOn, isAirplaneModeOn: false } };
    case 'TOGGLE_SETTING':
      return { ...state, settings: { ...state.settings, [action.payload]: !state.settings[action.payload] } };
    case 'TOGGLE_ACCESSIBILITY_SETTING':
        return { ...state, settings: { ...state.settings, accessibility: { ...state.settings.accessibility, [action.payload]: !state.settings.accessibility[action.payload] } }};

    // Focus Session Actions
    case 'START_FOCUS':
      return {
        ...state,
        focus: {
          ...state.focus,
          isActive: true,
          startTime: Date.now(),
          timeRemaining: state.focus.duration * 60,
          isDoNotDisturbOn: true,
        },
        settings: { ...state.settings, isDoNotDisturbOn: true },
      };
    case 'STOP_FOCUS':
      return {
        ...state,
        focus: { ...initialFocusSession, duration: state.focus.duration },
        settings: { ...state.settings, isDoNotDisturbOn: false },
    };
    case 'SET_FOCUS_DURATION':
      return { ...state, focus: { ...state.focus, duration: action.payload } };
    case 'TICK_FOCUS':
      return { ...state, focus: { ...state.focus, timeRemaining: Math.max(0, state.focus.timeRemaining - 1) } };

    default:
      return state;
  }
};

export const SystemSettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, {
    settings: initialSystemSettings,
    focus: initialFocusSession,
  });

  return (
    <SystemSettingsContext.Provider value={{ systemSettings: state.settings, focusSession: state.focus, dispatch }}>
      {children}
    </SystemSettingsContext.Provider>
  );
};

export const useSystemSettings = (): SystemSettingsContextType => {
  const context = useContext(SystemSettingsContext);
  if (context === undefined) {
    throw new Error('useSystemSettings must be used within a SystemSettingsProvider');
  }
  return context;
};
