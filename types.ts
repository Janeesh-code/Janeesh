import React from 'react';
import type { WindowInstance as TIWindowInstance } from './components/apps/TaskManagerApp';

export interface AppDefinition {
  id: string;
  title: string;
  icon: React.FC<{ className?: string }>;
  component: React.ComponentType<any>;
  defaultSize?: { width: number; height: number };
  isPinned?: boolean;
  onDesktop?: boolean;
  isPlaceholder?: boolean;
}

export interface WindowInstance {
  id:string;
  appId: string;
  title: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  isMinimized: boolean;
}

export type SetupStep = 
  | 'preSetup'
  | 'language'
  | 'activateProduct'
  | 'selectEdition'
  | 'namePC'
  | 'createPin'
  | 'privacy'
  | 'connectWifi'
  | 'ms365'
  | 'checkingUpdates'
  | 'installing'
  | 'desktop';

export interface SetupState {
  country: string;
  language: string;
  keyboard: string;
  pcName: string;
  pin: string;
  windowsEdition: string;
}

export interface FileSystemNode {
  id: string;
  name: string;
  type: 'folder' | 'file' | 'drive';
  icon?: React.FC<{ className?: string }>;
  children?: FileSystemNode[];
  meta?: {
    size?: string;
    dateModified?: string;
    creator?: string;
    totalSize?: string;
    freeSpace?: string;
    isPinned?: boolean;
    path?: string;
  };
}

export interface DownloadItem {
  id: string;
  url: string;
  fileName: string;
  size: number; // in bytes
  progress: number; // 0-100
  status: 'downloading' | 'completed' | 'failed';
  timestamp: Date;
}

export interface WifiNetwork {
  name: string;
  strength: number;
  security: 'WPA2' | 'WPA3' | 'Open';
}

export interface AccessibilitySettings {
  magnifier: boolean;
  narrator: boolean;
  colorFilters: boolean;
  liveCaptions: boolean; // This is the detailed setting
  monoAudio: boolean;
  voiceAccess: boolean;
  stickyKeys: boolean;
}

export interface SystemSettings {
  volume: number;
  isMuted: boolean;
  brightness: number;
  isWifiOn: boolean;
  wifiNetwork: string | null;
  isBluetoothOn: boolean;
  isAirplaneModeOn: boolean;
  isEnergySaverOn: boolean;
  isNightLightOn: boolean;
  isRotationLockOn: boolean;
  isLiveCaptionsOn: boolean; // This is the quick toggle
  isMobileHotspotOn: boolean;
  isNearbySharingOn: boolean;
  isCastOn: boolean;
  isProjectOn: boolean;
  isDoNotDisturbOn: boolean;
  accessibility: AccessibilitySettings;
}

export interface FocusSession {
  isActive: boolean;
  duration: number; // in minutes
  startTime: number | null;
  timeRemaining: number; // in seconds
}

export interface NotificationItem {
  id: string;
  app: string;
  icon: React.FC<{className?: string}>;
  title: string;
  content: string;
  time: string;
}

export interface OsState {
  setupStep: SetupStep;
  setupState: SetupState;
  windows: WindowInstance[];
  wallpaper: string;
  isLocked: boolean;
  isBooting: boolean;
  isActivated: boolean;
}

export interface VM {
  id: string;
  name: string;
  state: OsState;
}