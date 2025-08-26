import React, { useState, useEffect } from 'react';
import { useSystemSettings } from '../contexts/SystemSettingsContext';
import {
    WhatsAppIcon, PhoneLinkIcon, DellIcon, WindowsIcon, ChevronUpIcon, BellIcon, BellSlashIcon, PlayFillIcon
} from '../icons';
import type { NotificationItem } from '../types';

const NOTIFICATIONS: NotificationItem[] = [
    { id: '1', app: 'WhatsApp', icon: WhatsAppIcon, title: 'ECPG - Greetings / Spiritual Nourishment', content: '~Vijay 2: https://youtu.be/...', time: '9:11 PM' },
    { id: '2', app: 'Phone Link', icon: PhoneLinkIcon, title: "Bella's S20+ has a low battery", content: 'Charge it to stay connected.', time: '6:50 PM' },
    { id: '3', app: 'Dell SupportAssist', icon: DellIcon, title: 'Check your PC Setup', content: 'Use our time-saving setup checklist for email', time: '5:16 PM' },
    { id: '4', app: 'Windows Security', icon: WindowsIcon, title: 'Microsoft Defender summary', content: 'Microsoft Defender Antivirus did not find any threats since your last summary.', time: 'Friday' },
];

const FocusTimer: React.FC = () => {
    const { focusSession, dispatch } = useSystemSettings();
    const { duration, isActive, timeRemaining } = focusSession;

    const handleDurationChange = (change: number) => {
        const newDuration = Math.max(15, Math.min(240, duration + change));
        dispatch({ type: 'SET_FOCUS_DURATION', payload: newDuration });
    };

    if (isActive) {
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        return (
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-semibold text-sm">Focusing</p>
                    <p className="text-2xl">{`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}</p>
                </div>
                <button onClick={() => dispatch({ type: 'STOP_FOCUS' })} className="px-4 py-1.5 bg-gray-200 dark:bg-white/20 rounded-md text-sm font-semibold hover:bg-gray-300 dark:hover:bg-white/30">
                    End session
                </button>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
                <button onClick={() => handleDurationChange(-15)} className="px-3 py-1 bg-gray-200 dark:bg-white/10 rounded-md font-bold text-lg">-</button>
                <span className="font-semibold">{duration} mins</span>
                <button onClick={() => handleDurationChange(15)} className="px-3 py-1 bg-gray-200 dark:bg-white/10 rounded-md font-bold text-lg">+</button>
            </div>
            <button onClick={() => dispatch({ type: 'START_FOCUS' })} className="px-4 py-1.5 bg-blue-500 text-white rounded-md text-sm font-semibold flex items-center space-x-1 hover:bg-blue-600">
                <PlayFillIcon className="w-5 h-5" />
                <span>Focus</span>
            </button>
        </div>
    );
};


const NotificationsPanel: React.FC = () => {
    const [notifications, setNotifications] = useState(NOTIFICATIONS);
    const [showCalendar, setShowCalendar] = useState(true);
    const { systemSettings, focusSession, dispatch } = useSystemSettings();

    useEffect(() => {
        let interval: number;
        if (focusSession.isActive) {
            interval = window.setInterval(() => {
                dispatch({ type: 'TICK_FOCUS' });
                if(focusSession.timeRemaining <= 1) {
                    dispatch({ type: 'STOP_FOCUS' });
                }
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [focusSession.isActive, focusSession.timeRemaining, dispatch]);

    const clearAll = () => setNotifications([]);

    return (
        <div id="notifications-panel" className="absolute bottom-full mb-2 right-2 w-[380px] bg-gray-100/80 dark:bg-gray-900/80 backdrop-blur-2xl rounded-lg shadow-2xl flex flex-col max-h-[90vh] text-gray-900 dark:text-white animate-fade-in-up" onClick={e => e.stopPropagation()}>
            <div className="p-4 flex-shrink-0">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-semibold">Notifications</h2>
                    <div className="flex items-center space-x-2">
                        <button 
                            onClick={() => dispatch({type: 'TOGGLE_SETTING', payload: 'isDoNotDisturbOn'})} 
                            className="p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-white/20"
                            title={systemSettings.isDoNotDisturbOn ? 'Turn off Do not disturb' : 'Turn on Do not disturb'}
                        >
                            {systemSettings.isDoNotDisturbOn ? <BellSlashIcon className="w-5 h-5"/> : <BellIcon className="w-5 h-5"/>}
                        </button>
                        <button onClick={clearAll} className="text-sm text-blue-600 hover:underline disabled:opacity-50 disabled:no-underline" disabled={notifications.length === 0}>
                            Clear all
                        </button>
                    </div>
                </div>

                {systemSettings.isDoNotDisturbOn && !focusSession.isActive && (
                    <div className="p-2 text-center text-sm bg-gray-200/50 dark:bg-white/10 rounded-md mb-2">
                        Do not disturb is on.
                    </div>
                )}

                <div className="overflow-y-auto max-h-[40vh] space-y-2 pr-1">
                    {notifications.length > 0 ? notifications.map(n => (
                        <div key={n.id} className="bg-gray-200/50 dark:bg-white/5 p-3 rounded-lg">
                            <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                                <div className="flex items-center space-x-1.5">
                                    <n.icon className="w-4 h-4"/>
                                    <span>{n.app}</span>
                                </div>
                                <span>{n.time}</span>
                            </div>
                            <p className="font-semibold text-sm">{n.title}</p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">{n.content}</p>
                        </div>
                    )) : (
                        <div className="h-24 flex items-center justify-center text-gray-500">
                            No new notifications
                        </div>
                    )}
                </div>
            </div>
            
            <div className="p-4 mt-auto border-t border-gray-200/80 dark:border-white/10 flex-shrink-0">
                 <div className="flex justify-between items-center mb-2">
                    <p className="font-semibold">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                    <button onClick={() => setShowCalendar(s => !s)} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-white/20">
                        <ChevronUpIcon className={`w-5 h-5 transition-transform ${showCalendar ? '' : 'rotate-180'}`} />
                    </button>
                 </div>

                 <div className={`transition-all duration-300 ${showCalendar ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                     {/* Simplified Calendar View */}
                     <div className="grid grid-cols-7 text-center text-xs text-gray-500 dark:text-gray-400 mb-1">
                         {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => <div key={day}>{day}</div>)}
                     </div>
                     <div className="grid grid-cols-7 text-center text-sm">
                        {Array.from({length: 35}).map((_, i) => {
                            const day = i - 3; // Start day offset
                            const isCurrentMonth = day > 0 && day <= 31;
                            const isToday = day === new Date().getDate();
                            return (
                                <div key={i} className={`p-1.5 rounded-full ${!isCurrentMonth ? 'text-gray-400 dark:text-gray-600' : ''} ${isToday ? 'bg-blue-500 text-white' : ''}`}>
                                    {isCurrentMonth ? day : ''}
                                </div>
                            )
                        })}
                     </div>
                 </div>

                <div className="mt-2">
                    <FocusTimer />
                </div>
            </div>
        </div>
    );
};

export default NotificationsPanel;