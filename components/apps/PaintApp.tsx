import React, { useRef, useEffect, useState, useCallback } from 'react';

type Tool = 'pencil' | 'eraser' | 'fill' | 'picker' | 'select';
type Selection = { x: number; y: number; width: number; height: number; } | null;

// Toolbar Icons (using components for consistency)
const PencilIcon: React.FC = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>;
const FillIcon: React.FC = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.56 8.94L7.62 0 6.21 1.41l2.38 2.38-5.15 5.15c-1.56 1.56-1.56 4.09 0 5.66l.29.29c.78.78 1.8.78 2.58 0l1.41-1.41 2.38 2.38 2.24-2.24-1.06-1.06.71-.71 4.95-4.95.71-.71-1.06-1.06 2.24-2.24-2.38-2.38-1.41 1.41-2.59-2.58z"/></svg>;
const EraserIcon: React.FC = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.78 2.22a.5.5 0 00-.71 0l-8.55 8.55-2.82-2.82a.5.5 0 00-.71 0l-1.41 1.41a.5.5 0 000 .71l2.82 2.82-5.73 5.73a1.5 1.5 0 000 2.12l4.24 4.24a1.5 1.5 0 002.12 0l10.6-10.6a.5.5 0 000-.71l-1.41-1.41zM6.34 19.78l-3.53-3.53 5.66-5.66 3.53 3.53-5.66 5.66z"/></svg>;
const PickerIcon: React.FC = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.93 2.2L9.15 5.25l5.6 5.6.28-.28c.78-.78.78-2.05 0-2.83l-2.83-2.83c-.78-.78-2.05-.78-2.83 0zM3 14.07l5.69-5.69 5.6 5.6L8.6 20.94c-1.05.97-2.62.88-3.59-.19-1.05-1.14-.99-2.89.19-3.87L3 14.07zM19.34 8.66l-5.69 5.69-1.41-1.41 5.69-5.69 1.41 1.41z"/></svg>;
const SelectIcon: React.FC = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeDasharray="4 2" d="M3 3h18v18H3z"/></svg>;
const ZoomInIcon: React.FC = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zM10 9h-1V8h1V7h1v1h1v1h-1v1h-1z"/></svg>;
const ZoomOutIcon: React.FC = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zM7 9h5v1H7z"/></svg>;
const PasteIcon: React.FC = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 2h-4.18C14.4.84 13.3 0 12 0s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm7 18H5V4h2v3h10V4h2v16z"/></svg>;

