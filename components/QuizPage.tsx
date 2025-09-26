import React, { useState } from 'react';
import type { Subject } from '../types';
import { playSound } from '../utils/sound';

interface QuizPageProps {
  subject: Subject;
  onComplete: (score: number) => void;
  onBack: () => void;
}

const QuizPage: React.FC<QuizPageProps> = ({ subject, onComplete, onBack }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: number]: string}>({});
  const [showVideo, setShowVideo] = useState(true);

  const handleSelectAnswer = (questionIndex: number, answer: string) => {
    if (selectedAnswers[questionIndex] !== undefined) return; // Already answered

    setSelectedAnswers(prev => ({ ...prev, [questionIndex]: answer }));
    const isCorrect = subject.quiz[questionIndex].correctAnswer === answer;
    if (isCorrect) {
        playSound('correctAnswer');
    } else {
        playSound('wrongAnswer');
    }
  };

  const handleSubmit = () => {
    let score = 0;
    subject.quiz.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        score++;
      }
    });
    onComplete(score);
  };
  
  if (showVideo) {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <button onClick={onBack} className="mb-4 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">&larr; Back to Subjects</button>
            <h1 className="text-3xl font-bold text-center mb-4">Watch the Lesson: {subject.name}</h1>
            <div className="aspect-w-16 aspect-h-9 mb-6">
              <iframe 
                src={subject.videoUrl} 
                title={subject.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full rounded-lg shadow-2xl"
                style={{height: '500px'}}
              ></iframe>
            </div>
            <button onClick={() => setShowVideo(false)} className="w-full py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-colors">I've Watched, Start Quiz!</button>
        </div>
    );
  }

  const currentQuestion = subject.quiz[currentQuestionIndex];
  const isQuestionAnswered = selectedAnswers[currentQuestionIndex] !== undefined;

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-2">Quiz: {subject.name}</h1>
      <p className="text-center text-gray-500 mb-8">Question {currentQuestionIndex + 1} of {subject.quiz.length}</p>
      
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-6">{currentQuestion.question}</h2>
        <div className="space-y-4">
          {currentQuestion.options.map((option) => {
            const isCorrect = currentQuestion.correctAnswer === option;
            const isSelected = selectedAnswers[currentQuestionIndex] === option;
            
            let buttonClass = '';
            if (isQuestionAnswered) {
                if (isCorrect) {
                    buttonClass = 'bg-green-200 border-green-500 text-green-800 font-bold';
                } else if (isSelected) {
                    buttonClass = 'bg-red-200 border-red-500 text-red-800';
                } else {
                    buttonClass = 'bg-gray-100 border-gray-200 opacity-70 cursor-not-allowed';
                }
            } else {
                buttonClass = 'bg-gray-100 border-gray-200 hover:bg-blue-100';
            }

            return (
              <button
                key={option}
                onClick={() => handleSelectAnswer(currentQuestionIndex, option)}
                disabled={isQuestionAnswered}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${buttonClass}`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between mt-8">
        {currentQuestionIndex > 0 && (
          <button onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)} className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">Previous</button>
        )}
        <div className="flex-grow"></div>
        {currentQuestionIndex < subject.quiz.length - 1 ? (
          <button onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)} className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600" disabled={!isQuestionAnswered}>Next</button>
        ) : (
          <button onClick={handleSubmit} className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600" disabled={!isQuestionAnswered}>Submit</button>
        )}
      </div>
    </div>
  );
};

export default QuizPage;