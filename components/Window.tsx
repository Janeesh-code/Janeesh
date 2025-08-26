import React, { useState, useRef, useCallback, MouseEvent as ReactMouseEvent } from 'react';
import { APPS } from '../constants';

interface WindowProps {
  id: string;
  appId: string;
  title: string;
  children: React.ReactNode;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onMinimize: (id: string) => void;
  onPositionChange: (id: string, pos: { x: number, y: number }) => void;
  onSizeChange: (id: string, size: { width: number, height: number }) => void;
}

const Window: React.FC<WindowProps> = ({
  id, appId, title, children, position, size, zIndex, onClose, onFocus, onMinimize, onPositionChange, onSizeChange
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  const appDef = APPS.find(app => app.id === appId);
  const Icon = appDef ? appDef.icon : () => null;

  const handleDragStart = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.window-control-button')) {
        return;
    }
    onFocus(id);
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    e.preventDefault();
  }, [id, onFocus, position.x, position.y]);
  
  const handleResizeStart = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    onFocus(id);
    setIsResizing(true);
  }, [id, onFocus]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      onPositionChange(id, {
        x: e.clientX - dragOffset.current.x,
        y: e.clientY - dragOffset.current.y
      });
    }
    if (isResizing) {
        onSizeChange(id, {
            width: Math.max(300, e.clientX - position.x),
            height: Math.max(200, e.clientY - position.y)
        });
    }
  }, [isDragging, isResizing, id, position.x, position.y, onPositionChange, onSizeChange]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
  }, []);
  
  React.useEffect(() => {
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

  return (
    <div
      className="absolute bg-gray-100 dark:bg-gray-800 rounded-lg shadow-2xl flex flex-col border border-black/10 dark:border-white/10"
      style={{
        top: `${position.y}px`,
        left: `${position.x}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex,
        minWidth: '300px',
        minHeight: '200px'
      }}
      onMouseDown={() => onFocus(id)}
    >
      <div
        className="h-10 rounded-t-lg flex items-center justify-between px-1 text-gray-900 dark:text-white cursor-move"
        onMouseDown={handleDragStart}
      >
        <div className="flex items-center space-x-2 pl-2">
            <Icon className="w-5 h-5" />
            <span className="text-sm font-semibold truncate">{title}</span>
        </div>
        <div className="flex items-center space-x-1">
          <button onClick={() => onMinimize(id)} className="window-control-button w-10 h-8 flex items-center justify-center rounded-sm hover:bg-black/10 dark:hover:bg-white/10"><svg className="w-3 h-3" fill="none" viewBox="0 0 10 1" xmlns="http://www.w3.org/2000/svg"><path d="M0 .5h10" stroke="currentColor" strokeWidth=".5"/></svg></button>
          <button className="window-control-button w-10 h-8 flex items-center justify-center rounded-sm hover:bg-black/10 dark:hover:bg-white/10"><svg className="w-3 h-3" fill="none" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg"><path d="M0 0v10h10V0H0zm.7.7h8.6v8.6H.7V.7z" stroke="currentColor" strokeWidth=".5"/></svg></button>
          <button onClick={() => onClose(id)} className="window-control-button w-10 h-8 flex items-center justify-center rounded-sm hover:bg-red-500 hover:text-white"><svg className="w-3 h-3" fill="none" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg"><path d="m0 0 10 10M10 0 0 10" stroke="currentColor" strokeWidth=".5"/></svg></button>
        </div>
      </div>
      <div className="flex-grow p-0 overflow-auto bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-b-lg">
          {children}
      </div>
      <div 
        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
        onMouseDown={handleResizeStart}
      >
        <svg className="w-full h-full text-black/20 dark:text-white/20" fill="none" viewBox="0 0 12 12" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8 8l4 4" /></svg>
      </div>
    </div>
  );
};

export default Window;