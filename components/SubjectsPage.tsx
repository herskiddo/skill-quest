
import React from 'react';
import type { Subject } from '../types';
import { SUBJECT_DATA } from '../constants';

interface SubjectsPageProps {
  grade: number;
  onSelectSubject: (subject: Subject) => void;
  onBack: () => void;
}

const SubjectsPage: React.FC<SubjectsPageProps> = ({ grade, onSelectSubject, onBack }) => {
  const subjects = SUBJECT_DATA[grade] || [];

  return (
    <div className="p-8">
      <button onClick={onBack} className="mb-8 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition-colors">&larr; Back to Home</button>
      <h1 className="text-4xl font-bold text-center mb-8">Subjects for Class {grade}</h1>
      
      {subjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subjects.map((subject) => (
            <div key={subject.name} className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
              <div className="text-blue-500 mb-4">{React.cloneElement(subject.icon, {width: 48, height: 48})}</div>
              <h2 className="text-2xl font-bold mb-2">{subject.name}</h2>
              <p className="text-gray-600 mb-4 flex-grow">{subject.description}</p>
              <button onClick={() => onSelectSubject(subject)} className="mt-auto w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold">Start Lesson</button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No subjects available for this grade yet.</p>
      )}
    </div>
  );
};

export default SubjectsPage;
