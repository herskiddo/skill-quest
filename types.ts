import type { ReactNode } from "react";

export interface Avatar {
  id: number;
  url: string;
}

export interface User {
  name: string;
  email: string;
  grade: number; // 0 for non-students
  points: number;
  avatarId: Avatar['id'];
  unlockedAvatarIds: Avatar['id'][];
  certificates: Certificate[];
  designation?: 'Principal' | 'HOD' | 'Vice Principal';
}

export interface Certificate {
  id: string;
  topic: string;
  grade: number;
  date: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Subject {
  name: string;
  icon: JSX.Element;
  description: string;
  videoUrl: string;
  quiz: QuizQuestion[];
}

export type View =
  | 'login'
  | 'home'
  | 'subjects'
  | 'quiz'
  | 'certificate'
  | 'games'
  | 'profile'
  | 'farming_game'
  | 'puzzle_game'
  | 'blocks_game'
  | 'fruit_slice_game'
  | 'forgot_password'
  | 'teacher_dashboard'
  | 'management_dashboard';

export interface FarmPlot {
  crop: 'wheat' | 'corn' | 'carrot' | null;
  stage: number; // 0: seeded, 1-3: growing, 4: ready
  watered: boolean;
}
