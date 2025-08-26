import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { DownloadItem } from '../types';

interface DownloadsContextType {
  downloads: DownloadItem[];
  startDownload: (url: string) => void;
  clearDownloads: () => void;
}

export const DownloadsContext = createContext<DownloadsContextType | undefined>(undefined);

const getFileNameFromUrl = (url: string): string => {
  try {
    const path = new URL(url).pathname;
    const parts = path.split('/');
    const fileName = parts.pop();
    // Return a default name if the extracted name is empty or just a slash
    return (fileName && fileName.length > 0) ? fileName : `download-${Date.now()}`;
  } catch (e) {
    // Generate a unique name if URL parsing fails
    return `download-${Date.now()}`;
  }
};


export const DownloadsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);

  const startDownload = useCallback((url: string) => {
    if (!url.trim() || downloads.some(d => d.url === url && d.status !== 'failed')) return;

    const id = `download-${Date.now()}`;
    const fileName = getFileNameFromUrl(url);
    // Random size between 100KB and 50MB
    const size = Math.floor(Math.random() * (50 * 1024 * 1024)) + (100 * 1024);

    const newDownload: DownloadItem = {
      id,
      url,
      fileName,
      size,
      progress: 0,
      status: 'downloading',
      timestamp: new Date(),
    };

    setDownloads(prev => [newDownload, ...prev]);
    
    // Simulate download progress
    const interval = setInterval(() => {
      setDownloads(prev =>
        prev.map(d => {
          if (d.id === id && d.status === 'downloading') {
            const newProgress = d.progress + Math.random() * 15;
            if (newProgress >= 100) {
              clearInterval(interval);
              return { ...d, progress: 100, status: 'completed' };
            }
            return { ...d, progress: newProgress };
          }
          return d;
        })
      );
    }, 300);

  }, [downloads]);
  
  const clearDownloads = useCallback(() => {
      setDownloads([]);
  }, []);

  return (
    <DownloadsContext.Provider value={{ downloads, startDownload, clearDownloads }}>
      {children}
    </DownloadsContext.Provider>
  );
};

export const useDownloads = (): DownloadsContextType => {
  const context = useContext(DownloadsContext);
  if (!context) {
    throw new Error('useDownloads must be used within a DownloadsProvider');
  }
  return context;
};
