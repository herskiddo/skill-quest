import React, { useState, useRef } from 'react';
import { playSound } from '../utils/sound';

interface BuildingBlocksGameProps {
  onBack: () => void;
}

type Shape = 'square' | 'rect' | 'circle' | 'triangle';
interface Block {
  id: number;
  shape: Shape;
  x: number;
  y: number;
  color: string;
}

const BuildingBlocksGame: React.FC<BuildingBlocksGameProps> = ({ onBack }) => {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragInfo = useRef<{ id: number; offsetX: number; offsetY: number } | null>(null);

  const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-400', 'bg-purple-500'];

  const handleDragStart = (e: React.DragEvent, shape: Shape, id?: number, block?: Block) => {
    if (id && block) {
      // Dragging an existing block
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      dragInfo.current = {
        id: id,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
      };
      e.dataTransfer.setData('id', id.toString());
    } else {
      // Dragging a new block from the toolbox
      e.dataTransfer.setData('shape', shape);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!canvasRef.current) return;
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - canvasRect.left;
    const y = e.clientY - canvasRect.top;

    const shape = e.dataTransfer.getData('shape') as Shape;
    const idStr = e.dataTransfer.getData('id');

    if (idStr) {
      // Move existing block
      const id = parseInt(idStr, 10);
      if (dragInfo.current) {
        setBlocks(blocks.map(b => 
          b.id === id ? { ...b, x: x - dragInfo.current!.offsetX, y: y - dragInfo.current!.offsetY } : b
        ));
      }
      dragInfo.current = null;
    } else if (shape) {
      // Add new block
      playSound('placeBlock');
      const newBlock: Block = {
        id: Date.now(),
        shape,
        x: x - 25, // center the block on cursor
        y: y - 25,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
      setBlocks([...blocks, newBlock]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };
  
  const renderShape = (block: Block) => {
      const style = {
          position: 'absolute' as 'absolute',
          left: `${block.x}px`,
          top: `${block.y}px`,
          cursor: 'grab',
      }
      switch(block.shape) {
          case 'square': return <div className={`w-12 h-12 ${block.color}`} style={style}></div>
          case 'rect': return <div className={`w-24 h-12 ${block.color}`} style={style}></div>
          case 'circle': return <div className={`w-12 h-12 rounded-full ${block.color}`} style={style}></div>
          case 'triangle': return <div className="w-0 h-0 border-l-[24px] border-l-transparent border-b-[48px] border-r-[24px] border-r-transparent" style={{...style, borderBottomColor: block.color.replace('bg-','').split('-')[0]}}></div>
      }
  }

  return (
    <div className="flex h-screen bg-gray-200">
      <button onClick={onBack} className="absolute top-4 left-4 px-4 py-2 bg-white rounded-lg shadow-md hover:bg-gray-100 z-20">&larr; Back to Games</button>
      
      <div className="w-48 bg-white p-4 flex flex-col items-center space-y-4 shadow-lg">
        <h2 className="text-xl font-bold">Toolbox</h2>
        <div draggable onDragStart={(e) => handleDragStart(e, 'square')} className="w-12 h-12 bg-red-500 cursor-grab"></div>
        <div draggable onDragStart={(e) => handleDragStart(e, 'rect')} className="w-24 h-12 bg-blue-500 cursor-grab"></div>
        <div draggable onDragStart={(e) => handleDragStart(e, 'circle')} className="w-12 h-12 rounded-full bg-green-500 cursor-grab"></div>
         <div draggable onDragStart={(e) => handleDragStart(e, 'triangle')} className="w-0 h-0 border-l-[24px] border-l-transparent border-b-[48px] border-b-yellow-400 border-r-[24px] border-r-transparent cursor-grab"></div>
         <button onClick={() => setBlocks([])} className="mt-auto px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">Clear All</button>
      </div>

      <div 
        ref={canvasRef}
        onDrop={handleDrop} 
        onDragOver={handleDragOver}
        className="flex-1 bg-gray-100 relative overflow-hidden"
      >
        {blocks.map(block => (
           <div key={block.id} draggable onDragStart={(e) => handleDragStart(e, block.shape, block.id, block)} style={{position: 'absolute', left: `${block.x}px`, top: `${block.y}px`, transform: `translate(-50%, -50%)`}}>
                {renderShape({...block, x:0, y:0})}
           </div>
        ))}
      </div>
    </div>
  );
};

export default BuildingBlocksGame;
