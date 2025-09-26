
import React, { useContext } from 'react';
import { UserContext } from '../App';
import { AVATARS } from '../constants';

interface ProfilePageProps {
  onBack: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onBack }) => {
  const { user, updateUser } = useContext(UserContext);

  if (!user) return null;
  
  const handleAvatarSelect = (avatarId: number) => {
    if (user.unlockedAvatarIds.includes(avatarId)) {
      updateUser({ avatarId });
    } else {
      alert("You haven't unlocked this avatar yet!");
    }
  };

  const currentAvatarUrl = AVATARS.find(a => a.id === user.avatarId)?.url;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <button onClick={onBack} className="mb-8 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">&larr; Back to Home</button>
      
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
        <img src={currentAvatarUrl} alt="Current Avatar" className="w-32 h-32 rounded-full mx-auto mb-4 border-8 border-yellow-400" />
        <h1 className="text-4xl font-bold">{user.name}</h1>
        <p className="text-lg text-gray-500 mb-2">{user.email}</p>
        <p className="text-2xl font-semibold text-yellow-600">✨ {user.points} Points</p>
      </div>

      <div className="mt-10 bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center">My Avatars</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {AVATARS.map(avatar => {
            const isUnlocked = user.unlockedAvatarIds.includes(avatar.id);
            const isSelected = user.avatarId === avatar.id;
            return (
              <div 
                key={avatar.id}
                onClick={() => handleAvatarSelect(avatar.id)}
                className={`relative rounded-full p-1 cursor-pointer transition-all duration-200 ${isSelected ? 'ring-4 ring-blue-500' : ''} ${!isUnlocked ? 'opacity-40' : 'hover:scale-110'}`}
              >
                <img src={avatar.url} alt={`Avatar ${avatar.id}`} className="w-full h-full rounded-full" />
                {!isUnlocked && <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center text-white text-2xl">🔒</div>}
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="mt-10 bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center">My Certificates</h2>
        {user.certificates.length > 0 ? (
          <ul className="space-y-4">
            {user.certificates.map(cert => (
              <li key={cert.id} className="bg-green-100 p-4 rounded-lg flex items-center justify-between">
                <div>
                  <p className="font-bold text-green-800">🏆 {cert.topic}</p>
                  <p className="text-sm text-gray-600">Grade {cert.grade} - Earned on {cert.date}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500">You haven't earned any certificates yet. Complete a quiz to get one!</p>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
