import React, { useContext, useState, useEffect } from 'react';
import { UserContext } from '../App';
import type { View } from '../types';
import { AVATARS } from '../constants';

interface HomePageProps {
  onSelectGrade: (grade: number) => void;
  setView: (view: View) => void;
}

const CountdownTimer: React.FC = () => {
    const { gameAccessUntil } = useContext(UserContext);
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        if (!gameAccessUntil) {
            setTimeLeft(0);
            return;
        }

        const calculateTimeLeft = () => {
            const difference = gameAccessUntil - Date.now();
            return difference > 0 ? Math.floor(difference / 1000) : 0;
        };
        
        setTimeLeft(calculateTimeLeft());

        const interval = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(interval);
    }, [gameAccessUntil]);

    if (!timeLeft) return null;

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
        <div className="bg-yellow-200 text-yellow-800 font-bold px-4 py-2 rounded-full">
            Game Time Left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </div>
    );
};

const HomePage: React.FC<HomePageProps> = ({ onSelectGrade, setView }) => {
  const { user, setUser, gameAccessUntil } = useContext(UserContext);

  if (!user) return null;

  const avatarUrl = AVATARS.find(a => a.id === user.avatarId)?.url || AVATARS[0].url;
  const gamesUnlocked = gameAccessUntil && Date.now() < gameAccessUntil;

  const handlePlayGamesClick = () => {
    if (gamesUnlocked) {
      setView('games');
    } else {
      alert('Please complete a lesson and pass the test to unlock the Game Zone!');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('login');
  };

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <header className="flex justify-between items-center bg-white p-4 rounded-xl shadow-md mb-8">
        <div className="flex items-center space-x-4">
          <img
            src={avatarUrl}
            alt="Avatar"
            className="w-16 h-16 rounded-full border-4 border-yellow-400 object-cover"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Hello, {user.name}!</h1>
            <p className="text-yellow-600 font-semibold">
              <span className="inline-block animate-pulse">✨</span> {user.points} Points
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {gamesUnlocked && <CountdownTimer />}
          <button
            onClick={() => setView('profile')}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            My Profile
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Log Out
          </button>
        </div>
      </header>

      <main>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-700 mb-2">What do you want to do today?</h2>
          <p className="text-gray-500">Choose your path to knowledge and fun!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div
            onClick={handlePlayGamesClick}
            className={`bg-gradient-to-br ${
              gamesUnlocked ? 'from-green-400 to-teal-500' : 'from-orange-400 to-red-500'
            } p-8 rounded-2xl shadow-lg text-white text-center cursor-pointer transform hover:scale-105 transition-transform duration-300 relative ${
              !gamesUnlocked ? 'opacity-60' : ''
            }`}
          >
            {!gamesUnlocked && (
              <div className="absolute top-2 right-2 text-2xl" title="Locked">
                🔒
              </div>
            )}
            <h3 className="text-4xl font-bold mb-2">Play Games</h3>
            <p>
              {gamesUnlocked
                ? 'The Game Zone is unlocked! Have fun!'
                : 'Complete a lesson to unlock!'}
            </p>
          </div>

          <div
            onClick={() =>
              document.getElementById('grade-section')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="bg-gradient-to-br from-cyan-400 to-blue-500 p-8 rounded-2xl shadow-lg text-white text-center cursor-pointer transform hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-4xl font-bold mb-2">Start Learning</h3>
            <p>Dive into your subjects and ace your tests.</p>
          </div>
        </div>

        <section
          id="grade-section"
          className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg"
        >
          <h2 className="text-3xl font-bold text-center text-gray-700 mb-6">Choose Your Class</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[6, 7, 8, 9, 10, 11, 12].map((grade) => (
              <button
                key={grade}
                onClick={() => onSelectGrade(grade)}
                className="p-6 bg-green-500 text-white font-bold text-2xl rounded-xl shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 transform hover:-translate-y-1 transition-all duration-200"
              >
                {grade}th
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
