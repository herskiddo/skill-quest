
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import type { User, View, Subject, Certificate, Avatar } from './types';
import { SUBJECT_DATA, AVATARS } from './constants';

import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';
import SubjectsPage from './components/SubjectsPage';
import QuizPage from './components/QuizPage';
import CertificatePage from './components/CertificatePage';
import GamesPage from './components/GamesPage';
import ProfilePage from './components/ProfilePage';
import FarmingGame from './components/FarmingGame';
import PuzzleGame from './components/PuzzleGame';
import BuildingBlocksGame from './components/BuildingBlocksGame';
import FruitSliceGame from './components/FruitSliceGame';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import TeacherDashboard from './components/TeacherDashboard';
import ManagementDashboard from './components/ManagementDashboard';


export const UserContext = React.createContext<{
  user: User | null;
  updateUser: (updatedUser: Partial<User>) => void;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  gameAccessUntil: number | null;
}>({ user: null, updateUser: () => {}, setUser: () => {}, gameAccessUntil: null });

type Role = 'student' | 'teacher' | 'management';
type LoginDetails = {
    name: string;
    email: string;
    designation?: 'Principal' | 'HOD' | 'Vice Principal';
};


const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    try {
      const savedUsers = localStorage.getItem('allUsers');
      return savedUsers ? JSON.parse(savedUsers) : [];
    } catch (error) {
      console.error('Failed to parse users from localStorage', error);
      return [];
    }
  });
  const [currentView, setCurrentView] = useState<View>('login');
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [gameAccessUntil, setGameAccessUntil] = useState<number | null>(null);
  const [rewardToShow, setRewardToShow] = useState<{ certificate: Certificate; avatar: Avatar | null } | null>(null);


  const updateUser = useCallback((updatedUserData: Partial<User>) => {
    setUser((prevUser) => {
      if (!prevUser) return null;
      const updatedUser = { ...prevUser, ...updatedUserData };
      
      setAllUsers(prevAllUsers => 
          prevAllUsers.map(u => u.email === updatedUser.email ? updatedUser : u)
      );
      
      return updatedUser;
    });
  }, []);

  useEffect(() => {
    if (!gameAccessUntil) return;

    const timer = setInterval(() => {
      if (Date.now() > gameAccessUntil) {
        setGameAccessUntil(null);
        if (currentView.includes('_game') || currentView === 'games') {
            alert("Time's up! Complete another lesson to play again.");
            setCurrentView('home');
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [gameAccessUntil, currentView]);

  useEffect(() => {
    try {
        localStorage.setItem('allUsers', JSON.stringify(allUsers));
    } catch (error) {
        console.error('Failed to save users to localStorage', error);
    }
  }, [allUsers]);

  const userContextValue = useMemo(() => ({ user, updateUser, setUser, gameAccessUntil }), [user, updateUser, gameAccessUntil]);

  const handleLogin = (role: Role, details: LoginDetails) => {
    const { name, email, designation } = details;
    if (role === 'teacher') {
        const teacherUser: User = {
            name, email, grade: 0,
            points: 0, certificates: [], avatarId: 1, unlockedAvatarIds: [1]
        };
        setUser(teacherUser);
        setCurrentView('teacher_dashboard');
    } else if (role === 'management') {
        const mgmtUser: User = {
            name, email, designation, grade: 0,
            points: 0, certificates: [], avatarId: 1, unlockedAvatarIds: [1]
        };
        setUser(mgmtUser);
        setCurrentView('management_dashboard');
    } else if (role === 'student') {
        let student = allUsers.find(u => u.email === email);
        if (student) {
            setUser(student);
        } else {
            const newStudent: User = {
                name, email, grade: 6,
                points: 0, avatarId: 1, unlockedAvatarIds: [1], certificates: [],
            };
            setAllUsers(prevUsers => [...prevUsers, newStudent]);
            setUser(newStudent);
        }
        setCurrentView('home');
    }
  };

  const handleSelectGrade = (grade: number) => {
    setSelectedGrade(grade);
    setCurrentView('subjects');
  };

  const handleSelectSubject = (subject: Subject) => {
    setSelectedSubject(subject);
    setCurrentView('quiz');
  };
  
  const handleQuizComplete = (score: number) => {
    if (user && selectedSubject && selectedGrade) {
      if(score / selectedSubject.quiz.length > 0.7) { // Pass if > 70%
        const newCertificate: Certificate = {
            id: `${Date.now()}`,
            topic: selectedSubject.name,
            grade: selectedGrade,
            date: new Date().toLocaleDateString(),
        };

        const nextAvatarToUnlock = AVATARS.find(avatar => !user.unlockedAvatarIds.includes(avatar.id)) || null;
        let newUnlockedIds = user.unlockedAvatarIds;
        if (nextAvatarToUnlock) {
            newUnlockedIds = [...user.unlockedAvatarIds, nextAvatarToUnlock.id];
        }

        updateUser({
            points: user.points + 100,
            certificates: [...user.certificates, newCertificate],
            unlockedAvatarIds: newUnlockedIds,
        });
        
        setRewardToShow({ certificate: newCertificate, avatar: nextAvatarToUnlock });
        setCurrentView('certificate');
      } else {
        alert("You didn't pass. Please try again after reviewing the material.");
        setCurrentView('subjects');
      }
    }
  };

  const renderContent = () => {
    const students = allUsers.filter(u => u.grade > 0);
    switch (currentView) {
      case 'login':
        return <LoginPage onLogin={handleLogin} setView={setCurrentView} />;
      case 'forgot_password':
        return <ForgotPasswordPage setView={setCurrentView} />;
      case 'teacher_dashboard':
        return <TeacherDashboard students={students} setView={setCurrentView} />;
      case 'management_dashboard':
        return <ManagementDashboard students={students} setView={setCurrentView} />;
      case 'home':
        return <HomePage onSelectGrade={handleSelectGrade} setView={setCurrentView} />;
      case 'subjects':
        return <SubjectsPage grade={selectedGrade!} onSelectSubject={handleSelectSubject} onBack={() => setCurrentView('home')} />;
      case 'quiz':
        return <QuizPage subject={selectedSubject!} onComplete={handleQuizComplete} onBack={() => setCurrentView('subjects')} />;
      case 'certificate':
        if (!rewardToShow) {
            setCurrentView('home');
            return null;
        }
        return <CertificatePage 
                    certificate={rewardToShow.certificate} 
                    newlyUnlockedAvatar={rewardToShow.avatar}
                    onBack={() => {
                        setGameAccessUntil(Date.now() + 3 * 60 * 1000); // Start timer on claim
                        setRewardToShow(null);
                        setCurrentView('home');
                    }} />;
      case 'games':
        return <GamesPage setView={setCurrentView} onBack={() => setCurrentView('home')} />;
      case 'profile':
        return <ProfilePage onBack={() => setCurrentView('home')} />;
      case 'farming_game':
        return <FarmingGame onBack={() => setCurrentView('games')} />;
      case 'puzzle_game':
        return <PuzzleGame onBack={() => setCurrentView('games')} />;
      case 'blocks_game':
        return <BuildingBlocksGame onBack={() => setCurrentView('games')} />;
      case 'fruit_slice_game':
        return <FruitSliceGame onBack={() => setCurrentView('games')} />;
      default:
        return <LoginPage onLogin={handleLogin} setView={setCurrentView} />;
    }
  };

  return (
    <UserContext.Provider value={userContextValue}>
      <div className="bg-blue-50 min-h-screen text-gray-800 font-sans">
        {renderContent()}
      </div>
    </UserContext.Provider>
  );
};

export default App;
