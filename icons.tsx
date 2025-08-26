import React from 'react';

// --- ICONS ---

export const FileExplorerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <img src="https://rajaniraiyn.github.io/windows11/src/icons/fileExplorer.png" alt="File Explorer" className={className} />
);
export const SettingsIcon: React.FC<{className?: string}> = ({ className }) => (
  <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/2a6d0f51-0cb3-4260-beb2-04239bc8845d/deqm8cg-45e2db71-9335-41ca-b871-852ec04e25e9.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzJhNmQwZjUxLTBjYjMtNDI2MC1iZWIyLTA0MjM5YmM4ODQ1ZFwvZGVxbThjZy00NWUyZGI3MS05MzM1LTQxY2EtYjg3MS04NTJlYzA0ZTI1ZTkucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.MqGCKD0Awgivhr5XEHOUQnF9FNoqOljI9cblpGdWdgU" alt="Settings" className={className} />
);
export const ThisPcIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z" fill="#3B7ADF"/></svg>
);
export const RecycleBinIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15 4h-2l-1-1h-4L7 4H5v2h14V4h-4zM6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z" fill="#D3D3D3"/></svg>
);
export const ChromeIcon: React.FC<{className?: string}> = ({ className }) => (
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Google_Chrome_icon_(September_2014).svg/1200px-Google_Chrome_icon_(September_2014).svg.png" alt="Google Chrome" className={className} />
);
export const NotepadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 14h-8v-2h8v2zm0-4h-8v-2h8v2zm-3-5V3.5L18.5 9H13z" fill="#2986CC"/></svg>
);
export const CalculatorIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-2h2v2zm0-4H7v-2h2v2zm0-4H7V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z" fill="#4CAF50"/></svg>
);
export const TerminalIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.11 0-2 .9-2 2v12c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM6.5 12.5l3-3-3-3L8 5l4.5 4.5L8 14l-1.5-1.5zM17 14h-6v-2h6v2z" fill="#CCCCCC"/></svg>
);
export const ImageIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" fill="#E91E63"/></svg>
);
export const TaskManagerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM7 16H5v-6h2v6zm4 0H9v-8h2v8zm4 0h-2V8h2v8z" fill="#03A9F4"/></svg>
);
export const PhotosIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-10.5-6.5L9 12l3 4l2.5-3.01L17 15h-8l2.5-3.5zM4 22h14v-2H4c-1.1 0-2-.9-2-2V6H2v14c0 1.1.9 2 2 2z" fill="#00BCD4"/></svg>
);
export const PaintIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.64-.11 2.41-.32.06.02.12.04.18.06.84.28 1.76.46 2.72.46 3.98 0 7.2-3.22 7.2-7.2 0-3.53-2.54-6.49-5.87-7.08-.09-.02-.19-.03-.28-.03-.53 0-1.04.09-1.52.26C16.14 6.38 14.18 3 12 3zm0 2c1.38 0 2.5 1.12 2.5 2.5S13.38 10 12 10s-2.5-1.12-2.5-2.5S10.62 5 12 5zm-4.49 3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5S6.01 10.83 6.01 10s.67-1.5 1.5-1.5zm8.98 0c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5z" fill="#9C27B0"/></svg>
);
export const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" fill="#795548"/></svg>
);
export const WindowsLogo: React.FC<{className?: string}> = ({className}) => (
    <img src="https://i.imgur.com/57Lnthq.png" alt="Start Menu" className={className} />
);
export const WindowsIcon: React.FC<{className?: string}> = ({ className }) => (
    <WindowsLogo className={className} />
);
export const EdgeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c2.14 0 4.12-.66 5.71-1.78-.29-.26-.64-.45-1.11-.59-1.39-.41-2.93.12-3.83 1.39-.77 1.05-2.08 1.73-3.47 1.73-3.31 0-6-2.69-6-6s2.69-6 6-6c1.61 0 3.09.64 4.18 1.68.88-.98 2.2-1.68 3.7-1.68 2.38 0 4.35 1.73 4.86 4H18c-.46-1.12-1.49-2-2.7-2-1.38 0-2.5 1.12-2.5 2.5S13.92 14.5 15.3 14.5c.57 0 1.09-.2 1.5-.51v-1.49h-2.5v-2h4.96c.03.17.04.33.04.5C19.3 15.93 16.09 19 12 19c-3.86 0-7-3.14-7-7s3.14-7 7-7c1.45 0 2.78.44 3.88 1.22C14.73 3.65 12.18 2 9 2 5.14 2 2 5.14 2 9c0 2.92 1.75 5.43 4.29 6.5C6.1 14.84 6 14.19 6 13.5 6 10.46 8.46 8 11.5 8c.34 0 .68.03 1 .09V5.22C11.38 5.08 10.69 5 10 5c-2.21 0-4 1.79-4 4s1.79 4 4 4c1.99 0 3.64-1.45 3.95-3.32.19.12.37.25.55.38V12c0 1.3-.84 2.4-2 2.82V12.5h-2v-2h2v-1c0-.47-.16-.9-.44-1.25-.66-.82-1.78-1.25-2.81-1.25z" fill="#0078D7"/></svg>
);
export const HomeIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>;
export const GalleryIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-10.5-6.5L9 12l3 4 2.5-3.01L17 15h-8l2.5-3.5zM4 22h14v-2H4c-1.1 0-2-.9-2-2V6H2v14c0 1.1.9 2 2 2z"/></svg>;
export const NetworkIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M20.57 14.86c.39-.39.39-1.02 0-1.41L12.7 5.57a.996.996 0 00-1.41 0L3.43 13.43c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0L12 7.41l7.14 7.14c.4.39 1.03.39 1.43 0zM12 21a2 2 0 100-4 2 2 0 000 4z"/></svg>;


