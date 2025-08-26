import React, { useState, useRef, useEffect, useCallback } from 'react';

interface Line {
  type: 'input' | 'output';
  text: string;
}

interface InstallationCmdProps {
    onClose: () => void;
    onBypass: () => void;
    onRestart: () => void;
}

const InstallationCmd: React.FC<InstallationCmdProps> = ({ onClose, onBypass, onRestart }) => {
  const [lines, setLines] = useState<Line[]>([
    { type: 'output', text: "Microsoft Windows [Version 12.0.23456]\n(c) Microsoft Corporation. All rights reserved." }
  ]);
  const [input, setInput] = useState('');
  const endOfTerminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const cmdRef = useRef<HTMLDivElement>(null);

  // --- Draggability ---
  const [position, setPosition] = useState({ x: window.innerWidth / 2 - 350, y: window.innerHeight / 2 - 250 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  const handleDragStart = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    e.preventDefault();
  }, [position.x, position.y]);
  
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragOffset.current.x,
        y: e.clientY - dragOffset.current.y
      });
    }
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);
  
  useEffect(() => {
    if (isDragging) {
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
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // --- Terminal Logic ---
  useEffect(() => {
    endOfTerminalRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [lines]);
  
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const command = input.trim();
    const newLines: Line[] = [...lines, { type: 'input', text: command }];
    setInput('');
    
    const lowerCmd = command.toLowerCase();

    if (lowerCmd === 'oobe/bypass/all') {
        newLines.push({ type: 'output', text: 'Bypassing Out-Of-Box Experience...\nThis will take you directly to the desktop.' });
        setLines(newLines);
        setTimeout(() => {
            onBypass();
            onClose();
        }, 1000);
        return;
    }
    
    if (lowerCmd === '%windir%\\system32\\sysprep\\sysprep.exe') {
        newLines.push({ type: 'output', text: 'Restarting setup preparation tool...\nThe system will now restart the setup process.' });
        setLines(newLines);
        setTimeout(() => {
            onRestart();
            onClose();
        }, 1000);
        return;
    }
    
    newLines.push({ type: 'output', text: `'${command.split(' ')[0]}' is not recognized as an internal or external command, operable program or batch file.` });
    setLines(newLines);
  };

  return (
    <div
      ref={cmdRef}
      className="absolute bg-black text-white font-mono text-sm flex flex-col border border-gray-500 shadow-2xl z-50"
      style={{
        width: '700px',
        height: '500px',
        top: `${position.y}px`,
        left: `${position.x}px`,
      }}
    >
        <div 
            className="h-7 bg-gray-800 flex items-center justify-between px-2 cursor-move"
            onMouseDown={handleDragStart}
        >
            <span className="text-xs">Administrator: Command Prompt</span>
            <button onClick={onClose} className="w-6 h-6 flex items-center justify-center bg-red-500 hover:bg-red-600">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg"><path d="m0 0 10 10M10 0 0 10" stroke="currentColor" strokeWidth="1.5"/></svg>
            </button>
        </div>
      <div className="flex-grow overflow-y-auto p-2" onClick={() => inputRef.current?.focus()}>
        {lines.map((line, index) => (
          <div key={index}>
            {line.type === 'input' ? (
              <div className="flex">
                <span className="text-white">C:\\Windows\\System32&gt;</span>
                <p className="flex-1 ml-2 whitespace-pre-wrap">{line.text}</p>
              </div>
            ) : (
                <p className="text-white whitespace-pre-wrap">{line.text}</p>
            )}
          </div>
        ))}
        <div ref={endOfTerminalRef} />
      </div>
      <form onSubmit={handleFormSubmit} className="flex items-center mt-auto p-2">
        <span className="text-white">C:\\Windows\\System32&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent border-none text-white w-full focus:outline-none ml-2"
          autoComplete="off"
          spellCheck="false"
        />
      </form>
    </div>
  );
};

export default InstallationCmd;
