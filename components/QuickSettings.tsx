import React, { useState } from 'react';
import { useSystemSettings } from '../contexts/SystemSettingsContext';
import {
    WifiIcon, BluetoothIcon, AirplaneModeIcon, EnergySaverIcon, BrightnessIcon, SoundIcon,
    AccessibilityIcon, RotationLockIcon, EditIcon, ChevronRightIcon, ChevronLeftIcon,
    NightLightIcon, MobileHotspotIcon, LiveCaptionsIcon, NearbySharingIcon, CastIcon, ProjectIcon,
    SettingsIcon as SettingsCogIcon, PrevTrackIcon, NextTrackIcon, PlayIcon, PauseIcon,
    MagnifierIcon, NarratorIcon, ColorFiltersIcon, MonoAudioIcon, VoiceAccessIcon, StickyKeysIcon
} from '../icons';

type View = 'main' | 'wifi' | 'bluetooth' | 'accessibility';

const QuickSettingsButton = ({ icon: Icon, label, status, onClick, hasArrow = false, isActive = false, isDisabled = false }) => (
    <button
        onClick={onClick}
        disabled={isDisabled}
        className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors duration-200 aspect-square
            ${isActive ? 'bg-blue-500 text-white' : 'bg-gray-200/80 dark:bg-white/10 hover:bg-gray-300/80 dark:hover:bg-white/20'}
            ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
            group relative
        `}
    >
        <div className="flex-grow flex items-center justify-center relative w-full">
            <Icon className="w-5 h-5" />
            {hasArrow && (
                <div className={`absolute -right-1 -top-1 p-0.5 rounded-full ${isActive ? 'bg-blue-600' : 'bg-gray-300 dark:bg-white/20'}`}>
                    <ChevronRightIcon className="w-3 h-3"/>
                </div>
            )}
        </div>
        <div className="text-left w-full mt-1">
            <p className="text-xs font-semibold leading-tight">{label}</p>
            {status && <p className={`text-xs leading-tight ${isActive ? 'text-blue-200' : 'text-gray-500 dark:text-gray-400'}`}>{status}</p>}
        </div>
    </button>
);

const Slider = ({ icon: Icon, value, onChange, min = 0, max = 100 }) => (
    <div className="flex items-center space-x-2 bg-gray-200/80 dark:bg-white/10 p-2 rounded-lg">
        <Icon className="w-5 h-5" />
        <input
            type="range"
            min={min}
            max={max}
            value={value}
            onChange={onChange}
            className="slider flex-grow"
        />
    </div>
);

const WifiPanel = ({ onBack }) => {
    const { systemSettings, dispatch } = useSystemSettings();
    const networks = [
        { name: 'Worryfreetec', security: 'WPA2' },
        { name: 'Worryfree', security: 'WPA2' },
        { name: 'DIGITAL', security: 'WPA2' },
        { name: 'Ismail', security: 'WPA2' },
        { name: 'Ismail-5G', security: 'WPA2' },
        { name: 'X28P-2.4G-FBC4E1', security: 'WPA2' },
    ];

    return (
        <div>
            <div className="flex items-center justify-between pb-2">
                <button onClick={onBack} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-white/20"><ChevronLeftIcon className="w-5 h-5" /></button>
                <h3 className="font-semibold">Wi-Fi</h3>
                <div className={`w-10 h-6 rounded-full p-1 flex items-center cursor-pointer ${systemSettings.isWifiOn ? 'bg-blue-500' : 'bg-gray-400'}`} onClick={() => dispatch({ type: 'TOGGLE_WIFI' })}>
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${systemSettings.isWifiOn ? 'translate-x-4' : 'translate-x-0'}`}></div>
                </div>
            </div>
            {systemSettings.isWifiOn && (
                <div className="mt-2 space-y-1">
                    {networks.map(net => (
                        <div key={net.name} className={`p-2 rounded-lg ${systemSettings.wifiNetwork === net.name ? 'bg-blue-500/20' : ''}`}>
                            <div className="flex items-center justify-between">
                                <span className="font-medium">{net.name}</span>
                                {systemSettings.wifiNetwork === net.name && <span className="text-xs text-blue-600 dark:text-blue-300">Connected, secured</span>}
                            </div>
                            {systemSettings.wifiNetwork === net.name && <button className="text-xs bg-gray-200 dark:bg-white/20 px-4 py-1 rounded-md mt-1">Disconnect</button>}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const BluetoothPanel = ({ onBack }) => {
    const { systemSettings, dispatch } = useSystemSettings();
    return (
        <div>
             <div className="flex items-center justify-between pb-2">
                <button onClick={onBack} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-white/20"><ChevronLeftIcon className="w-5 h-5" /></button>
                <h3 className="font-semibold">Bluetooth</h3>
                <div className={`w-10 h-6 rounded-full p-1 flex items-center cursor-pointer ${systemSettings.isBluetoothOn ? 'bg-blue-500' : 'bg-gray-400'}`} onClick={() => dispatch({ type: 'TOGGLE_BLUETOOTH' })}>
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${systemSettings.isBluetoothOn ? 'translate-x-4' : 'translate-x-0'}`}></div>
                </div>
            </div>
             <div className="mt-4 text-center">
                 {systemSettings.isBluetoothOn ? (
                    <p>Searching for devices...</p>
                 ) : (
                    <>
                        <h4 className="font-bold text-lg">Bluetooth is off</h4>
                        <p className="text-sm text-gray-500">Connect to nearby Bluetooth devices by turning on your Bluetooth using the toggle above.</p>
                    </>
                 )}
             </div>
        </div>
    )
};

const AccessibilityPanel = ({ onBack }) => {
    const { systemSettings, dispatch } = useSystemSettings();
    const { accessibility } = systemSettings;

    const accessItems = [
        { key: 'magnifier', label: 'Magnifier', icon: MagnifierIcon },
        { key: 'narrator', label: 'Narrator', icon: NarratorIcon },
        { key: 'colorFilters', label: 'Color filters', icon: ColorFiltersIcon },
        { key: 'liveCaptions', label: 'Live captions', icon: LiveCaptionsIcon },
        { key: 'monoAudio', label: 'Mono audio', icon: MonoAudioIcon },
        { key: 'voiceAccess', label: 'Voice access', icon: VoiceAccessIcon },
        { key: 'stickyKeys', label: 'Sticky keys', icon: StickyKeysIcon },
    ];

    return (
        <div>
            <div className="flex items-center space-x-2 pb-2">
                <button onClick={onBack} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-white/20"><ChevronLeftIcon className="w-5 h-5" /></button>
                <h3 className="font-semibold">Accessibility</h3>
            </div>
            <div className="mt-2 space-y-2">
                {accessItems.map(({ key, label, icon: Icon }) => (
                    <div key={key} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-200/80 dark:hover:bg-white/10">
                        <div className="flex items-center space-x-3">
                            <Icon className="w-5 h-5"/>
                            <span>{label}</span>
                        </div>
                        <div className={`w-10 h-6 rounded-full p-1 flex items-center cursor-pointer ${accessibility[key] ? 'bg-blue-500' : 'bg-gray-400'}`} onClick={() => dispatch({ type: 'TOGGLE_ACCESSIBILITY_SETTING', payload: key })}>
                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${accessibility[key] ? 'translate-x-4' : 'translate-x-0'}`}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
};


const QuickSettings: React.FC<{ onOpenApp: (appId: string) => void }> = ({ onOpenApp }) => {
    const [activeView, setActiveView] = useState<View>('main');
    const { systemSettings, dispatch } = useSystemSettings();
    const [isMediaPlaying, setIsMediaPlaying] = useState(true);

    const mainPanel = (
        <div>
            <div className="p-2 bg-gray-200/80 dark:bg-white/10 rounded-lg mb-2">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-500 rounded-md flex-shrink-0"></div>
                    <div className="flex-grow overflow-hidden">
                        <p className="text-sm font-semibold truncate">juicy fruit ah caption</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Little Awkward Mona</p>
                    </div>
                </div>
                <div className="flex items-center justify-around mt-2">
                    <button><PrevTrackIcon className="w-5 h-5" /></button>
                    <button onClick={() => setIsMediaPlaying(p => !p)}>
                        {isMediaPlaying ? <PauseIcon className="w-8 h-8"/> : <PlayIcon className="w-8 h-8"/>}
                    </button>
                    <button><NextTrackIcon className="w-5 h-5" /></button>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-2">
                <QuickSettingsButton icon={WifiIcon} label="Wi-Fi" status={systemSettings.isWifiOn ? systemSettings.wifiNetwork : 'Off'} onClick={() => setActiveView('wifi')} hasArrow isActive={systemSettings.isWifiOn} isDisabled={systemSettings.isAirplaneModeOn} />
                <QuickSettingsButton icon={BluetoothIcon} label="Bluetooth" status={systemSettings.isBluetoothOn ? 'On' : 'Off'} onClick={() => setActiveView('bluetooth')} hasArrow isActive={systemSettings.isBluetoothOn} isDisabled={systemSettings.isAirplaneModeOn} />
                <QuickSettingsButton label="Airplane mode" status={systemSettings.isAirplaneModeOn ? 'On' : 'Off'} onClick={() => dispatch({ type: 'TOGGLE_AIRPLANE_MODE' })} isActive={systemSettings.isAirplaneModeOn} icon={AirplaneModeIcon} />
                <QuickSettingsButton label="Energy saver" status={systemSettings.isEnergySaverOn ? 'On' : 'Off'} onClick={() => dispatch({ type: 'TOGGLE_SETTING', payload: 'isEnergySaverOn' })} isActive={systemSettings.isEnergySaverOn} icon={EnergySaverIcon} />
                <QuickSettingsButton label="Accessibility" status="" onClick={() => setActiveView('accessibility')} hasArrow icon={AccessibilityIcon} />
                <QuickSettingsButton label="Night light" status={systemSettings.isNightLightOn ? 'On' : 'Off'} onClick={() => dispatch({ type: 'TOGGLE_SETTING', payload: 'isNightLightOn' })} isActive={systemSettings.isNightLightOn} icon={NightLightIcon} />
            </div>
             <div className="space-y-2">
                <Slider icon={BrightnessIcon} value={systemSettings.brightness} onChange={(e) => dispatch({ type: 'SET_BRIGHTNESS', payload: parseInt(e.target.value) })} />
                <Slider icon={SoundIcon} value={systemSettings.volume} onChange={(e) => dispatch({ type: 'SET_VOLUME', payload: parseInt(e.target.value) })} />
            </div>
            <div className="flex items-center justify-end space-x-2 mt-2">
                 <button className="p-1.5 rounded-md bg-gray-200/80 dark:bg-white/10 hover:bg-gray-300/80 dark:hover:bg-white/20"><EditIcon className="w-4 h-4" /></button>
                 <button onClick={() => onOpenApp('settings')} className="p-1.5 rounded-md bg-gray-200/80 dark:bg-white/10 hover:bg-gray-300/80 dark:hover:bg-white/20"><SettingsCogIcon className="w-4 h-4" /></button>
            </div>
        </div>
    );

    const renderView = () => {
        switch (activeView) {
            case 'wifi': return <WifiPanel onBack={() => setActiveView('main')} />;
            case 'bluetooth': return <BluetoothPanel onBack={() => setActiveView('main')} />;
            case 'accessibility': return <AccessibilityPanel onBack={() => setActiveView('main')} />;
            default: return mainPanel;
        }
    };

    return (
        <div id="quick-settings-panel" className="absolute bottom-full mb-2 right-2 w-[350px] bg-gray-100/80 dark:bg-gray-900/80 backdrop-blur-2xl rounded-lg shadow-2xl p-4 animate-fade-in-up text-gray-900 dark:text-white"
          onClick={e => e.stopPropagation()}
        >
            {renderView()}
        </div>
    );
};

export default QuickSettings;