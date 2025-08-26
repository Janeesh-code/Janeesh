import React from 'react';
import { APPS } from '../constants';
import ActivateWindows from './ActivateWindows';

interface DesktopProps {
  wallpaper: string;
  children: React.ReactNode;
  onOpenApp: (appId: string) => void;
  isActivated: boolean;
}

const Desktop: React.FC<DesktopProps> = ({ wallpaper, children, onOpenApp, isActivated }) => {
  return (
    <main
      className="flex-grow w-full h-full relative overflow-hidden cursor-default"
      style={{
        backgroundImage: `url(${wallpaper})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Desktop Icons */}
      <div className="absolute top-4 left-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-y-0.5">
        {APPS.filter(app => app.onDesktop).map(app => {
          const Icon = app.icon;
          const isPaintApp = app.id === 'paint';
          return (
            <div
              key={app.id}
              onDoubleClick={() => onOpenApp(app.id)}
              className="flex flex-col items-center justify-start w-24 h-24 text-white cursor-pointer group rounded-lg hover:bg-white/10 p-1"
              title={`Open ${app.title}`}
            >
              <div className="text-4xl">
                <Icon className={`${isPaintApp ? 'w-12 h-12' : 'w-10 h-10'} drop-shadow-lg`} />
              </div>
              <p className="mt-1 text-xs text-shadow text-center break-words leading-tight" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.9)' }}>
                {app.title}
              </p>
            </div>
          );
        })}
      </div>
      {children}
      {!isActivated && <ActivateWindows />}
    </main>
  );
};

export default Desktop;