import React, { useState } from 'react';
import type { WindowInstance as WI } from '../../types';
import { APPS } from '../../constants';

export interface WindowInstance extends WI {}

interface TaskManagerProps {
  windows: WindowInstance[];
  onEndTask: (id: string) => void;
  onFocus: (id: string) => void;
}

const TaskManagerApp: React.FC<TaskManagerProps> = ({ windows, onEndTask, onFocus }) => {
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  return (
    <div className="bg-gray-100 dark:bg-gray-800 h-full w-full flex flex-col text-gray-900 dark:text-white">
      <div className="flex-grow overflow-y-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-200/80 dark:bg-gray-900/50 sticky top-0">
            <tr>
              <th scope="col" className="px-4 py-2">Name</th>
              <th scope="col" className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {windows.map((win) => {
              const appDef = APPS.find(app => app.id === win.appId);
              const Icon = appDef?.icon || (() => null);
              return (
                <tr
                  key={win.id}
                  onClick={() => setSelectedTaskId(win.id)}
                  onDoubleClick={() => onFocus(win.id)}
                  className={`cursor-pointer ${selectedTaskId === win.id ? 'bg-blue-500/30' : 'hover:bg-gray-200/50 dark:hover:bg-gray-700/50'}`}
                >
                  <td className="px-4 py-1 font-medium flex items-center space-x-2">
                    <Icon className="w-5 h-5" />
                    <span>{win.title}</span>
                  </td>
                  <td className="px-4 py-1">Running</td>
                </tr>
              );
            })}
             {windows.length === 0 && (
                <tr><td colSpan={2} className="text-center p-8 text-gray-500">No running apps.</td></tr>
             )}
          </tbody>
        </table>
      </div>
      <div className="p-2 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-end">
        <button
          onClick={() => selectedTaskId && onEndTask(selectedTaskId)}
          disabled={!selectedTaskId}
          className="px-6 py-1.5 text-sm rounded-sm bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          End task
        </button>
      </div>
    </div>
  );
};

export default TaskManagerApp;
