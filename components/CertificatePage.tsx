import React, { useContext, useState } from 'react';
import type { Certificate, Avatar } from '../types';
import { UserContext } from '../App';
import { playSound } from '../utils/sound';

interface CertificatePageProps {
  certificate: Certificate;
  newlyUnlockedAvatar: Avatar | null;
  onBack: () => void;
}

const Firework: React.FC<{left: string, top: string, delay: string, color: string}> = ({left, top, delay, color}) => {
    return <div className="firework" style={{ left, top, animationDelay: delay, backgroundColor: color }}></div>;
}

const CertificatePage: React.FC<CertificatePageProps> = ({ certificate, newlyUnlockedAvatar, onBack }) => {
  const { user } = useContext(UserContext);
  const [fireworks, setFireworks] = useState<JSX.Element[]>([]);
  const [isRevealed, setIsRevealed] = useState(false);

  const handleReveal = () => {
    setIsRevealed(true);
    playSound('certificate');
    const newFireworks = Array.from({ length: 30 }).map((_, i) => {
        const colors = ['#FFC700', '#FF0000', '#2E3192', '#44C4A1'];
        return <Firework 
            key={i} 
            left={`${Math.random() * 100}%`} 
            top={`${Math.random() * 100}%`} 
            delay={`${Math.random() * 1.5}s`}
            color={colors[Math.floor(Math.random() * colors.length)]}
        />;
    });
    setFireworks(newFireworks);
  };
  
  if (!isRevealed) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-4">
            <h1 className="text-5xl font-bold text-gray-800 mb-4 animate-pulse">You did it!</h1>
            <p className="text-2xl text-gray-600 mb-8">You've passed the quiz and earned a new certificate.</p>
            <button 
                onClick={handleReveal} 
                className="px-10 py-5 bg-yellow-400 text-gray-800 font-bold text-2xl rounded-xl shadow-lg transform hover:scale-110 transition-transform duration-300"
            >
                🎉 Reveal My Certificate 🎉
            </button>
        </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gray-100 overflow-hidden p-4">
        {fireworks}
      <div className="z-10 bg-gray-800 text-white p-10 rounded-2xl shadow-2xl w-full max-w-3xl border-8 border-yellow-400 text-center relative">
        <h1 className="text-5xl font-bold text-yellow-400 mb-4">Congratulations!</h1>
        <p className="text-xl text-gray-300 mb-2">This certificate is awarded to</p>
        <h2 className="text-4xl font-serif text-white mb-6">{user?.name}</h2>
        <p className="text-xl text-gray-300 mb-2">for successfully completing the course on</p>
        <h3 className="text-3xl font-semibold text-purple-400 mb-8">{certificate.topic} (Grade {certificate.grade})</h3>
        
        {newlyUnlockedAvatar && (
            <div className="mt-8 p-4 bg-purple-900/50 rounded-lg border-2 border-purple-400">
                <h4 className="text-2xl font-bold text-purple-300 mb-3 animate-pulse">New Avatar Unlocked!</h4>
                <img src={newlyUnlockedAvatar.url} alt="New Avatar" className="w-24 h-24 rounded-full mx-auto border-4 border-white shadow-lg" />
            </div>
        )}

        <p className="text-gray-400 mt-8">Awarded on: {certificate.date}</p>
        <div className="absolute top-4 right-4 text-yellow-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.54 7.78h8.2l-6.62 4.8L18.66 22 12 17.22 5.34 22l2.54-7.42L1.26 9.78h8.2L12 2z"/></svg>
        </div>
         <div className="absolute bottom-4 left-4 text-gray-400 font-mono text-xs">
            Gyanodya Learning Platform
        </div>
        <button onClick={onBack} className="mt-10 px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">Claim Rewards & Go Home</button>
      </div>
    </div>
  );
};

export default CertificatePage;