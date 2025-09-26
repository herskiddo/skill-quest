import React, { useContext, useEffect } from 'react';
import type { View } from '../types';
import { GAMES_LIST } from '../constants';
import { UserContext } from '../App';

interface GamesPageProps {
  setView: (view: View) => void;
  onBack: () => void;
}

const GamesPage: React.FC<GamesPageProps> = ({ setView, onBack }) => {
  const { gameAccessUntil } = useContext(UserContext);

  useEffect(() => {
    if (!gameAccessUntil || Date.now() > gameAccessUntil) {
      // This check is a safeguard in case the user navigates here directly
      // The main redirect is handled in App.tsx's interval
      onBack();
    }
  }, [gameAccessUntil, onBack]);

  const handleGameClick = (game: typeof GAMES_LIST[0]) => {
    if (game.implemented) {
      setView(game.id as View);
    } else {
      alert('This game is coming soon!');
    }
  };

  return (
    <div className="p-8">
      <button onClick={onBack} className="mb-8 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">&larr; Back to Home</button>
      <h1 className="text-4xl font-bold text-center mb-8">Game Zone</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {GAMES_LIST.map(game => (
          <div 
            key={game.id} 
            onClick={() => handleGameClick(game)}
            className={`bg-gradient-to-br ${game.color} text-white p-6 rounded-2xl shadow-lg cursor-pointer transform hover:scale-105 transition-transform duration-300 flex flex-col relative ${!game.implemented && 'opacity-60'}`}
          >
            {!game.implemented && (
                <div className="absolute top-2 right-2 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded-full">
                    SOON
                </div>
            )}
            <h2 className="text-2xl font-bold mb-2">{game.name}</h2>
            <p className="flex-grow text-sm">{game.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GamesPage;
