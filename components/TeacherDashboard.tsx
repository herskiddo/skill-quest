import React, { useContext, useMemo } from 'react';
import type { View, User } from '../types';
import { SUBJECT_DATA, AVATARS } from '../constants';
import { UserContext } from '../App';

interface TeacherDashboardProps {
  students: User[];
  setView: (view: View) => void;
}

const SubjectProgressChart: React.FC<{ students: User[] }> = ({ students }) => {
  const subjectCompletions = useMemo(() => {
    const completions = new Map<string, number>();
    const allSubjects = new Set<string>();

    // Get all unique subject names
    Object.values(SUBJECT_DATA).forEach(gradeSubjects => {
      gradeSubjects.forEach(subject => allSubjects.add(subject.name));
    });
    
    // Initialize map
    allSubjects.forEach(subjectName => completions.set(subjectName, 0));
    
    // Count completions
    students.forEach(student => {
      student.certificates.forEach(cert => {
        if (completions.has(cert.topic)) {
          completions.set(cert.topic, completions.get(cert.topic)! + 1);
        }
      });
    });
    
    return Array.from(completions.entries());
  }, [students]);

  if (students.length === 0) return null;

  const totalStudents = students.length;

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-700 mb-4">Subject-wise Completion</h3>
      <div className="flex items-end justify-center gap-4 p-4 bg-gray-100 rounded-lg h-64 overflow-x-auto">
        {subjectCompletions.map(([subject, count]) => {
          const percentage = totalStudents > 0 ? (count / totalStudents) * 100 : 0;
          return (
            <div key={subject} className="flex flex-col items-center flex-shrink-0 w-20 text-center">
              <span className="text-sm font-bold">{count}</span>
              <div
                className="w-10 bg-blue-500 rounded-t-md mt-1"
                style={{ height: `${percentage}%` }}
                title={`${count} out of ${totalStudents} students completed`}
              ></div>
              <span className="text-xs mt-2 break-words">{subject}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Leaderboard: React.FC<{ students: User[] }> = ({ students }) => {
  const topStudents = useMemo(() => {
    return [...students]
      .sort((a, b) => b.points - a.points)
      .slice(0, 10);
  }, [students]);

  const medalEmojis = ['🥇', '🥈', '🥉'];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-700 mb-6">Top Students Leaderboard</h2>
      {topStudents.length > 0 ? (
        <div className="space-y-4">
          {topStudents.map((student, index) => {
            const avatarUrl = AVATARS.find(a => a.id === student.avatarId)?.url || AVATARS[0].url;
            return (
              <div key={student.email} className="flex items-center bg-gray-100 p-3 rounded-lg shadow-sm">
                <div className="w-12 text-2xl font-bold text-center">
                  {index < 3 ? medalEmojis[index] : `#${index + 1}`}
                </div>
                <img src={avatarUrl} alt={student.name} className="w-12 h-12 rounded-full mx-4 border-2 border-gray-300" />
                <div className="flex-grow">
                  <p className="font-semibold text-gray-800">{student.name}</p>
                  <p className="text-sm text-gray-500">Grade {student.grade}</p>
                </div>
                <div className="text-lg font-bold text-yellow-600">
                  {student.points} ✨
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-center text-gray-500 p-8">No student data to rank yet.</p>
      )}
    </div>
  );
};


const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ students, setView }) => {
  const { user, setUser } = useContext(UserContext);

  const handleLogout = () => {
    setUser(null);
    setView('login');
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-gray-50 min-h-screen">
      <header className="flex justify-between items-center bg-white p-4 rounded-xl shadow-md mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome, {user?.name}!</h1>
          <p className="text-gray-500">Here is your overview of student progress.</p>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
        >
          Log Out
        </button>
      </header>

      <main className="space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-gray-700 mb-6">Student Assessment Progress</h2>
                
                <div className="flex justify-end space-x-4 mb-4 text-sm">
                <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-500 rounded-sm mr-2"></div>
                    <span>Completed</span>
                </div>
                <div className="flex items-center">
                    <div className="w-4 h-4 bg-gray-300 rounded-sm mr-2"></div>
                    <span>Pending</span>
                </div>
                </div>

                <div className="space-y-6">
                {students.length > 0 ? students.map(student => {
                    const totalAssessments = SUBJECT_DATA[student.grade]?.length || 6;
                    const assessmentsCompleted = student.certificates.length;
                    const completedPercentage = totalAssessments > 0 ? (assessmentsCompleted / totalAssessments) * 100 : 0;
                    
                    return (
                    <div key={student.email} className="border-b border-gray-200 pb-4 last:border-b-0">
                        <div className="flex justify-between items-center mb-2">
                        <p className="font-semibold text-lg text-gray-800">{student.name} <span className="text-sm font-normal text-gray-500">(Grade {student.grade})</span></p>
                        <p className="text-gray-600 font-medium">{assessmentsCompleted} / {totalAssessments}</p>
                        </div>
                        <div className="w-full bg-gray-300 rounded-full h-4">
                        <div 
                            className="bg-green-500 h-4 rounded-full" 
                            style={{ width: `${completedPercentage}%` }}
                            title={`Completed: ${completedPercentage.toFixed(0)}%`}
                        ></div>
                        </div>
                    </div>
                    );
                }) : (
                    <p className="text-center text-gray-500 p-8">No student data available yet. Students will appear here after they log in for the first time.</p>
                )}
                </div>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                <Leaderboard students={students} />
            </div>
        </div>
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
            <SubjectProgressChart students={students} />
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;