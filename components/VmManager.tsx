import React, { useState, useEffect, useCallback } from 'react';
import type { SetupStep, SetupState, WindowInstance, OsState, VM } from '../types';
import OS from './OS';
import { DownloadsProvider } from '../contexts/DownloadsContext';
import { SystemSettingsProvider } from '../contexts/SystemSettingsContext';
import { WALLPAPERS } from '../constants';
import AddVmButton from './AddVmButton';

const initialSetupState: SetupState = {
  country: 'United States',
  language: 'English (United States)',
  keyboard: 'US',
  pcName: '',
  pin: '',
  windowsEdition: 'Windows 12 Pro',
};

const initialOsState: OsState = {
  setupStep: 'preSetup',
  setupState: initialSetupState,
  windows: [],
  wallpaper: WALLPAPERS[0],
  isLocked: false,
  isBooting: false,
  isActivated: false,
};

// This component was formerly App.tsx
const VmManager: React.FC = () => {
  const [vms, setVms] = useState<VM[]>([]);
  const [activeVmId, setActiveVmId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{ vmId: string; x: number; y: number } | null>(null);

  // Load VMs from localStorage on mount
  useEffect(() => {
    try {
      const savedVms = localStorage.getItem('windows12_vms');
      if (savedVms) {
        setVms(JSON.parse(savedVms));
      }
    } catch (error) {
      console.error("Failed to load VMs from localStorage", error);
    }
  }, []);

  // Save VMs to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('windows12_vms', JSON.stringify(vms));
    } catch (error) {
      console.error("Failed to save VMs to localStorage", error);
    }
  }, [vms]);

  const handleAddVm = () => {
    const newVm: VM = {
      id: `vm-${Date.now()}`,
      name: `Windows 12 VM ${vms.length + 1}`,
      state: JSON.parse(JSON.stringify(initialOsState)), // Deep copy
    };
    setVms(prev => [...prev, newVm]);
  };

  const handleVmDoubleClick = (e: React.MouseEvent, vmId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ vmId, x: e.clientX, y: e.clientY });
  };
  
  const handleRunVm = (vmId: string) => {
    const vmToRun = vms.find(vm => vm.id === vmId);
    if (vmToRun) {
        // If setup is complete, we want to boot, not go back to setup.
        if (vmToRun.state.setupStep === 'desktop') {
            const bootingState = {
                ...vmToRun.state,
                isBooting: true,
                // The OS component will handle turning off booting after a timeout
            };
            updateVmState(vmId, bootingState);
        }
    }
    setActiveVmId(vmId);
    setContextMenu(null);
  };
  
  const handleDeleteVm = (vmId: string) => {
    if (window.confirm("Are you sure you want to delete this VM? This action cannot be undone.")) {
        setVms(prev => prev.filter(vm => vm.id !== vmId));
        if (activeVmId === vmId) {
            setActiveVmId(null);
        }
    }
    setContextMenu(null);
  };

  const handleShutdownVm = () => {
    setActiveVmId(null);
  };

  const updateVmState = useCallback((vmId: string, updater: React.SetStateAction<OsState>) => {
    setVms(currentVms => currentVms.map(vm => {
      if (vm.id === vmId) {
        const newState = typeof updater === 'function' ? updater(vm.state) : updater;
        return { ...vm, state: newState };
      }
      return vm;
    }));
  }, []);

  const activeVm = vms.find(vm => vm.id === activeVmId);

  if (activeVm) {
    // If a VM is active, render the OS in a "VM window"
    return (
      <div className="w-screen h-screen bg-gray-700 p-8 flex items-center justify-center">
        <div className="w-full h-full bg-black rounded-lg shadow-2xl flex flex-col">
            <header className="bg-gray-800 text-white p-2 flex justify-between items-center rounded-t-lg flex-shrink-0">
                <h2 className="font-semibold">{activeVm.name} - VM</h2>
                <button onClick={handleShutdownVm} className="bg-red-500 hover:bg-red-600 px-3 py-1 text-xs rounded">Shutdown</button>
            </header>
            <div className="flex-grow relative">
                <SystemSettingsProvider>
                    <DownloadsProvider>
                        <OS
                        key={activeVm.id}
                        osState={activeVm.state}
                        setOsState={(updater) => updateVmState(activeVm.id, updater)}
                        />
                    </DownloadsProvider>
                </SystemSettingsProvider>
            </div>
        </div>
      </div>
    );
  }

  // Render the VM Manager UI
  return (
    <div className="w-screen h-screen bg-blue-700 flex items-center justify-center p-8" onClick={() => setContextMenu(null)}>
      <div className="w-11/12 h-full max-w-7xl bg-gray-100 rounded-lg shadow-2xl flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-200 border-r border-gray-300 flex flex-col p-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">VM Manager</h1>
          <AddVmButton onAddWindows12={handleAddVm} />
          <div className="flex-grow overflow-y-auto pr-2">
            {vms.map(vm => (
              <div
                key={vm.id}
                onDoubleClick={(e) => handleVmDoubleClick(e, vm.id)}
                className="p-3 mb-2 bg-white rounded-md cursor-pointer hover:bg-blue-100 shadow"
              >
                <p className="font-semibold text-gray-900">{vm.name}</p>
                <p className="text-xs text-gray-500">
                    Status: {activeVmId === vm.id ? 'Running' : 'Off'} | 
                    State: {vm.state.setupStep === 'desktop' ? 'Installed' : 'Setup required'}
                </p>
              </div>
            ))}
             {vms.length === 0 && <p className="text-sm text-gray-500 text-center mt-4">No virtual machines found. Click "ADD VM" to create one.</p>}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-grow bg-white flex flex-col items-center justify-center p-8">
          <svg className="w-24 h-24 text-gray-300 mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.025 4.002H4v7.025h7.025V4.002zM20 4v7.025h-7.025V4H20zM4 20v-7.025h7.025V20H4zm16-7.025V20h-7.025v-7.025H20z" />
          </svg>
          <h2 className="text-3xl font-light text-gray-800">Welcome to Windows 12 Simulator</h2>
          <p className="text-gray-500 mt-2">Add a new VM and double-click to run it.</p>
        </main>
      </div>

      {contextMenu && (
        <div
          className="absolute bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-50 border border-gray-200 dark:border-gray-700"
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={() => handleRunVm(contextMenu.vmId)} className="block w-full text-left px-4 py-2 text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
            Run VM
          </button>
          <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
          <button onClick={() => handleDeleteVm(contextMenu.vmId)} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
            Delete VM
          </button>
        </div>
      )}
    </div>
  );
};

export default VmManager;