// --- QUICK SETTINGS & TASKBAR ---
export const WifiIcon: React.FC<{ className?: string, isOn?: boolean, isAirplaneMode?: boolean }> = ({ className, isOn = true, isAirplaneMode = false }) => {
    if (isAirplaneMode || !isOn) return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728M12 12h.01M21.182 8.455a12.003 12.003 0 010 7.09m-2.828-9.9a6 6 0 00-8.486 0M3 3l18 18" /></svg>
    return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.556a3.585 3.585 0 014.938 0M5.277 13.722a7.17 7.17 0 019.446 0M2.444 10.889a10.755 10.755 0 0115.112 0" /></svg>
};
export const BluetoothIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6.613 5.21l10.774 10.774-5.387 5.387v-21.55l5.387 5.387-10.774 10.774" /></svg>;
export const AirplaneModeIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
export const EnergySaverIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.5 9.5a.5.5 0 01.5-.5H8v-2a.5.5 0 011 0v2h1.5a.5.5 0 010 1H9v2a.5.5 0 01-1 0v-2H6.5a.5.5 0 01-.5-.5z" clipRule="evenodd" /></svg>;
export const BrightnessIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M12 16a4 4 0 100-8 4 4 0 000 8z" /></svg>;
export const SoundIcon: React.FC<{className?: string, volume?: number, isMuted?: boolean}> = ({ className, volume = 80, isMuted = false }) => {
    if (isMuted || volume === 0) return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l4-4m0 4l-4-4" /></svg>
    if (volume < 50) return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 10a3 3 0 010 4" /></svg>
    return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 6a7 7 0 010 12" /></svg>
};
export const BatteryIcon: React.FC<{className?: string, level?: number, isEnergySaver?: boolean}> = ({ className, level=80, isEnergySaver=false }) => {
    const color = isEnergySaver ? '#f59e0b' : 'currentColor';
    return <svg className={className} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5v.375c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 013 11.875V7.125c0-.621.504-1.125 1.125-1.125h14.25c.621 0 1.125.504 1.125 1.125v3.375z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25h.75a.75.75 0 01.75.75v6a.75.75 0 01-.75.75h-.75" /><path d="M4 12h12" /></svg>
}
export const ChevronRightIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4-4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
export const AccessibilityIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000-16zM8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>;
export const RotationLockIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M4 12a8 8 0 018-8v0a8 8 0 018 8v0a8 8 0 01-8 8m-4-3l-4 4 4 4" /></svg>;
export const EditIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="currentColor" viewBox="0 0 20 20"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>;
export const ChevronLeftIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>;
export const NightLightIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>;
export const MobileHotspotIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m5.632 2.684C15.114 12.938 15 12.482 15 12s.114-.938.316-1.342m-6.248 0C8.472 9.062 8 7.582 8 6s.472-3.062 1.316-4.342m6.248 8.684C15.527 14.938 16 16.418 16 18s-.473 3.062-1.316 4.342M12 12h.01" /></svg>;
export const LiveCaptionsIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M9 6h6M9 18h6" /></svg>;
export const NearbySharingIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.673 17.363l-1.346 1.346a2 2 0 01-2.828 0l-1.172-1.172a2 2 0 010-2.828l7.07-7.071a2 2 0 012.829 0l1.171 1.172a2 2 0 010 2.828l-1.346 1.346M8.673 8.707L15.293 2.086a2 2 0 012.828 0l1.172 1.172a2 2 0 010 2.828L11.5 13.879" /></svg>;
export const CastIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 3H3c-1.104 0-2 .896-2 2v3h2V5h18v14h-7v2h7c1.104 0 2-.896 2-2V5c0-1.104-.896-2-2-2zM1 18v3h3c0-1.657-1.343-3-3-3zm0-4v2c2.761 0 5 2.239 5 5h2c0-3.866-3.134-7-7-7zm0-4v2c5.523 0 10 4.477 10 10h2C13 11.373 7.627 6 1 6z" /></svg>;
export const ProjectIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
export const ChatIcon: React.FC<{className?: string}> = ({className}) => (<svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.64-.1 2.42-.29.65.46 1.44.82 2.28 1.08.38.12.78.07 1.1-.13s.52-.53.53-1c0-1.03-.39-2.26-1.1-3.67.9-.96 1.48-2.24 1.48-3.64C19 6.81 15.87 2.61 12 2zm-3.5 11.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm5 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" /></svg>);
export const SearchIcon: React.FC<{className?: string}> = ({className}) => (<svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>);
export const TaskViewIcon: React.FC<{className?: string}> = ({className}) => (<svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>);
export const PrevTrackIcon: React.FC<{className?: string}> = ({className}) => (<svg className={className} fill="currentColor" viewBox="0 0 20 20"><path d="M18 5h-2V4a1 1 0 00-1-1H5a1 1 0 00-1 1v14a1 1 0 001 1h10a1 1 0 001-1v-1h2a1 1 0 001-1V6a1 1 0 00-1-1zM5 18V5h10v13H5z"/><path d="M8 12V7l-3 2.5L8 12z"/></svg>);
export const NextTrackIcon: React.FC<{className?: string}> = ({className}) => (<svg className={className} fill="currentColor" viewBox="0 0 20 20"><path d="M2 5h2v1H4a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1v-1H3a1 1 0 01-1-1V6a1 1 0 011-1z"/><path d="M12 12V7l3 2.5L12 12zM17 3H7a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1V4a1 1 0 00-1-1z"/></svg>);
export const PlayIcon: React.FC<{className?: string}> = ({className}) => (<svg className={className} fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm7 8L8 9v6l3-3z"/></svg>);
export const PauseIcon: React.FC<{className?: string}> = ({className}) => (<svg className={className} fill="currentColor" viewBox="0 0 20 20"><path d="M5 4h3v12H5V4zm7 0h3v12h-3V4z"/></svg>);
export const PhoneLinkIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" /></svg>;
export const DellIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path fill="#FFF" d="M12 6a6 6 0 100 12 6 6 0 000-12zm0 10a4 4 0 110-8 4 4 0 010 8z" /></svg>;
export const WhatsAppIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="#25D366" viewBox="0 0 24 24"><path d="M19.05 4.94A9.97 9.97 0 0012 2C6.48 2 2 6.48 2 12c0 1.77.46 3.44 1.28 4.94L2 22l5.06-1.28c1.5.82 3.17 1.28 4.94 1.28 5.52 0 10-4.48 10-10a9.97 9.97 0 00-3.01-7.06zM12 20.13c-1.57 0-3.07-.39-4.41-1.09l-.31-.18-3.28.83.85-3.2-.2-.33A8.09 8.09 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8.13zM17.47 14.4c-.2-.1-.71-.35-1.63-.72-.93-.37-1.16-.52-1.31-.77-.15-.25-.08-.46.08-.61.13-.13.3-.25.43-.33.15-.1.2-.15.3-.25.1-.1.13-.25.08-.45s-.38-.93-.52-1.28c-.14-.35-.29-.3-.43-.3s-.3-.03-.45-.03h-.3c-.15 0-.38.07-.58.37-.2.3-.77.74-.77 1.8 0 1.06.79 2.09.92 2.24.13.15 1.55 2.37 3.77 3.32 2.22.95.73.74 1.34.7.61-.05 1.16-.48 1.31-.95.15-.47.15-.87.1-.95-.05-.08-.2-.13-.4-.23z" /></svg>;
export const ChevronUpIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" /></svg>;
export const BellSlashIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636M12 18h.01M12 22a3 3 0 003-3H9a3 3 0 003 3z" /></svg>;
export const BellIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
export const PlayFillIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>;
export const MagnifierIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
    </svg>
);
export const NarratorIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);
export const ColorFiltersIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M12 2a10 10 0 00-7.53 16.59" />
    </svg>
);
export const MonoAudioIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
);
export const VoiceAccessIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
);
export const StickyKeysIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2v11l-4 4z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 8h.01M12 8h.01M9 8h.01" />
    </svg>
);