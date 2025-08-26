import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { SetupStep, SetupState, WifiNetwork } from '../types';
import { generateWifiNetworks } from '../services/geminiService';
import { WALLPAPERS } from '../constants';
import Installation from './Installation';

const MicrosoftLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.025 4.002H4v7.025h7.025V4.002zM20 4v7.025h-7.025V4H20zM4 20v-7.025h7.025V20H4zm16-7.025V20h-7.025v-7.025H20z" />
    </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const WifiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><line x1="12" y1="20" x2="12.01" y2="20" /></svg>
);

const WifiOffIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="1" y1="1" x2="23" y2="23" />
    <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
    <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
    <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
    <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <line x1="12" y1="20" x2="12.01" y2="20" />
  </svg>
);

const LockIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
);

const KeyIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.62 8.99l-2.2-2.2a2.49 2.49 0 00-3.52 0l-1.55 1.55-3.36-3.36a1 1 0 00-1.41 0L3.41 9.59a1 1 0 000 1.41l3.36 3.36-1.55 1.55a2.49 2.49 0 000 3.52l2.2 2.2a2.49 2.49 0 003.52 0l8.25-8.25a2.49 2.49 0 000-3.52zM14.28 17.5l-1.47-1.47 1.41-1.41 1.47 1.47-1.41 1.41zm1.41-4.24l-4.24 4.24-2.12-2.12 4.24-4.24 2.12 2.12z"/>
    </svg>
);

const PaperWithKeyFormat: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`relative w-40 h-36 bg-white dark:bg-gray-200 rounded-lg shadow-lg p-2 flex flex-col justify-between ${className}`}>
    <div className="text-center font-mono text-gray-800">
      <p className="text-xs whitespace-nowrap">XXXXX-XXXXX-XXXXX-XXXXX-XXXXX</p>
      <img src="https://i.imgur.com/MJLFmYj.png" alt="Product key barcode" className="mx-auto mt-2 h-16 object-contain" />
    </div>
    <div className="space-y-2 mt-4">
      <div className="w-full h-1.5 bg-gray-300 dark:bg-gray-400 rounded-sm"></div>
      <div className="w-full h-1.5 bg-gray-300 dark:bg-gray-400 rounded-sm"></div>
      <div className="w-3/4 h-1.5 bg-gray-300 dark:bg-gray-400 rounded-sm"></div>
    </div>
  </div>
);


const SignalStrengthIcon: React.FC<{level: number, className?: string, isSelected?: boolean}> = ({ level, className, isSelected }) => {
    const barColor = isSelected ? 'bg-white' : 'bg-black dark:bg-white';
    const baseColor = isSelected ? 'bg-white/50' : 'bg-gray-300 dark:bg-gray-500';
    return (
        <div className={`flex items-end space-x-px ${className}`}>
            <div className={`w-1 h-1 rounded-sm ${level >= 1 ? barColor : baseColor}`}></div>
            <div className={`w-1 h-2 rounded-sm ${level >= 2 ? barColor : baseColor}`}></div>
            <div className={`w-1 h-3 rounded-sm ${level >= 3 ? barColor : baseColor}`}></div>
            <div className={`w-1 h-4 rounded-sm ${level >= 4 ? barColor : baseColor}`}></div>
        </div>
    )
};

const CursorIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
    <svg className={className} style={style} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.001 3.001L22 15l-8.423-.012L18 21.999l-3.578 2.147-4.42-7.366L3.999 22V3z" />
    </svg>
);
const EyeOpenIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
const EyeClosedIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243l-4.243-4.243" />
    </svg>
);

const EDITIONS = [
    "WINDOWS 12 PRO",
    "WINDOWS 12 HOME",
    "WINDOWS 12 EDUCATION",
    "WINDOWS 12 HOME N",
    "WINDOWS 12 EDUCATION N"
];

