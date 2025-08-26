import React, { useState, useRef, useEffect } from 'react';
import { runCommandInTerminal } from '../../services/geminiService';

interface Line {
  type: 'input' | 'output';
  text: string;
}

const CmdApp: React.FC = () => {
  const [lines, setLines] = useState<Line[]>([
    { type: 'output', text: "Microsoft Windows [Version 12.0.23456.1000]\n(c) Microsoft Corporation. All rights reserved." }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const endOfTerminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endOfTerminalRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);
  
  useEffect(() => {
    inputRef.current?.focus();
  }, [isProcessing]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const command = input.trim();
    const newLines: Line[] = [...lines, { type: 'input', text: command }];
    setLines(newLines);
    setInput('');
    
    if (command.toLowerCase() === 'cls') {
      setLines([]);
      return;
    }
    
    setIsProcessing(true);
    try {
      const output = await runCommandInTerminal(command);
      setLines(prev => [...prev, { type: 'output', text: output }]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setLines(prev => [...prev, { type: 'output', text: `Error: ${errorMessage}` }]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-black text-white font-mono text-sm h-full w-full flex flex-col p-2" onClick={() => inputRef.current?.focus()}>
      <div className="flex-grow overflow-y-auto">
        {lines.map((line, index) => (
          <div key={index}>
            {line.type === 'input' ? (
              <div className="flex">
                <span className="text-white">C:\Users\User&gt;</span>
                <p className="flex-1 ml-2 whitespace-pre-wrap">{line.text}</p>
              </div>
            ) : (
                <p className="text-white whitespace-pre-wrap">{line.text}</p>
            )}
          </div>
        ))}
         {isProcessing && <div className="text-gray-400 h-5">Processing...</div>}
        <div ref={endOfTerminalRef} />
      </div>
      <form onSubmit={handleFormSubmit} className="flex items-center mt-1">
        <span className="text-white">C:\Users\User&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          className="bg-transparent border-none text-white w-full focus:outline-none ml-2"
          disabled={isProcessing}
          autoComplete="off"
        />
      </form>
    </div>
  );
};

export default CmdApp;