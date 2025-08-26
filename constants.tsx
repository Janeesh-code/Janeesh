import React from 'react';
import type { AppDefinition } from './types';

// --- ICONS ---
import {
  FileExplorerIcon,
  SettingsIcon,
  ThisPcIcon,
  RecycleBinIcon,
  ChromeIcon,
  NotepadIcon,
  CalculatorIcon,
  TerminalIcon,
  ImageIcon,
  TaskManagerIcon,
  PhotosIcon,
  PaintIcon,
  ClockIcon,
  WindowsIcon,
  EdgeIcon
} from './icons';


// --- COMPONENT IMPORTS ---
import SettingsApp from './components/apps/SettingsApp';
import FileExplorerApp from './components/apps/FileExplorerApp';
import PlaceholderApp from './components/apps/PlaceholderApp';
import ChromeApp from './components/apps/ChromeApp';
import NotepadApp from './components/apps/NotepadApp';
import CalculatorApp from './components/apps/CalculatorApp';
import TerminalApp from './components/apps/TerminalApp';
import ImageGeneratorApp from './components/apps/ImageGeneratorApp';
import TaskManagerApp from './components/apps/TaskManagerApp';
import AboutApp from './components/apps/AboutApp';
import PhotosApp from './components/apps/PhotosApp';
import PaintApp from './components/apps/PaintApp';
import ClockApp from './components/apps/ClockApp';
import EdgeApp from './components/apps/BrowserApp';
import WinverApp from './components/apps/WinverApp';

// --- APP DEFINITIONS ---

export const APPS: AppDefinition[] = [
  // --- Core Apps ---
  { id: 'chrome', title: 'Google Chrome', icon: ChromeIcon, component: ChromeApp, defaultSize: { width: 1024, height: 768 }, onDesktop: true },
  { id: 'edge', title: 'Microsoft Edge', icon: EdgeIcon, component: EdgeApp, defaultSize: { width: 1024, height: 768 }, isPinned: true },
  { id: 'file_explorer', title: 'File Explorer', icon: FileExplorerIcon, component: FileExplorerApp, defaultSize: { width: 950, height: 600 }, isPinned: true, onDesktop: true },
  { id: 'settings', title: 'Settings', icon: SettingsIcon, component: SettingsApp, defaultSize: { width: 850, height: 600 }, isPinned: true },
  
  // --- Utility Apps ---
  { id: 'notepad', title: 'Notepad', icon: NotepadIcon, component: NotepadApp, defaultSize: { width: 500, height: 400 }, isPinned: true },
  { id: 'calculator', title: 'Calculator', icon: CalculatorIcon, component: CalculatorApp, defaultSize: { width: 340, height: 500 }, isPinned: true },
  { id: 'terminal', title: 'Command Prompt', icon: TerminalIcon, component: TerminalApp, defaultSize: { width: 700, height: 500 } },
  { id: 'task_manager', title: 'Task Manager', icon: TaskManagerIcon, component: TaskManagerApp, defaultSize: { width: 600, height: 500 } },
  { id: 'clock', title: 'Clock', icon: ClockIcon, component: ClockApp, defaultSize: { width: 400, height: 300 } },
  
  // --- Creative & Media Apps ---
  { id: 'paint', title: 'Paint', icon: PaintIcon, component: PaintApp, defaultSize: { width: 850, height: 650 }, onDesktop: true },
  { id: 'image_generator', title: 'AI Image Gen', icon: ImageIcon, component: ImageGeneratorApp, defaultSize: { width: 600, height: 750 }, onDesktop: true },
  { id: 'photos', title: 'Photos', icon: PhotosIcon, component: PhotosApp, defaultSize: { width: 900, height: 600 } },
  
  // --- System & Info Apps ---
  { id: 'about', title: 'About this PC', icon: WindowsIcon, component: AboutApp, defaultSize: { width: 500, height: 400 } },
  { id: 'winver', title: 'About Windows', icon: WindowsIcon, component: WinverApp, defaultSize: { width: 440, height: 480 } },
  { id: 'this_pc', title: 'This PC', icon: ThisPcIcon, component: FileExplorerApp, onDesktop: true }, // Links to File Explorer
  { id: 'recycle_bin', title: 'Recycle Bin', icon: RecycleBinIcon, component: PlaceholderApp, onDesktop: true, isPlaceholder: true },
];

export const WALLPAPERS = [
    'https://images.wallpapersden.com/image/download/windows-12-concept_bWttbmeUmZqaraWkpJRobWllrWdpZWU.jpg',
    'https://images.hdqwalls.com/wallpapers/windows-11-amoled-vl.jpg',
    'https://i.imgur.com/lH5gC7d.jpg',
    'https://i.imgur.com/6nL9p01.jpg',
    'https://i.imgur.com/f2T7YvP.jpg',
    'https://i.imgur.com/YQMLD4j.jpg',
    'https://i.imgur.com/LhA4zEX.jpg'
];