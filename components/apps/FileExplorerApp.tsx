import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useDownloads } from '../../contexts/DownloadsContext';
import type { FileSystemNode } from '../../types';
import { HomeIcon, GalleryIcon, NetworkIcon, ThisPcIcon } from '../../icons';

// --- ICONS (local to File Explorer) ---
const FolderIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="#FFD76A" xmlns="http://www.w3.org/2000/svg"><path d="M10 4H4c-1.11 0-2 .9-2 2v12c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>;
const PinnedIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 16 16" fill="currentColor"><path d="m9.75 2.5.65.65-3.1 3.1 2.5 2.5 3.1-3.1.65.65v3.4c0 1.25-1.03 2.25-2.25 2.25h-5c-1.25 0-2.25-1-2.25-2.25V4.75C2.5 3.5 3.5 2.5 4.75 2.5h5Z"/></svg>;
const FileIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" fill="#E8E8E8"/></svg>;
const DriveIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zm0 2v4h12V4H6zm0 6v4h12v-4H6zm0 6v4h12v-4H6z" fill="#A7A7A7"/></svg>;
const DownloadsIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" fill="#3B7ADF"/></svg>;
const DocumentsIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 14h-8v-2h8v2zm0-4h-8v-2h8v2zm-3-4V3.5L18.5 9H13z" fill="#3B7ADF"/></svg>;
const DesktopIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M21 16H3V4h18v12zm-2-10H5v8h14V6zM1 18v-2h22v2H1z" fill="#3B7ADF"/></svg>;
const MusicIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" fill="#FF7043"/></svg>;
const VideosIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" fill="#9C27B0"/></svg>;
const PicturesIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" fill="#00BCD4"/></svg>;
const PasteIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M19 2h-4.18C14.4.84 13.3 0 12 0s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm7 18H5V4h2v3h10V4h2v16z"/></svg>;
const DuplicateIcon: React.FC<{className?: string}> = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20"><path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2-2H9a2 2 0 01-2-2V9z"></path><path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h6a2 2 0 00-2-2H5z"></path></svg>;

// --- MOCK FILE SYSTEM (Initial State) ---
const MOCK_SYSTEM: FileSystemNode = {
  id: 'root', name: 'root', type: 'folder', children: [
    { id: 'desktop', name: 'Desktop', type: 'folder', icon: DesktopIcon, meta: { isPinned: true, dateModified: '2024-07-29T12:00:00Z' }, children: [
      { id: 'd-file-1', name: 'Project Brief.docx', type: 'file', meta: { size: '128 KB', dateModified: '2024-07-29T12:00:00Z' } },
    ]},
    { id: 'downloads', name: 'Downloads', type: 'folder', icon: DownloadsIcon, meta: { isPinned: true, dateModified: '2024-07-29T12:00:00Z' }, children: []},
    { id: 'documents', name: 'Documents', type: 'folder', icon: DocumentsIcon, meta: { isPinned: true, dateModified: '2024-07-29T12:00:00Z' }, children: []},
    { id: 'pictures', name: 'Pictures', type: 'folder', icon: PicturesIcon, meta: { isPinned: true, dateModified: '2024-07-29T12:00:00Z' }, children: [
       { id: 'p-folder-1', name: 'Screenshots', type: 'folder', meta: { dateModified: '2024-07-29T12:00:00Z' }, children: [
          { id: 'p-file-1', name: 'Screenshot 2024-07-29.png', type: 'file', meta: { size: '1.2 MB', dateModified: '2024-07-29T12:01:00Z' } },
       ]},
    ]},
    { id: 'music', name: 'Music', type: 'folder', icon: MusicIcon, meta: { isPinned: true, dateModified: '2024-07-29T12:00:00Z' }, children: []},
    { id: 'videos', name: 'Videos', type: 'folder', icon: VideosIcon, meta: { isPinned: true, dateModified: '2024-07-29T12:00:00Z' }, children: [
      { id: 'v-folder-1', name: 'Captures', type: 'folder', meta: { dateModified: '2024-07-29T12:00:00Z' }, children: [] },
      { id: 'v-folder-2', name: 'Screen Recordings', type: 'folder', meta: { dateModified: '2024-07-29T12:00:00Z' }, children: [] },
    ]},
    { id: 'this-pc', name: 'This PC', type: 'folder', icon: ThisPcIcon, meta: { dateModified: '2024-07-29T12:00:00Z' }, children: [
      { id: 'drive-c', name: 'Local Disk (C:)', type: 'drive', icon: DriveIcon, meta: { totalSize: '237 GB', freeSpace: '55.2 GB', dateModified: '2024-07-29T12:00:00Z' } },
      { id: 'drive-d', name: 'Local Disk (D:)', type: 'drive', icon: DriveIcon, meta: { totalSize: '561 MB', freeSpace: '135 MB', dateModified: '2024-07-29T12:00:00Z' } },
    ]},
    { id: 'network', name: 'Network', type: 'folder', icon: NetworkIcon, meta: { dateModified: '2024-07-29T12:00:00Z' }, children: [] },
    { id: 'gallery', name: 'Gallery', type: 'folder', icon: GalleryIcon, meta: { dateModified: '2024-07-29T12:00:00Z' }, children: []},
  ]
};

