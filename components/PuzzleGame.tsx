import React, { useState, useEffect, useMemo, useContext } from 'react';
import { UserContext } from '../App';
import { playSound } from '../utils/sound';

interface PuzzleGameProps {
  onBack: () => void;
}

const GRID_SIZE = 3;
const PUZZLE_IMAGE = 'https://picsum.photos/seed/puzzle/450';

const PuzzleGame: React.FC<PuzzleGameProps> = ({ onBack }) => {
    const { user, updateUser } = useContext(UserContext);
    const [pieces, setPieces] = useState<number[]>([]);
    const [solved, setSolved] = useState(false);
    const [board, setBoard] = useState<(number | null)[]>(Array(GRID_SIZE * GRID_SIZE).fill(null));

    const correctBoard = useMemo(() => Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => i), []);

    useEffect(() => {
        const shuffled = [...correctBoard].sort(() => Math.random() - 0.5);
        setPieces(shuffled);
    }, [correctBoard]);

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, piece: number) => {
        e.dataTransfer.setData('piece', piece.toString());
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, index: number) => {
        e.preventDefault();
        if (board[index] === null) {
            const piece = parseInt(e.dataTransfer.getData('piece'), 10);
            const newBoard = [...board];
            newBoard[index] = piece;
            setBoard(newBoard);

            const newPieces = pieces.filter(p => p !== piece);
            setPieces(newPieces);

            // Check for solved state directly within the user interaction handler
            const isSolved = newBoard.every((p, idx) => p === idx) && newBoard.every(p => p !== null);
            if (isSolved && !solved) {
                // Play sounds within the handler to avoid browser blocking
                playSound('puzzleSolved');
                playSound('pointGain');
                setSolved(true);
                updateUser({ points: (user?.points || 0) + 50 });
            } else {
                playSound('placePiece');
            }
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };
    
    const pieceSize = 450 / GRID_SIZE;

    const getPieceStyle = (pieceIndex: number) => ({
        width: `${pieceSize}px`,
        height: `${pieceSize}px`,
        backgroundImage: `url(${PUZZLE_IMAGE})`,
        backgroundSize: '450px 450px',
        backgroundPosition: `-${(pieceIndex % GRID_SIZE) * pieceSize}px -${Math.floor(pieceIndex / GRID_SIZE) * pieceSize}px`,
    });

    return (
        <div className="p-4 sm:p-8 flex flex-col items-center">
            <button onClick={onBack} className="absolute top-4 left-4 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 z-20">&larr; Back to Games</button>
            <h1 className="text-4xl font-bold mb-4">Puzzle Time</h1>
            
            {solved && (
                <div className="fixed inset-0 bg-black/70 flex flex-col items-center justify-center z-50 text-white">
                    <h2 className="text-5xl font-bold mb-4 animate-bounce">Congratulations!</h2>
                    <p className="text-2xl">You solved the puzzle and earned 50 points!</p>
                    <button onClick={onBack} className="mt-8 px-6 py-3 bg-blue-500 rounded-lg text-xl">Play Again</button>
                </div>
            )}
            
            <div className="flex flex-col md:flex-row gap-8 items-start">
                <div 
                    className="grid gap-1 bg-gray-400 p-1 rounded-lg"
                    style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
                >
                    {board.map((piece, index) => (
                        <div
                            key={index}
                            onDrop={(e) => handleDrop(e, index)}
                            onDragOver={handleDragOver}
                            className={`w-[${pieceSize}px] h-[${pieceSize}px] bg-gray-300 border border-gray-500 flex items-center justify-center`}
                            style={{ width: `${pieceSize}px`, height: `${pieceSize}px` }}
                        >
                           {piece !== null && (
                               <div style={getPieceStyle(piece)}></div>
                           )}
                        </div>
                    ))}
                </div>

                <div className="p-4 bg-gray-200 rounded-lg">
                    <h3 className="text-xl font-bold mb-2 text-center">Pieces</h3>
                    <div className="flex flex-wrap gap-2 justify-center" style={{maxWidth: '350px'}}>
                        {pieces.map(piece => (
                            <div
                                key={piece}
                                draggable
                                onDragStart={(e) => handleDragStart(e, piece)}
                                className="cursor-grab"
                                style={getPieceStyle(piece)}
                            ></div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PuzzleGame;