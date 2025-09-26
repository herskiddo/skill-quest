import React, { useState, useEffect, useRef, useContext } from 'react';
import { UserContext } from '../App';
import { playSound } from '../utils/sound';

interface FruitSliceGameProps {
  onBack: () => void;
}

const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;
const GRAVITY = 0.2;

type Item = {
  id: number;
  type: 'fruit' | 'bomb';
  x: number;
  y: number;
  vx: number;
  vy: number;
  emoji: string;
  radius: number;
};

const fruitEmojis = ['🍎', '🍌', '🍉', '🍓', '🥝', '🥭'];

const FruitSliceGame: React.FC<FruitSliceGameProps> = ({ onBack }) => {
  const { user, updateUser } = useContext(UserContext);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [items, setItems] = useState<Item[]>([]);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'over'>('ready');
  const [timeLeft, setTimeLeft] = useState(60);
  // Fix: Initialize useRef with null to prevent potential errors.
  const animationFrameId = useRef<number | null>(null);
  const lastSpawnTime = useRef(0);
  const swipePoints = useRef<{ x: number, y: number }[]>([]);

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      return;
    }

    const loop = (time: number) => {
      let currentItems = itemsRef.current;
      // Spawn new items
      if (time - lastSpawnTime.current > 700) {
        lastSpawnTime.current = time;
        const newItem: Item = {
          id: Date.now(),
          type: Math.random() < 0.2 ? 'bomb' : 'fruit',
          x: Math.random() * GAME_WIDTH,
          y: GAME_HEIGHT + 50,
          vx: Math.random() * 8 - 4,
          vy: -15 - Math.random() * 5,
          emoji: Math.random() < 0.2 ? '💣' : fruitEmojis[Math.floor(Math.random() * fruitEmojis.length)],
          radius: 30,
        };
        currentItems = [...currentItems, newItem];
      }

      const newItems: Item[] = [];
      let gameOver = false;
      let scoreToAdd = 0;

      // Update physics and check for slicing
      for (const item of currentItems) {
        const updatedItem = {
          ...item,
          vy: item.vy + GRAVITY,
          x: item.x + item.vx,
          y: item.y + item.vy,
        };
        
        let sliced = false;
        if (swipePoints.current.length > 1) {
          for (let i = 0; i < swipePoints.current.length - 1; i++) {
            const p1 = swipePoints.current[i];
            const dist = Math.sqrt((p1.x - updatedItem.x)**2 + (p1.y - updatedItem.y)**2);
            if (dist < updatedItem.radius) {
              sliced = true;
              break;
            }
          }
        }
        
        if (sliced) {
          if (updatedItem.type === 'bomb') {
            playSound('bombExplode');
            gameOver = true;
          } else {
            playSound('fruitSlice');
            scoreToAdd += 10;
          }
        } else if (updatedItem.y < GAME_HEIGHT + 100) {
          newItems.push(updatedItem);
        }
      }

      if (gameOver) {
        setGameState('over');
      } else {
        if (scoreToAdd > 0) {
          setScore(s => s + scoreToAdd);
        }
        setItems(newItems);
      }
      
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        // Draw all items
        newItems.forEach(item => {
            ctx.font = '48px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(item.emoji, item.x, item.y);
        });

        // Draw swipe trail
        if (swipePoints.current.length > 1) {
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(swipePoints.current[0].x, swipePoints.current[0].y);
            for(let i=1; i < swipePoints.current.length; i++) {
                ctx.lineTo(swipePoints.current[i].x, swipePoints.current[i].y);
            }
            ctx.stroke();
        }
      }

      if (!gameOver) {
        animationFrameId.current = requestAnimationFrame(loop);
      }
    };

    animationFrameId.current = requestAnimationFrame(loop);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [gameState]);

  // Countdown timer
  useEffect(() => {
    if (gameState !== 'playing' || timeLeft === 0) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setGameState('over');
          return 0;
        }
        return t - 1
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(60);
    setItems([]);
    setGameState('playing');
  };
  
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    swipePoints.current = [getCanvasCoords(e)];
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if(e.buttons !== 1) return;
    swipePoints.current.push(getCanvasCoords(e));
    if (swipePoints.current.length > 10) {
        swipePoints.current.shift();
    }
  }

  const handlePointerUp = () => {
    swipePoints.current = [];
  }

  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const rect = canvasRef.current!.getBoundingClientRect();
      const scaleX = canvasRef.current!.width / rect.width;
      const scaleY = canvasRef.current!.height / rect.height;
      return {
          x: (e.clientX - rect.left) * scaleX,
          y: (e.clientY - rect.top) * scaleY,
      };
  }

  useEffect(() => {
    if (gameState === 'over' && score > 0) {
        playSound('pointGain');
        updateUser({ points: (user?.points || 0) + score });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState, score]);

  return (
    <div className="flex flex-col items-center p-4 bg-gray-800 text-white min-h-screen">
      <div className="w-full max-w-4xl flex justify-between items-center mb-4">
        <button onClick={onBack} className="px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-500">&larr; Back to Games</button>
        <h1 className="text-4xl font-bold">Fruit Slice</h1>
        <div className="text-right">
            <p className="text-2xl font-bold">Score: {score}</p>
            <p className="text-xl">Time: {timeLeft}</p>
        </div>
      </div>
      <div className="relative w-full max-w-4xl" style={{aspectRatio: `${GAME_WIDTH}/${GAME_HEIGHT}`}}>
        <canvas
            ref={canvasRef}
            width={GAME_WIDTH}
            height={GAME_HEIGHT}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="bg-sky-700 rounded-lg w-full h-full cursor-crosshair touch-none"
        />
         {gameState !== 'playing' && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center">
                {gameState === 'ready' && (
                    <>
                        <h2 className="text-5xl font-bold mb-4">Ready to Slice?</h2>
                        <p className="mb-8">Slice the fruits, but avoid the bombs! You have 60 seconds.</p>
                        <button onClick={startGame} className="px-8 py-4 bg-green-500 text-2xl font-bold rounded-lg hover:bg-green-600">Start Game</button>
                    </>
                )}
                {gameState === 'over' && (
                    <>
                        <h2 className="text-5xl font-bold mb-4">Game Over!</h2>
                        <p className="text-3xl mb-8">You scored {score} points!</p>
                        <div className="flex gap-4">
                            <button onClick={startGame} className="px-8 py-4 bg-blue-500 text-2xl font-bold rounded-lg hover:bg-blue-600">Play Again</button>
                            <button onClick={onBack} className="px-8 py-4 bg-gray-600 text-xl font-bold rounded-lg hover:bg-gray-500">Back to Games</button>
                        </div>
                    </>
                )}
            </div>
         )}
      </div>
    </div>
  );
};

export default FruitSliceGame;