const SelectOSAnimation = () => {
    const [activeItem, setActiveItem] = useState(0);

    useEffect(() => {
        const animationCycle = () => {
            setActiveItem(prev => (prev + 1) % (EDITIONS.length));
        };
        const interval = setInterval(animationCycle, 2000); // Cycle every 2 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full max-w-[300px] h-[260px] mb-4 mx-auto bg-gray-200 dark:bg-gray-700/50 rounded-lg p-3 pointer-events-none">
            <CursorIcon 
                className="w-8 h-8 text-black dark:text-white absolute top-0 left-0 z-10"
                style={{
                    filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.3))',
                    animation: 'os-select-cursor-flow 10s ease-in-out infinite'
                }} 
            />
            <div className="w-full h-full border border-gray-400 dark:border-gray-500 rounded-md bg-white dark:bg-gray-800 p-2 flex flex-col">
                <div className="flex-grow space-y-1 text-xs">
                    {EDITIONS.map((os, index) => (
                        <div key={os} className={`p-1 border rounded-sm transition-colors ${activeItem === index ? 'border-blue-500 bg-blue-500/20' : 'border-transparent'}`}>
                            {os}
                        </div>
                    ))}
                </div>
                <div className="flex justify-end mt-1">
                    <div className="px-6 py-1 text-xs rounded-sm bg-blue-600 text-white">Next</div>
                </div>
            </div>
        </div>
    );
};


interface SetupProps {
  step: SetupStep;
  setStep: (step: SetupStep) => void;
  setupState: SetupState;
  dispatch: React.Dispatch<{ type: string; payload: any }>;
  isConnected: boolean;
  setIsConnected: (isConnected: boolean) => void;
  onActivate: () => void;
}

const SetupButton: React.FC<{ onClick: () => void; children: React.ReactNode; disabled?: boolean; primary?: boolean; className?: string }> = ({ onClick, children, disabled, primary, className = '' }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`px-6 py-1.5 text-xs rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${primary ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 hover:bg-gray-400 text-black'} disabled:bg-gray-400 disabled:text-gray-600 disabled:cursor-not-allowed ${className}`}
  >
    {children}
  </button>
);

const SceneryAnimation: React.FC = () => (
    <div className="relative w-full max-w-xs h-32 rounded-lg overflow-hidden mb-4 shadow-lg mx-auto">
        <img
            src="https://i.ytimg.com/vi/2QHwcFMc96s/maxresdefault.jpg"
            alt="Scenic landscape with green hills and blue sky"
            className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 w-8 h-8 animate-fly-across">
             <svg className="w-full h-full text-white" style={{filter: 'drop-shadow(1px 1px 3px rgba(0,0,0,0.7))'}} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
             </svg>
        </div>
    </div>
);