// --- HELPER FUNCTIONS & COMPONENTS ---

function deepClone<T>(obj: T, seen = new WeakMap()): T {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  if (seen.has(obj)) {
    return seen.get(obj);
  }
  if (obj instanceof Date) {
    const dateCopy = new Date(obj.getTime());
    seen.set(obj, dateCopy);
    return dateCopy as any;
  }
  if (Array.isArray(obj)) {
    const arrayCopy = [] as any[];
    seen.set(obj, arrayCopy);
    for (const item of obj) {
      arrayCopy.push(deepClone(item, seen));
    }
    return arrayCopy as any;
  }
  if (obj.constructor !== Object && typeof obj.constructor !== 'undefined') {
    return obj;
  }
  const objCopy = {} as { [key: string]: any };
  seen.set(obj, objCopy);
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      objCopy[key] = deepClone((obj as any)[key], seen);
    }
  }
  return objCopy as T;
}

function formatBytes(bytes: number, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

function getDateGroup(date: Date) {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    if (date > lastWeek) return 'Earlier this week';
    return 'A long time ago';
};

interface ToolbarButtonProps {
    icon: React.FC<{className?:string}>; 
    label?: string; 
    hasDropdown?: boolean; 
    disabled?: boolean; 
    onClick?: (e: React.MouseEvent) => void;
}

function ToolbarButton({ icon: Icon, label, hasDropdown, disabled, onClick }: ToolbarButtonProps) {
    return (
        <button onClick={onClick} disabled={disabled} className="flex items-center space-x-2 px-2 py-1 rounded-md hover:bg-black/10 dark:hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900 dark:text-white">
            <Icon className="w-5 h-5" />
            {label && <span className="text-sm">{label}</span>}
            {hasDropdown && <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>}
        </button>
    );
}

interface DriveItemProps {
    node: FileSystemNode; 
    onNavigate: () => void; 
    selected: boolean; 
    onSelect: () => void;
}

function DriveItem({ node, onNavigate, selected, onSelect }: DriveItemProps) {
    const { totalSize = '0 GB', freeSpace = '0 GB' } = node.meta || {};
    const total = parseFloat(totalSize);
    const free = parseFloat(freeSpace);
    const used = total - free;
    const percentage = total > 0 ? (used / total) * 100 : 0;

    return (
        <div onClick={onSelect} onDoubleClick={onNavigate} className={`p-2 flex items-center space-x-4 cursor-pointer rounded-lg ${selected ? 'bg-blue-500/20' : 'hover:bg-blue-500/10 dark:hover:bg-blue-400/10'}`}>
            <DriveIcon className="w-12 h-12 text-gray-500 dark:text-gray-400" />
            <div className="flex-grow">
                <p className="font-semibold">{node.name}</p>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5 my-1">
                    <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{freeSpace} free of {totalSize}</p>
            </div>
        </div>
    );
};

// --- VIEWS ---

interface HomeViewProps {
    fileSystem: FileSystemNode;
    onNavigate: (path: string[]) => void;
}
function HomeView({ fileSystem, onNavigate }: HomeViewProps) {
    const quickAccessItems = useMemo(() => fileSystem.children?.filter(c => c.meta?.isPinned) || [], [fileSystem]);
    const recentFiles: FileSystemNode[] = useMemo(() => [
        { id: 'recent-1', name: 'Project Brief.docx', type: 'file', meta: { dateModified: new Date(Date.now() - 3600000).toISOString(), path: 'Desktop'} },
    ], []);

    return (
        <div className="p-4 space-y-6">
            <div>
                <h2 className="text-lg font-semibold mb-2">Quick access</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {quickAccessItems.map(item => {
                        const Icon = item.icon || FolderIcon;
                        return (
                             <div key={item.id} onDoubleClick={() => onNavigate([item.name])} className="flex items-center p-2 space-x-3 cursor-pointer hover:bg-blue-500/10 dark:hover:bg-blue-400/10 rounded-lg">
                                <Icon className="w-10 h-10" />
                                <div>
                                    <p className="font-semibold text-sm">{item.name}</p>
                                    <p className="text-xs text-gray-500">Stored locally</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            <div>
                <h2 className="text-lg font-semibold mb-2">Recent</h2>
                <div className="text-sm">
                    {recentFiles.map(item => (
                         <div key={item.id} className="flex items-center p-2 -mx-2 hover:bg-blue-500/10 dark:hover:bg-blue-400/10 rounded-lg cursor-pointer">
                            <FileIcon className="w-8 h-8 mr-3 text-gray-400" />
                            <div className="flex-grow">
                                <p className="font-medium">{item.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{item.meta?.path}</p>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(item.meta?.dateModified || 0).toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

interface FolderViewProps {
    node: FileSystemNode; 
    onNavigateToChild: (name: string) => void;
    selectedItemId: string | null;
    onSelectItem: (id: string) => void;
    renamingId: string | null;
    onCommitRename: (id: string, newName: string) => void;
    onStartRename: (id: string) => void;
    clipboard: { node: FileSystemNode; operation: 'copy' | 'cut' } | null;
}
function FolderView({ node, onNavigateToChild, selectedItemId, onSelectItem, renamingId, onCommitRename, onStartRename, clipboard }: FolderViewProps) {
    const { downloads } = useDownloads();
    
    const items = useMemo(() => {
        if (node.name !== 'Downloads') {
            return node.children || [];
        }
        const completedDownloads = downloads
            .filter(d => d.status === 'completed')
            .map(d => ({
                id: d.id, name: d.fileName, type: 'file', icon: FileIcon,
                meta: { size: formatBytes(d.size), dateModified: d.timestamp.toISOString() }
            } as FileSystemNode));
        return [...(node.children || []), ...completedDownloads]
            .sort((a, b) => new Date(b.meta?.dateModified || 0).getTime() - new Date(a.meta?.dateModified || 0).getTime());
    }, [node, downloads]);
    
    const groupedItems = useMemo(() => {
        if (node.name !== 'Downloads') return { 'All Files': items };
        return items.reduce((groups, item) => {
            const groupName = getDateGroup(new Date(item.meta?.dateModified || 0));
            if (!groups[groupName]) {
                groups[groupName] = [];
            }
            groups[groupName].push(item);
            return groups;
        }, {} as Record<string, FileSystemNode[]>);
    }, [items, node.name]);

    if (!items.length && node.name === 'Network') {
         return <div className="p-4 bg-yellow-100/50 text-yellow-800 dark:text-yellow-200 border-b border-gray-200 dark:border-gray-700">Network discovery and file sharing are turned off. Network computers and devices are not visible. Click to change...</div>
    }

    return (
        <div className="overflow-y-auto h-full" onClick={() => onSelectItem('')}>
        {Object.entries(groupedItems).map(([groupName, groupItems]) => (
            <div key={groupName}>
                {node.name === 'Downloads' && <h3 className="px-4 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400">{groupName}</h3>}
                 <table className="w-full text-sm text-left">
                    {groupName === 'All Files' && (
                     <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700/30 sticky top-0 z-10">
                      <tr>
                        <th scope="col" className="px-4 py-2 font-medium">Name</th>
                        <th scope="col" className="px-4 py-2 font-medium">Date modified</th>
                        <th scope="col" className="px-4 py-2 font-medium">Type</th>
                        <th scope="col" className="px-4 py-2 font-medium">Size</th>
                      </tr>
                    </thead>
                    )}
                    <tbody>
                      {groupItems.map((item) => {
                          const Icon = item.icon || (item.type === 'folder' ? FolderIcon : FileIcon);
                          const isSelected = selectedItemId === item.id;
                          const isCut = clipboard?.operation === 'cut' && clipboard.node.id === item.id;

                          return (
                            <tr key={item.id} 
                                onClick={(e) => { e.stopPropagation(); onSelectItem(item.id); }}
                                onDoubleClick={() => item.type === 'folder' ? onNavigateToChild(item.name) : onStartRename(item.id)}
                                className={`border-b border-gray-200/50 dark:border-gray-700/50 cursor-pointer ${isSelected ? 'bg-blue-500/20' : 'hover:bg-blue-500/10 dark:hover:bg-blue-400/10'}`}
                            >
                              <td className={`px-4 py-1.5 font-medium flex items-center ${isCut ? 'opacity-50' : ''}`}>
                                <Icon className="w-5 h-5 mr-3" />
                                {renamingId === item.id ? (
                                    <input 
                                        type="text" 
                                        defaultValue={item.name} 
                                        autoFocus
                                        onBlur={(e) => onCommitRename(item.id, e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
                                        onClick={e => e.stopPropagation()}
                                        className="bg-inherit border border-blue-500 rounded-sm px-1 -ml-1 w-full text-gray-900 dark:text-white"
                                    />
                                ) : (
                                    item.name
                                )}
                              </td>
                              <td className="px-4 py-1.5 text-gray-600 dark:text-gray-400">{new Date(item.meta?.dateModified || 0).toLocaleString()}</td>
                              <td className="px-4 py-1.5 text-gray-600 dark:text-gray-400">{item.type === 'folder' ? 'File folder' : 'File'}</td>
                              <td className="px-4 py-1.5 text-gray-600 dark:text-gray-400">{item.meta?.size}</td>
                            </tr>
                          );
                      })}
                    </tbody>
                </table>
            </div>
        ))}
        {items.length === 0 && (
            <div className="text-center p-10 text-gray-500">This folder is empty.</div>
        )}
        </div>
    );
};

interface ThisPCViewProps {
    node: FileSystemNode; 
    onNavigate: (name: string) => void; 
    selectedItemId: string | null; 
    onSelectItem: (id: string) => void;
}

function ThisPCView({ node, onNavigate, selectedItemId, onSelectItem }: ThisPCViewProps) {
    return (
        <div className="p-4" onClick={() => onSelectItem('')}>
            <h2 className="text-lg font-semibold mb-2">Devices and drives ({node.children?.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {node.children?.map(item => (
                    <DriveItem key={item.id} node={item} onNavigate={() => onNavigate(item.name)} selected={selectedItemId === item.id} onSelect={() => onSelectItem(item.id)} />
                ))}
            </div>
        </div>
    );
};


// --- MAIN COMPONENT ---
const FileExplorerApp: React.FC = () => {
    const [fileSystem, setFileSystem] = useState<FileSystemNode>(MOCK_SYSTEM);
    const [path, setPath] = useState<string[]>(['Home']);
    const [history, setHistory] = useState<string[][]>([['Home']]);
    const [historyIndex, setHistoryIndex] = useState(0);
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
    const [renamingId, setRenamingId] = useState<string | null>(null);
    const [clipboard, setClipboard] = useState<{ node: FileSystemNode; operation: 'copy' | 'cut' } | null>(null);
    const [showNewDropdown, setShowNewDropdown] = useState(false);
    
    const findNodeByPath = useCallback((searchPath: string[], system: FileSystemNode): FileSystemNode | undefined => {
      if (searchPath[0] === 'Home' || searchPath.length === 0) return undefined;
      let currentNode: FileSystemNode | undefined = system;
      for (const part of searchPath) {
        currentNode = currentNode?.children?.find(c => c.name === part);
        if (!currentNode) return undefined;
      }
      return currentNode;
    }, []);
    
    const findNodeAndParent = useCallback((id: string, node: FileSystemNode, parent: FileSystemNode | null = null): { node: FileSystemNode; parent: FileSystemNode | null } | null => {
        if (node.id === id) return { node, parent };
        if (node.children) {
            for (const child of node.children) {
                const found = findNodeAndParent(id, child, node);
                if (found) return found;
            }
        }
        return null;
    }, []);
    
    const updateFileSystem = (updateFn: (fs: FileSystemNode) => void) => {
        setFileSystem(currentFs => {
            const newFs = deepClone(currentFs);
            updateFn(newFs);
            return newFs;
        });
    };

    const navigate = useCallback((newPath: string[], type: 'new' | 'history') => {
        if (type === 'new') {
            const currentPathString = JSON.stringify(history[historyIndex]);
            if (JSON.stringify(newPath) === currentPathString) return;
            const newHistory = history.slice(0, historyIndex + 1);
            newHistory.push(newPath);
            setHistory(newHistory);
            setHistoryIndex(newHistory.length - 1);
        }
        setPath(newPath);
        setSelectedItemId(null);
        setRenamingId(null);
    }, [history, historyIndex]);
    
    const goBack = useCallback(() => { if (historyIndex > 0) { const newIndex = historyIndex - 1; setHistoryIndex(newIndex); navigate(history[newIndex], 'history'); } }, [history, historyIndex, navigate]);
    const goForward = useCallback(() => { if (historyIndex < history.length - 1) { const newIndex = historyIndex + 1; setHistoryIndex(newIndex); navigate(history[newIndex], 'history'); } }, [history, historyIndex, navigate]);
    const goUp = useCallback(() => { if (path.length > 1) { navigate(path.slice(0, -1), 'new'); } else if (path.length === 1 && path[0] !== 'Home') { navigate(['Home'], 'new'); } }, [path, navigate]);
    const navigateTo = useCallback((newPath: string[]) => { navigate(newPath, 'new'); }, [navigate]);
    const navigateToChild = useCallback((childName: string) => { if (path[0] === 'Home') { navigate([childName], 'new'); } else { navigate([...path, childName], 'new'); } }, [path, navigate]);
    const navigateToBreadcrumb = (index: number) => { navigate(path.slice(0, index + 1), 'new'); };

    const activeNode = useMemo(() => findNodeByPath(path, fileSystem), [path, fileSystem, findNodeByPath]);
    const sidebarItems = useMemo(() => fileSystem.children?.filter(c => c.name !== 'root') || [], [fileSystem]);
    
    // --- Toolbar Handlers ---
    const handleNewFolder = useCallback(() => {
        if(path[0] === 'Home') return;
        updateFileSystem(fs => {
            const currentFolder = findNodeByPath(path, fs);
            if (currentFolder && currentFolder.type === 'folder') {
                if (!currentFolder.children) currentFolder.children = [];
                let newName = 'New folder';
                let counter = 2;
                while(currentFolder.children.some(c => c.name === newName)) { newName = `New folder (${counter++})`; }
                
                const newFolder: FileSystemNode = {
                    id: `folder-${Date.now()}`, name: newName, type: 'folder', icon: FolderIcon, children: [],
                    meta: { dateModified: new Date().toISOString() }
                };
                currentFolder.children.push(newFolder);
                setSelectedItemId(newFolder.id);
                setRenamingId(newFolder.id);
            }
        });
        setShowNewDropdown(false);
    }, [path, updateFileSystem, findNodeByPath]);
    
    const handleCommitRename = useCallback((id: string, newName: string) => {
        if(!newName.trim()) { setRenamingId(null); return; }
        updateFileSystem(fs => {
            const found = findNodeAndParent(id, fs);
            if (found?.parent?.children?.some(c => c.name === newName && c.id !== id)) { alert('A file with this name already exists.'); return; }
            if (found) {
                found.node.name = newName;
                if(found.node.meta) found.node.meta.dateModified = new Date().toISOString();
            }
        });
        setRenamingId(null);
    }, [findNodeAndParent, updateFileSystem]);
    
    const handleDelete = useCallback(() => {
        if (!selectedItemId || !window.confirm("Are you sure you want to delete this item?")) return;
        updateFileSystem(fs => {
            const found = findNodeAndParent(selectedItemId, fs);
            if (found?.parent?.children) {
                found.parent.children = found.parent.children.filter(c => c.id !== selectedItemId);
            }
        });
        setSelectedItemId(null);
    }, [selectedItemId, updateFileSystem, findNodeAndParent]);
    
    const handleCopy = useCallback(() => {
        if (!selectedItemId) return;
        const found = findNodeAndParent(selectedItemId, fileSystem);
        if (found) setClipboard({ node: found.node, operation: 'copy' });
    }, [selectedItemId, fileSystem, findNodeAndParent]);

    const handleCut = useCallback(() => {
        if (!selectedItemId) return;
        const found = findNodeAndParent(selectedItemId, fileSystem);
        if (found) setClipboard({ node: found.node, operation: 'cut' });
    }, [selectedItemId, fileSystem, findNodeAndParent]);

    const handlePaste = useCallback(() => {
        if (!clipboard || path[0] === 'Home') return;
        updateFileSystem(fs => {
            const targetFolder = findNodeByPath(path, fs);
            if(targetFolder?.type === 'folder'){
                if (!targetFolder.children) targetFolder.children = [];
                let newName = clipboard.node.name;
                if(targetFolder.children.some(c => c.name === newName)) newName = `${clipboard.node.name} - Copy`;
                let counter = 2;
                while(targetFolder.children.some(c => c.name === newName)) newName = `${clipboard.node.name} - Copy (${counter++})`;
                
                const newNode: FileSystemNode = { ...deepClone(clipboard.node), id: `node-${Date.now()}`, name: newName, meta: { ...clipboard.node.meta, dateModified: new Date().toISOString() } };
                targetFolder.children.push(newNode);

                if (clipboard.operation === 'cut') {
                    const original = findNodeAndParent(clipboard.node.id, fs);
                    if (original?.parent?.children) {
                        original.parent.children = original.parent.children.filter(c => c.id !== clipboard.node.id);
                    }
                }
            }
        });
        if (clipboard.operation === 'cut') setClipboard(null);
    }, [clipboard, path, updateFileSystem, findNodeByPath, findNodeAndParent]);

    const handleDuplicate = useCallback(() => {
        if(!selectedItemId || path[0] === 'Home') return;
        updateFileSystem(fs => {
            const found = findNodeAndParent(selectedItemId, fs);
            if (found?.parent?.children) {
                let newName = `${found.node.name} - Copy`;
                let counter = 2;
                while(found.parent.children.some(c => c.name === newName)) newName = `${found.node.name} - Copy (${counter++})`;
                const newNode = { ...deepClone(found.node), id: `node-${Date.now()}`, name: newName, meta: { ...found.node.meta, dateModified: new Date().toISOString() } };
                found.parent.children.push(newNode);
            }
        });
    }, [selectedItemId, path, updateFileSystem, findNodeAndParent]);

    const renderContent = () => {
        if (path[0] === 'Home') return <HomeView fileSystem={fileSystem} onNavigate={navigateTo} />;
        if (!activeNode) return <div className="p-10 text-center text-red-500">Error: Path not found.</div>;
        if (activeNode.name === 'This PC') return <ThisPCView node={activeNode} onNavigate={navigateToChild} selectedItemId={selectedItemId} onSelectItem={setSelectedItemId} />;
        if (activeNode.name === 'Gallery') {
            const picturesNode = findNodeByPath(['Pictures'], fileSystem);
            return <FolderView node={picturesNode!} onNavigateToChild={navigateToChild} selectedItemId={selectedItemId} onSelectItem={setSelectedItemId} renamingId={renamingId} onCommitRename={handleCommitRename} onStartRename={setRenamingId} clipboard={clipboard} />;
        }
        return <FolderView node={activeNode} onNavigateToChild={navigateToChild} selectedItemId={selectedItemId} onSelectItem={setSelectedItemId} renamingId={renamingId} onCommitRename={handleCommitRename} onStartRename={setRenamingId} clipboard={clipboard} />;
    };

    return (
    <div className="bg-gray-50 dark:bg-gray-800 h-full w-full flex text-gray-900 dark:text-white" onClick={() => setShowNewDropdown(false)}>
      <div className="w-60 bg-gray-100/80 dark:bg-gray-900/40 p-2 flex flex-col space-y-px border-r border-gray-200 dark:border-gray-700 backdrop-blur-xl">
        <button onClick={() => navigateTo(['Home'])} className={`w-full text-left px-2 py-1.5 rounded-md text-sm flex items-center space-x-2 transition-colors ${path[0] === 'Home' ? 'bg-blue-500/20 text-blue-700 dark:text-blue-300' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}>
            <HomeIcon className="w-5 h-5"/><span>Home</span>
        </button>
        <button onClick={() => navigateTo(['Gallery'])} className={`w-full text-left px-2 py-1.5 rounded-md text-sm flex items-center space-x-2 transition-colors ${path[0] === 'Gallery' ? 'bg-blue-500/20 text-blue-700 dark:text-blue-300' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}>
            <GalleryIcon className="w-5 h-5"/><span>Gallery</span>
        </button>
        <div className="pt-2"></div>
        {sidebarItems.filter(i => i.meta?.isPinned).map(item => {
          const Icon = item.icon || FolderIcon;
          return (
             <button key={item.id} onClick={() => navigateTo([item.name])} className={`w-full text-left px-2 py-1.5 rounded-md text-sm flex items-center space-x-2 transition-colors ${path[0] === item.name ? 'bg-blue-500/20 text-blue-700 dark:text-blue-300' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}>
              <Icon className="w-5 h-5" /><span className="truncate">{item.name}</span>
            </button>
          )
        })}
        <div className="pt-2"></div>
        {sidebarItems.filter(i => !i.meta?.isPinned && i.name !== 'Gallery').map(item => {
            const Icon = item.icon || FolderIcon;
            return (
                <button key={item.id} onClick={() => navigateTo([item.name])} className={`w-full text-left px-2 py-1.5 rounded-md text-sm flex items-center space-x-2 transition-colors ${path[0] === item.name ? 'bg-blue-500/20 text-blue-700 dark:text-blue-300' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}>
                <Icon className="w-5 h-5" /><span className="truncate">{item.name}</span>
                </button>
            )
        })}
      </div>
      
      <div className="flex-grow flex flex-col bg-white dark:bg-gray-800/50">
        <div className="p-1.5 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between flex-wrap">
            <div className="flex items-center space-x-1">
                <ToolbarButton icon={() => <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>} onClick={goBack} disabled={historyIndex <= 0}/>
                <ToolbarButton icon={() => <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4-4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>} onClick={goForward} disabled={historyIndex >= history.length - 1} />
                <ToolbarButton icon={() => <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" /></svg>} onClick={goUp} disabled={(path.length === 1 && path[0] === 'Home') || path.length < 1} />
            </div>
            <div className="flex-grow mx-2">
                <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md p-1 bg-white dark:bg-gray-700 text-sm">
                   {path.map((p, i) => (
                       <React.Fragment key={`${p}-${i}`}>
                           <button onClick={() => navigateToBreadcrumb(i)} className="px-2 py-0.5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 text-gray-900 dark:text-white">{p}</button>
                           {i < path.length - 1 && <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4-4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>}
                       </React.Fragment>
                   ))}
                </div>
            </div>
            <ToolbarButton icon={() => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>} label={`Search ${path[path.length - 1]}`} disabled/>
        </div>
        <div className="p-1.5 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between flex-wrap">
             <div className="flex items-center space-x-1 relative">
                 <ToolbarButton icon={() => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"/></svg>} label="New" hasDropdown onClick={(e) => {e.stopPropagation(); setShowNewDropdown(v => !v)}} />
                 {showNewDropdown && (
                     <div className="absolute top-full left-0 mt-1 w-40 bg-gray-50 dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-20">
                         <button onClick={handleNewFolder} disabled={path[0] === 'Home'} className="w-full text-left px-3 py-1.5 text-sm hover:bg-black/10 dark:hover:bg-white/10 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed">
                             <FolderIcon className="w-5 h-5" /> <span>Folder</span>
                         </button>
                     </div>
                 )}
                 <ToolbarButton icon={() => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-2M8 5a2 2 0 012-2h4a2 2 0 012 2v0M8 5a2 2 0 002 2h4a2 2 0 002-2v0m-6 6h.01M9 16h6" /></svg>} label="Cut" onClick={handleCut} disabled={!selectedItemId} />
                 <ToolbarButton icon={() => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>} label="Copy" onClick={handleCopy} disabled={!selectedItemId} />
                 <ToolbarButton icon={PasteIcon} label="Paste" onClick={handlePaste} disabled={!clipboard || path[0] === 'Home'} />
                 <ToolbarButton icon={DuplicateIcon} label="Duplicate" onClick={handleDuplicate} disabled={!selectedItemId || path[0] === 'Home'} />
                 <ToolbarButton icon={() => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L13.196 6.196z" /></svg>} label="Rename" onClick={() => selectedItemId && setRenamingId(selectedItemId)} disabled={!selectedItemId} />
                 <ToolbarButton icon={() => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>} label="Delete" onClick={handleDelete} disabled={!selectedItemId} />
             </div>
        </div>
        <div className="flex-grow overflow-y-auto">
            {renderContent()}
        </div>
      </div>
    </div>
    );
};

export default FileExplorerApp;