const ToolButton: React.FC<{ title: string; active: boolean; onClick: () => void; children: React.ReactNode }> = ({ title, active, onClick, children }) => (
    <button title={title} onClick={onClick} className={`p-2 rounded-md ${active ? 'bg-blue-200 dark:bg-blue-800' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
        <div className="w-5 h-5">{children}</div>
    </button>
);

const PaintApp: React.FC = () => {
    const mainCanvasRef = useRef<HTMLCanvasElement>(null);
    const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
    const canvasContainerRef = useRef<HTMLDivElement>(null);
    
    const [tool, setTool] = useState<Tool>('pencil');
    const [color, setColor] = useState('#000000');
    const [brushSize, setBrushSize] = useState(5);
    const [zoom, setZoom] = useState(1);
    
    const [selection, setSelection] = useState<Selection>(null);
    const [selectionImage, setSelectionImage] = useState<ImageData | null>(null);
    
    const [isDrawing, setIsDrawing] = useState(false);
    const [isMoving, setIsMoving] = useState(false);
    const [cursor, setCursor] = useState('crosshair');
    
    const startPos = useRef({ x: 0, y: 0 });

    const PRESET_COLORS = ['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFFFFF', '#808080', '#C0C0C0', '#800000', '#008000', '#000080', '#808000', '#800080', '#008080'];

    // --- Canvas Utilities ---
    const getCoords = useCallback((e: React.MouseEvent<HTMLDivElement>): { x: number, y: number } | null => {
        const overlay = overlayCanvasRef.current;
        if (!overlay) return null;
        const rect = overlay.getBoundingClientRect();
        return {
            x: (e.clientX - rect.left) / zoom,
            y: (e.clientY - rect.top) / zoom
        };
    }, [zoom]);

    const clearOverlay = useCallback(() => {
        const overlay = overlayCanvasRef.current;
        if (!overlay) return;
        const ctx = overlay.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, overlay.width, overlay.height);
    }, []);

    const drawSelectionMarquee = useCallback(() => {
        if (!selection) return;
        const overlay = overlayCanvasRef.current;
        const ctx = overlay?.getContext('2d');
        if (!ctx) return;
        
        clearOverlay();
        ctx.setLineDash([4, 2]);
        ctx.strokeStyle = 'rgba(0,0,0,0.8)';
        ctx.strokeRect(selection.x, selection.y, selection.width, selection.height);
        ctx.setLineDash([]);
    }, [selection, clearOverlay]);
    
    const stampSelection = useCallback(() => {
        const mainCtx = mainCanvasRef.current?.getContext('2d');
        if (selection && selectionImage && mainCtx) {
            mainCtx.putImageData(selectionImage, selection.x, selection.y);
        }
        setSelection(null);
        setSelectionImage(null);
        clearOverlay();
    }, [selection, selectionImage, clearOverlay]);

    // --- Effects ---
    useEffect(() => {
        const mainCanvas = mainCanvasRef.current;
        const overlayCanvas = overlayCanvasRef.current;
        if (mainCanvas && overlayCanvas) {
            const ctx = mainCanvas.getContext('2d');
            if (ctx) {
                ctx.fillStyle = 'white';
                ctx.fillRect(0, 0, mainCanvas.width, mainCanvas.height);
            }
        }
    }, []);

    useEffect(() => {
        drawSelectionMarquee();
    }, [selection, drawSelectionMarquee]);

    useEffect(() => {
        const overlay = overlayCanvasRef.current;
        if (overlay) overlay.style.cursor = cursor;
    }, [cursor]);

    // --- Mouse Events ---
    const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const pos = getCoords(e);
        if (!pos) return;
        const mainCtx = mainCanvasRef.current?.getContext('2d');
        if (!mainCtx) return;

        startPos.current = pos;
        
        if (tool === 'select') {
            if (selection && pos.x > selection.x && pos.x < selection.x + selection.width && pos.y > selection.y && pos.y < selection.y + selection.height) {
                setIsMoving(true);
                if (!selectionImage) { // Capture image if not already captured (e.g., after paste)
                    const img = mainCtx.getImageData(selection.x, selection.y, selection.width, selection.height);
                    setSelectionImage(img);
                    mainCtx.fillStyle = 'white';
                    mainCtx.fillRect(selection.x, selection.y, selection.width, selection.height);
                }
            } else {
                stampSelection();
                setIsDrawing(true);
            }
        } else {
            stampSelection();
            setIsDrawing(true);
            if (tool === 'pencil' || tool === 'eraser') {
                mainCtx.beginPath();
                mainCtx.moveTo(pos.x, pos.y);
                mainCtx.lineWidth = brushSize;
                mainCtx.lineCap = 'round';
                mainCtx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
            } else if (tool === 'picker') {
                const pixel = mainCtx.getImageData(pos.x, pos.y, 1, 1).data;
                setColor(`rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`);
                setIsDrawing(false); // Picker doesn't draw
            } else if (tool === 'fill') {
                floodFill(pos.x, pos.y);
                setIsDrawing(false); // Fill is a single action
            }
        }
    }, [tool, getCoords, color, brushSize, stampSelection, selection, selectionImage]);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const pos = getCoords(e);
        if (!pos) return;

        // Update cursor
        if (tool === 'select' && selection && !isDrawing) {
            if (pos.x > selection.x && pos.x < selection.x + selection.width && pos.y > selection.y && pos.y < selection.y + selection.height) {
                setCursor('move');
            } else {
                setCursor('crosshair');
            }
        } else if (tool !== 'select') {
            setCursor('crosshair');
        }

        if (!isDrawing && !isMoving) return;
        
        const mainCtx = mainCanvasRef.current?.getContext('2d');
        const overlayCtx = overlayCanvasRef.current?.getContext('2d');

        if (isDrawing && (tool === 'pencil' || tool === 'eraser') && mainCtx) {
            mainCtx.lineTo(pos.x, pos.y);
            mainCtx.stroke();
        } else if (isDrawing && tool === 'select' && overlayCtx) {
            clearOverlay();
            overlayCtx.setLineDash([4, 2]);
            overlayCtx.strokeRect(startPos.current.x, startPos.current.y, pos.x - startPos.current.x, pos.y - startPos.current.y);
            overlayCtx.setLineDash([]);
        } else if (isMoving && selectionImage && selection && overlayCtx) {
            clearOverlay();
            const dx = pos.x - startPos.current.x;
            const dy = pos.y - startPos.current.y;
            overlayCtx.putImageData(selectionImage, selection.x + dx, selection.y + dy);
        }
    }, [isDrawing, isMoving, tool, getCoords, clearOverlay, selection, selectionImage]);

    const handleMouseUp = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const mainCtx = mainCanvasRef.current?.getContext('2d');
        if (!mainCtx) return;
        
        mainCtx.closePath();

        if (tool === 'select') {
            if (isDrawing) { // Finished drawing a new selection
                const pos = getCoords(e);
                if (pos) {
                    const x = Math.min(startPos.current.x, pos.x);
                    const y = Math.min(startPos.current.y, pos.y);
                    const width = Math.abs(startPos.current.x - pos.x);
                    const height = Math.abs(startPos.current.y - pos.y);
                    if (width > 1 && height > 1) {
                        setSelection({ x, y, width, height });
                    }
                }
            } else if (isMoving && selectionImage && selection) { // Finished moving
                const pos = getCoords(e);
                if (pos) {
                    const dx = pos.x - startPos.current.x;
                    const dy = pos.y - startPos.current.y;
                    const newSelection = { ...selection, x: selection.x + dx, y: selection.y + dy };
                    setSelection(newSelection);
                    // Don't stamp yet, allow further moves
                }
            }
        }

        setIsDrawing(false);
        setIsMoving(false);
    }, [tool, isDrawing, isMoving, getCoords, selection, selectionImage]);
    
    // --- Tools Logic ---
    const floodFill = (startX: number, startY: number) => {
        const canvas = mainCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        startX = Math.floor(startX);
        startY = Math.floor(startY);
        const { width, height } = canvas;
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        const startIdx = (startY * width + startX) * 4;
        const startR = data[startIdx];
        const startG = data[startIdx + 1];
        const startB = data[startIdx + 2];
        
        const [fillR, fillG, fillB] = color.match(/\d+/g)?.map(Number) || [0,0,0];

        if (fillR === startR && fillG === startG && fillB === startB) return;

        const pixelStack = [[startX, startY]];
        while (pixelStack.length) {
            const [x, y] = pixelStack.pop() as [number, number];
            const currentIdx = (y * width + x) * 4;

            if (data[currentIdx] === startR && data[currentIdx+1] === startG && data[currentIdx+2] === startB) {
                data[currentIdx] = fillR;
                data[currentIdx+1] = fillG;
                data[currentIdx+2] = fillB;
                data[currentIdx+3] = 255;

                if (x > 0) pixelStack.push([x - 1, y]);
                if (x < width - 1) pixelStack.push([x + 1, y]);
                if (y > 0) pixelStack.push([x, y - 1]);
                if (y < height - 1) pixelStack.push([x, y + 1]);
            }
        }
        ctx.putImageData(imageData, 0, 0);
    };

    const handlePaste = () => {
        stampSelection();
        setTool('select');
        
        const width = 150, height = 50;
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = width; tempCanvas.height = height;
        const tempCtx = tempCanvas.getContext('2d');
        if(!tempCtx) return;

        tempCtx.fillStyle = 'lightblue';
        tempCtx.fillRect(0,0,width, height);
        tempCtx.fillStyle = 'black';
        tempCtx.font = '20px sans-serif';
        tempCtx.textAlign = 'center';
        tempCtx.textBaseline = 'middle';
        tempCtx.fillText('Pasted!', width/2, height/2);

        const newSelectionImage = tempCtx.getImageData(0, 0, width, height);
        const newSelection = {x: 10, y: 10, width, height};
        
        setSelection(newSelection);
        setSelectionImage(newSelectionImage);

        const overlayCtx = overlayCanvasRef.current?.getContext('2d');
        if (overlayCtx) {
            clearOverlay();
            overlayCtx.putImageData(newSelectionImage, newSelection.x, newSelection.y);
            drawSelectionMarquee();
        }
    };

    const handleToolChange = (newTool: Tool) => {
        stampSelection();
        setTool(newTool);
    };

    const handleZoom = (direction: 'in' | 'out') => {
        setZoom(prev => {
            const newZoom = direction === 'in' ? prev * 1.2 : prev / 1.2;
            return Math.max(0.2, Math.min(newZoom, 5));
        });
    };

    return (
        <div className="bg-gray-200 dark:bg-gray-900 h-full w-full flex flex-col select-none">
            <div className="p-1 bg-gray-50 dark:bg-gray-800 flex flex-wrap items-center space-x-2 border-b border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white">
                <div className="p-1 border-r border-gray-300 dark:border-gray-600 flex space-x-1">
                    <ToolButton title="Paste" active={false} onClick={handlePaste}><PasteIcon /></ToolButton>
                </div>
                <div className="p-1 border-r border-gray-300 dark:border-gray-600 flex space-x-1">
                    <ToolButton title="Pencil" active={tool === 'pencil'} onClick={() => handleToolChange('pencil')}><PencilIcon /></ToolButton>
                    <ToolButton title="Fill with color" active={tool === 'fill'} onClick={() => handleToolChange('fill')}><FillIcon /></ToolButton>
                    <ToolButton title="Eraser" active={tool === 'eraser'} onClick={() => handleToolChange('eraser')}><EraserIcon /></ToolButton>
                    <ToolButton title="Color picker" active={tool === 'picker'} onClick={() => handleToolChange('picker')}><PickerIcon /></ToolButton>
                    <ToolButton title="Select" active={tool === 'select'} onClick={() => handleToolChange('select')}><SelectIcon /></ToolButton>
                </div>
                 <div className="p-1 border-r border-gray-300 dark:border-gray-600 flex items-center space-x-2">
                    <label htmlFor="brushSize" className="text-xs">Size:</label>
                    <input type="range" id="brushSize" min="1" max="100" value={brushSize} onChange={e => setBrushSize(Number(e.target.value))} className="w-24" />
                </div>
                <div className="p-1 border-r border-gray-300 dark:border-gray-600 flex items-center space-x-2">
                    {PRESET_COLORS.map(c => (
                        <button key={c} onClick={() => setColor(c)} className={`w-6 h-6 rounded-sm border-2 ${color.toUpperCase() === c ? 'border-blue-500' : 'border-transparent'}`} style={{ backgroundColor: c }} />
                    ))}
                    <input type="color" value={color} onChange={e => setColor(e.target.value)} className="w-8 h-8 p-0 border-none bg-transparent cursor-pointer" />
                </div>
                <div className="p-1 flex items-center space-x-1">
                    <ToolButton title="Zoom out" active={false} onClick={() => handleZoom('out')}><ZoomOutIcon/></ToolButton>
                    <span className="text-xs w-10 text-center">{Math.round(zoom * 100)}%</span>
                    <ToolButton title="Zoom in" active={false} onClick={() => handleZoom('in')}><ZoomInIcon/></ToolButton>
                </div>
            </div>
            <div className="flex-grow p-4 overflow-auto bg-gray-400 dark:bg-gray-700 flex items-center justify-center">
                <div 
                    ref={canvasContainerRef} 
                    className="relative mx-auto shadow-lg bg-white" 
                    style={{ 
                        width: '800px', height: '600px', // Fixed size for canvases
                        transform: `scale(${zoom})`, 
                        transformOrigin: 'top left' 
                    }}
                    onMouseDown={handleMouseDown} 
                    onMouseMove={handleMouseMove} 
                    onMouseUp={handleMouseUp} 
                    onMouseLeave={() => { setIsDrawing(false); setIsMoving(false); }}
                >
                    <canvas ref={mainCanvasRef} width={800} height={600} className="absolute top-0 left-0" />
                    <canvas ref={overlayCanvasRef} width={800} height={600} className="absolute top-0 left-0" />
                </div>
            </div>
        </div>
    );
};

export default PaintApp;