const Setup: React.FC<SetupProps> = ({ step, setStep, setupState, dispatch, isConnected, setIsConnected, onActivate }) => {
  const [confirmPin, setConfirmPin] = useState('');
  const [productKey, setProductKey] = useState(['', '', '', '', '']);
  const [keyError, setKeyError] = useState('');
  const [selectedEdition, setSelectedEdition] = useState<string | null>(null);

  const productKeyInputs = useRef<(HTMLInputElement | null)[]>([]);
  const [selectedNetwork, setSelectedNetwork] = useState<string | null>(null);
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiPermissionState, setWifiPermissionState] = useState<'pending' | 'granted' | 'denied'>('pending');
  const [wifiNetworks, setWifiNetworks] = useState<WifiNetwork[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  // State for movable/resizable window
  const [position, setPosition] = useState({ x: window.innerWidth / 2 - 192, y: window.innerHeight / 2 - 192 });
  const [size, setSize] = useState({ width: 384, height: 384 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  const VALID_KEYS = {
    "J25XP": "Windows 12 Pro",
    "N34XE": "Windows 12 Education",
    "N34EN": "Windows 12 Education N",
    "H2W6H": "Windows 12 Home",
    "H8JHN": "Windows 12 Home N",
  };

  const handleDragStart = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button')) {
        return;
    }
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    e.preventDefault();
  }, [position.x, position.y]);
  
  const handleResizeStart = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsResizing(true);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragOffset.current.x,
        y: e.clientY - dragOffset.current.y
      });
    }
    if (isResizing) {
        setSize({
            width: Math.max(320, e.clientX - position.x),
            height: Math.max(350, e.clientY - position.y)
        });
    }
  }, [isDragging, isResizing, position.x, position.y]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
  }, []);
  
  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, handleMouseMove, handleMouseUp]);

  useEffect(() => {
      const fullKey = productKey.join('');
      if (fullKey.length === 25) {
          const last5 = productKey[4].toUpperCase();
          const edition = VALID_KEYS[last5];
          if (edition) {
              setKeyError('');
              dispatch({ type: 'SET_FIELD', payload: { field: 'windowsEdition', value: edition } });
          } else {
              setKeyError("This product key isn't correct. please recheck your key.");
              dispatch({ type: 'SET_FIELD', payload: { field: 'windowsEdition', value: '' } });
          }
      } else {
          setKeyError('');
          dispatch({ type: 'SET_FIELD', payload: { field: 'windowsEdition', value: '' } });
      }
  }, [productKey, dispatch]);


  useEffect(() => {
    if (wifiPermissionState === 'granted' && wifiNetworks.length === 0 && !isScanning) {
        const fetchNetworks = async () => {
            setIsScanning(true);
            const networks = await generateWifiNetworks();
            setWifiNetworks(networks);
            setIsScanning(false);
        };
        fetchNetworks();
    }
  }, [wifiPermissionState, wifiNetworks.length, isScanning]);

  if (step === 'installing') {
    return <Installation onComplete={() => setStep('desktop')} />;
  }
  
  const renderStep = () => {
    switch (step) {
      case 'language':
        return (
          <div className="w-full max-w-xs">
            <SceneryAnimation />
            <h1 className="text-2xl mb-4">Is this the right country or region?</h1>
            <div className="space-y-2 text-left">
              <div>
                  <label htmlFor="country" className="text-xs">Country or region</label>
                  <select id="country" className="w-full p-2 border border-gray-400 bg-white text-sm" value={setupState.country} onChange={e => dispatch({type: 'SET_FIELD', payload: {field: 'country', value: e.target.value}})}>
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                  </select>
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <SetupButton onClick={() => setStep('activateProduct')} primary>Yes</SetupButton>
            </div>
          </div>
        );
      
      case 'activateProduct': {
        const handleProductKeyChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
            const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
            if (value.length > 5) return;

            const newKey = [...productKey];
            newKey[index] = value;
            setProductKey(newKey);

            if (value.length === 5 && index < 4) {
                productKeyInputs.current[index + 1]?.focus();
            }
        };

        return (
            <div className="w-full max-w-xs text-left">
                <div className="flex items-center justify-center mb-4">
                    <PaperWithKeyFormat />
                </div>

                <h1 className="text-2xl mb-2 text-center">Activate Windows</h1>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-4 text-center">
                    Enter your 25-character product key to activate Windows.
                </p>
                
                <div className="flex justify-center items-center space-x-1.5 my-2">
                    {productKey.map((part, index) => (
                        <React.Fragment key={index}>
                            <input
                                ref={el => { productKeyInputs.current[index] = el; }}
                                type="text"
                                value={part}
                                onChange={(e) => handleProductKeyChange(e, index)}
                                maxLength={5}
                                className="w-12 p-1 text-center font-mono text-base border border-gray-400 dark:border-gray-500 rounded-sm bg-white dark:bg-gray-700 text-black dark:text-white uppercase"
                            />
                            {index < 4 && <span className="text-xl self-center text-gray-400">-</span>}
                        </React.Fragment>
                    ))}
                </div>
                
                <div className="mt-2">
                    <div className="mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 min-h-[36px] flex items-center justify-center max-w-lg mx-auto">
                        <p className="font-semibold text-xs text-gray-800 dark:text-white tracking-wider">
                            {setupState.windowsEdition || '_________________________'}
                        </p>
                    </div>
                </div>

                {keyError && <p className="text-red-500 text-xs mt-1 text-center">{keyError}</p>}
                
                <div className="flex justify-between items-center mt-4">
                    <button onClick={() => setStep('selectEdition')} className="text-xs text-blue-600 hover:underline">
                        I don't have a key
                    </button>
                    <SetupButton onClick={() => {
                        onActivate();
                        setStep('namePC');
                      }} primary disabled={!!keyError || productKey.join('').length !== 25}>
                        Next
                    </SetupButton>
                </div>
            </div>
        );
      }

      case 'selectEdition': {
          const handleSelectEdition = (edition: string) => {
              setSelectedEdition(edition);
          };
          const handleNext = () => {
              if (selectedEdition) {
                  dispatch({ type: 'SET_FIELD', payload: { field: 'windowsEdition', value: selectedEdition } });
                  setStep('namePC');
              }
          };
          return (
              <div className="w-full text-left">
                  <SelectOSAnimation />
                  <h1 className="text-xl mb-2 text-center">Select the OS to install</h1>
                  <div className="border border-gray-400 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 p-1 space-y-1 my-2 max-h-24 overflow-y-auto text-xs">
                      {EDITIONS.map(edition => (
                          <div
                              key={edition}
                              onClick={() => handleSelectEdition(edition)}
                              className={`p-1 cursor-pointer rounded-sm ${selectedEdition === edition ? 'bg-blue-600 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                          >
                              {edition}
                          </div>
                      ))}
                  </div>
                  <div className="flex justify-end mt-2">
                      <SetupButton onClick={handleNext} primary disabled={!selectedEdition}>
                          Next
                      </SetupButton>
                  </div>
              </div>
          );
      }
        
      case 'namePC':
          return (
              <div className="w-full max-w-xs">
                   <div className="flex justify-center mb-4">
                    <div className="w-48 h-28 bg-gray-200 dark:bg-gray-700 rounded-lg p-2 shadow-lg flex flex-col">
                        <div className="w-full flex-grow bg-[#0c2e6e] rounded-sm p-2 font-mono text-sm flex items-center text-white">
                            <div className="inline-block">
                                <p className="animate-typing-name w-0 overflow-hidden whitespace-nowrap border-r-2 border-r-white pr-1">
                                    Janeesh
                                </p>
                            </div>
                        </div>
                        <div className="h-2 bg-gray-300 dark:bg-gray-600 mt-1.5 rounded-b-md"></div>
                        <div className="w-12 h-1 bg-gray-400 dark:bg-gray-500 mx-auto mt-1 rounded-sm"></div>
                    </div>
                  </div>
                  <h1 className="text-2xl mb-2">Let's name your PC</h1>
                  <p className="text-xs text-gray-600 mb-2">Make it yours. (15 chars max, no spaces)</p>
                   <input 
                      type="text" 
                      value={setupState.pcName}
                      onChange={e => dispatch({type: 'SET_FIELD', payload: {field: 'pcName', value: e.target.value.replace(/ /g, '').slice(0, 15)}})}
                      className="p-2 border border-gray-400 w-full text-sm"
                      placeholder={`e.g. ${setupState.country.replace(/\s/g, '')}-PC`}
                   />
                   <div className="flex justify-end mt-4">
                    <SetupButton onClick={() => setStep('createPin')} disabled={!setupState.pcName} primary>Next</SetupButton>
                </div>
              </div>
          );
        
      case 'createPin':
        return (
            <div className="w-full max-w-xs">
                <div className="relative w-full h-28 mx-auto mb-4 flex items-center justify-center">
                    <div className="animate-gradient-border-box">
                        <div className="pin-anim-inner-box bg-white dark:bg-gray-700 w-full h-full flex items-center justify-between px-3 py-2">
                            <div className="relative h-6 text-black dark:text-white">
                                <span className="font-mono text-xl absolute inset-y-0 left-0 animate-pin-typing w-0 overflow-hidden whitespace-nowrap border-r-2 border-current">1234</span>
                                <span className="font-mono text-2xl absolute inset-y-0 left-0 animate-dots-appear-pin opacity-0 tracking-widest">••••</span>
                            </div>
                            <div className="relative w-6 h-6">
                                <EyeOpenIcon className="w-6 h-6 text-gray-500 absolute inset-0 animate-eye-open" />
                                <EyeClosedIcon className="w-6 h-6 text-gray-500 absolute inset-0 animate-eye-closed" />
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-0 left-0 animate-cursor-path-pin z-10">
                        <CursorIcon className="w-8 h-8 text-black dark:text-white transform -rotate-15" style={{ filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.3))' }} />
                    </div>
                </div>
                <div className="w-full text-left bg-gray-200/80 dark:bg-gray-800/80 p-6 rounded-lg">
                    <h1 className="text-xl font-semibold mb-2">Create a PIN</h1>
                    <p className="text-xs mb-4">Use this PIN to sign in to your device and apps.</p>
                    <div className="space-y-2">
                      <input type="password" placeholder="PIN" className="w-full p-2 border border-gray-400 bg-white dark:bg-gray-700 dark:border-gray-500 dark:text-white text-sm" value={setupState.pin} onChange={e => dispatch({type: 'SET_FIELD', payload: {field: 'pin', value: e.target.value}})} />
                      <input type="password" placeholder="Confirm PIN" className="w-full p-2 border border-gray-400 bg-white dark:bg-gray-700 dark:border-gray-500 dark:text-white text-sm" value={confirmPin} onChange={e => setConfirmPin(e.target.value)} />
                    </div>
                    <div className="flex justify-end space-x-2 mt-4">
                        <SetupButton onClick={() => setStep('privacy')}>Cancel</SetupButton>
                        <SetupButton onClick={() => setStep('privacy')} primary disabled={!setupState.pin || setupState.pin !== confirmPin}>OK</SetupButton>
                    </div>
                </div>
            </div>
        );

    case 'privacy':
        return (
            <div className="w-full text-left max-w-sm">
                <h1 className="text-2xl mb-2">Choose privacy settings</h1>
                <p className="text-xs mb-4">Microsoft uses this data to give you personalized experiences. You can change these settings at any time.</p>
                <div className="space-y-3 max-h-48 overflow-y-auto pr-2 text-xs">
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="font-semibold">Location</h2>
                            <p className="text-gray-600">Windows needs your location for relevant content.</p>
                        </div>
                        <div className="w-10 h-6 bg-blue-600 rounded-full p-1 flex items-center"><div className="w-4 h-4 bg-white rounded-full ml-auto"></div></div>
                    </div>
                    <div className="flex justify-between items-center">
                         <div>
                            <h2 className="font-semibold">Find My Device</h2>
                            <p className="text-gray-600">Use your Microsoft account to find your device.</p>
                        </div>
                        <div className="w-10 h-6 bg-blue-600 rounded-full p-1 flex items-center"><div className="w-4 h-4 bg-white rounded-full ml-auto"></div></div>
                    </div>
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="font-semibold">Diagnostic data</h2>
                            <p className="text-gray-600">Send optional diagnostic data to Microsoft.</p>
                        </div>
                         <div className="w-10 h-6 bg-gray-300 rounded-full p-1 flex items-center"><div className="w-4 h-4 bg-white rounded-full"></div></div>
                    </div>
                </div>
                 <div className="flex justify-end mt-4">
                    <SetupButton onClick={() => setStep('connectWifi')} primary>Accept</SetupButton>
                </div>
            </div>
        );
    
    case 'connectWifi': {
        const handleConnect = () => {
            setIsConnected(true);
            setStep('ms365');
        };
        const handleSkip = () => {
            setIsConnected(false);
            setStep('ms365');
        };

        if (wifiPermissionState === 'pending') {
            return (
                <div className="w-full max-w-xs text-center">
                    <WifiIcon className="w-16 h-16 mx-auto text-blue-500 mb-4" />
                    <h1 className="text-2xl mb-2">Let's connect you</h1>
                    <p className="text-gray-600 text-sm mb-6">The simulator needs permission to generate and show Wi-Fi networks.</p>
                    <div className="flex justify-center space-x-4">
                        <SetupButton onClick={() => setWifiPermissionState('denied')}>Deny</SetupButton>
                        <SetupButton onClick={() => setWifiPermissionState('granted')} primary>Allow</SetupButton>
                    </div>
                </div>
            );
        }

        if (wifiPermissionState === 'denied') {
            return (
                <div className="w-full max-w-xs text-center">
                    <WifiOffIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h1 className="text-2xl font-semibold mb-2">Can't show Wi-Fi</h1>
                    <p className="text-gray-600 text-sm mb-6">You've denied permission. You can try again, or skip for now.</p>
                    <div className="flex justify-center space-x-4">
                        <SetupButton onClick={handleSkip}>Skip</SetupButton>
                        <SetupButton onClick={() => { setWifiPermissionState('pending'); setWifiNetworks([]); }} primary>Try Again</SetupButton>
                    </div>
                </div>
            );
        }

      if (isScanning) {
        return (
            <div className="text-center w-full max-w-lg">
                <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                <h1 className="text-xl">Scanning for networks...</h1>
            </div>
        );
      }

      return (
        <div className="w-full max-w-sm flex flex-col text-left">
            <div>
                <h1 className="text-2xl mb-2">Let's connect you to a network</h1>
                <p className="text-gray-600 text-xs mb-2">This will help you get updates and download apps.</p>
            </div>
            <div className="flex flex-col flex-grow">
                <div className="bg-white border border-gray-400 rounded-md h-32 overflow-y-auto flex-grow my-2">
                    {wifiNetworks.length > 0 ? wifiNetworks.map(net => (
                        <button key={net.name} onClick={() => setSelectedNetwork(net.name)}
                            className={`w-full text-left p-2 flex justify-between items-center border-b border-gray-200 last:border-b-0
                                ${selectedNetwork === net.name
                                ? 'bg-blue-600 text-white'
                                : 'hover:bg-blue-100/50'}`
                            }>
                            <div className="flex items-center space-x-2">
                                {net.security !== 'Open' && <LockIcon className={`w-3 h-3 ${selectedNetwork === net.name ? 'text-white' : 'text-gray-500'}`} />}
                                {net.security === 'Open' && <div className="w-3 h-3" />}
                                <span className="font-medium text-sm">{net.name}</span>
                            </div>
                            <SignalStrengthIcon level={net.strength} isSelected={selectedNetwork === net.name} />
                        </button>
                    )) : (
                        <div className="p-4 text-center text-gray-500 text-sm">No networks found. You can skip.</div>
                    )}
                </div>
                {selectedNetwork && (
                    <div className="mt-1">
                        <input type="password" placeholder={`Password`} className="w-full p-1.5 border border-gray-400 bg-white text-sm" value={wifiPassword} onChange={e => setWifiPassword(e.target.value)} autoFocus />
                    </div>
                )}
                <div className="flex justify-end space-x-2 mt-2">
                    <SetupButton onClick={handleSkip}>Skip</SetupButton>
                    <SetupButton onClick={handleConnect} primary disabled={!selectedNetwork}>Connect</SetupButton>
                </div>
            </div>
        </div>
      );
    }

    case 'ms365':
        if (!isConnected) {
            return (
                <div className="w-full max-w-xs text-center">
                    <WifiOffIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h1 className="text-2xl font-semibold mb-2">You need Wi-Fi.</h1>
                    <p className="text-gray-600 text-sm mb-6">An internet connection is required to check for Microsoft 365 offers.</p>
                    <div className="flex justify-center space-x-2">
                        <SetupButton onClick={() => setStep('installing')}>Cancel</SetupButton>
                        <SetupButton onClick={() => setStep('connectWifi')} primary>Connect</SetupButton>
                    </div>
                </div>
            );
        }
        return (
            <div className="w-full text-center">
                 <h1 className="text-2xl font-semibold mb-2">Enjoy Microsoft 365</h1>
                 <p className="text-gray-700 text-xs mb-4">Get the most out of Windows with a free trial.</p>
                 <div className="bg-white p-2 rounded-lg shadow-lg flex flex-col items-center text-center">
                     <img src="https://it.wustl.edu/app/uploads/2023/06/M365-Apps.png" alt="Microsoft 365 Apps" className="w-full max-w-xs mb-2 rounded-md"/>
                     <h2 className="text-lg font-bold">Word, Excel, & more</h2>
                 </div>
                <div className="flex justify-end space-x-2 mt-4">
                    <SetupButton onClick={() => setStep('installing')} className="bg-transparent text-blue-600 font-semibold !px-3">Decline</SetupButton>
                    <SetupButton onClick={() => setStep('installing')} primary>Try for free</SetupButton>
                </div>
            </div>
        );

      default:
        return null;
    }
  };

  const windowBgClass = 'bg-[#F0F0F0] text-black';
  const headerBgClass = 'bg-gray-200/80';

  return (
    <div 
        className="w-screen h-screen bg-cover bg-center p-4"
        style={{ backgroundImage: `url(${WALLPAPERS[0]})` }}
    >
        <div className="absolute inset-0 bg-black/10"></div>
        
        <div 
            className={`absolute flex flex-col rounded-lg shadow-2xl overflow-hidden transition-colors duration-500 ${windowBgClass}`}
            style={{
                top: `${position.y}px`,
                left: `${position.x}px`,
                width: `${size.width}px`,
                height: `${size.height}px`,
                minWidth: '320px',
                minHeight: '350px'
            }}
        >
            <header 
                className={`h-10 flex-shrink-0 flex items-center justify-between px-2 cursor-move ${headerBgClass}`}
                onMouseDown={handleDragStart}
            >
                <div className="flex items-center h-full">
                    <img 
                        src="https://i.imgur.com/qoOBWvR.png" 
                        alt="Windows Setup" 
                        className="h-full object-contain"
                    />
                </div>
                <div className="flex items-center">
                    <button className="w-10 h-8 flex items-center justify-center rounded-sm hover:bg-white/20" title="Close">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                            <path d="m0 0 10 10M10 0 0 10" stroke="currentColor" strokeWidth=".75"/>
                        </svg>
                    </button>
                </div>
            </header>

            <div className="flex-grow flex items-center justify-center text-center p-4 overflow-y-auto">
                <div className="relative w-full h-full flex items-center justify-center">
                    {renderStep()}
                </div>
            </div>

            <p className="absolute bottom-2 left-3 text-xs text-gray-500">© Microsoft</p>

            <div 
                className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
                onMouseDown={handleResizeStart}
            >
                <svg className="w-full h-full text-black/20 dark:text-white/20" fill="none" viewBox="0 0 12 12" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8 8l4 4" /></svg>
            </div>
        </div>
    </div>
  );
};

export default Setup;