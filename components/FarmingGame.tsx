
import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App';
import type { FarmPlot } from '../types';
import { playSound } from '../utils/sound';

interface FarmingGameProps {
  onBack: () => void;
}

const GRID_SIZE = 5;
const CROP_EMOJIS = { wheat: '🌾', corn: '🌽', carrot: '🥕' };
const STAGE_EMOJIS = ['🌱', '🌿', '🌳', '🌟'];

const FarmingGame: React.FC<FarmingGameProps> = ({ onBack }) => {
  const { user, updateUser } = useContext(UserContext);
  const [farm, setFarm] = useState<FarmPlot[][]>(
    Array.from({ length: GRID_SIZE }, () => 
      Array(GRID_SIZE).fill({ crop: null, stage: 0, watered: false })
    )
  );
  const [selectedTool, setSelectedTool] = useState<'seed' | 'water' | 'harvest'>('seed');
  const [selectedCrop, setSelectedCrop] = useState<'wheat' | 'corn' | 'carrot'>('wheat');
  const [level, setLevel] = useState(1);
  const [showLevelUp, setShowLevelUp] = useState(false);

  useEffect(() => {
    const gameTick = setInterval(() => {
      setFarm(prevFarm => 
        prevFarm.map(row => 
          row.map(plot => {
            if (plot.crop && plot.watered && plot.stage < 4) {
              return { ...plot, stage: plot.stage + 1, watered: false };
            }
            return plot;
          })
        )
      );
    }, 5000); // Grow every 5 seconds
    return () => clearInterval(gameTick);
  }, []);

  const handlePlotClick = (r: number, c: number) => {
    const plot = farm[r][c];
    let newFarm = [...farm];
    
    if (selectedTool === 'seed' && !plot.crop) {
      newFarm[r][c] = { crop: selectedCrop, stage: 0, watered: false };
      playSound('plant');
    } else if (selectedTool === 'water' && plot.crop && !plot.watered) {
      newFarm[r][c] = { ...plot, watered: true };
      playSound('water');
    } else if (selectedTool === 'harvest' && plot.stage === 4) {
      newFarm[r][c] = { crop: null, stage: 0, watered: false };
      playSound('harvest');
      playSound('pointGain');

      const pointsGained = 20;
      const newPoints = (user?.points || 0) + pointsGained;
      const newLevel = Math.floor(newPoints / 100) + 1;
      
      if (newLevel > level) {
          playSound('levelUp');
          setLevel(newLevel);
          setShowLevelUp(true);
          setTimeout(() => setShowLevelUp(false), 2000);
      }
      
      updateUser({ points: newPoints });
    }
    setFarm(newFarm);
  };
  
  const getPlotContent = (plot: FarmPlot) => {
      if (!plot.crop) return '🟫';
      if (plot.stage === 4) return CROP_EMOJIS[plot.crop];
      let content = STAGE_EMOJIS[plot.stage];
      if (plot.watered) content += '💧';
      return content;
  }

  return (
    <div className="p-4 sm:p-8 text-center">
      {showLevelUp && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="text-white text-6xl font-bold animate-bounce">LEVEL UP!</div>
          </div>
      )}
      <button onClick={onBack} className="absolute top-4 left-4 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">&larr; Back to Games</button>
      <h1 className="text-4xl font-bold mb-4">Farm Your Points!</h1>
      <p className="mb-4 text-yellow-600 font-semibold text-xl">Points: {user?.points}</p>

      <div className="flex justify-center gap-4 mb-4">
          <div className="flex flex-col items-center">
              <h3 className="font-bold mb-2">Tools</h3>
              <div className="flex gap-2 p-2 bg-gray-200 rounded-lg">
                  <button onClick={() => setSelectedTool('seed')} className={`px-4 py-2 text-2xl rounded-md ${selectedTool === 'seed' ? 'bg-blue-500' : ''}`}>🌱</button>
                  <button onClick={() => setSelectedTool('water')} className={`px-4 py-2 text-2xl rounded-md ${selectedTool === 'water' ? 'bg-blue-500' : ''}`}>💧</button>
                  <button onClick={() => setSelectedTool('harvest')} className={`px-4 py-2 text-2xl rounded-md ${selectedTool === 'harvest' ? 'bg-blue-500' : ''}`}>✂️</button>
              </div>
          </div>
          {selectedTool === 'seed' && (
              <div className="flex flex-col items-center">
                  <h3 className="font-bold mb-2">Crops</h3>
                  <div className="flex gap-2 p-2 bg-gray-200 rounded-lg">
                    <button onClick={() => setSelectedCrop('wheat')} className={`px-4 py-2 text-2xl rounded-md ${selectedCrop === 'wheat' ? 'bg-green-500' : ''}`}>🌾</button>
                    <button onClick={() => setSelectedCrop('corn')} className={`px-4 py-2 text-2xl rounded-md ${selectedCrop === 'corn' ? 'bg-green-500' : ''}`}>🌽</button>
                    <button onClick={() => setSelectedCrop('carrot')} className={`px-4 py-2 text-2xl rounded-md ${selectedCrop === 'carrot' ? 'bg-green-500' : ''}`}>🥕</button>
                  </div>
              </div>
          )}
      </div>

      <div className="inline-grid grid-cols-5 gap-1 bg-yellow-800 p-2 rounded-lg">
        {farm.map((row, r) =>
          row.map((plot, c) => (
            <div
              key={`${r}-${c}`}
              onClick={() => handlePlotClick(r, c)}
              className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-700 flex items-center justify-center text-3xl cursor-pointer rounded-md hover:bg-amber-600"
            >
              {getPlotContent(plot)}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FarmingGame;
