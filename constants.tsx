import React from 'react';
import type { Subject, Avatar } from './types';

export const AVATARS: Avatar[] = [
  { id: 1, url: 'https://picsum.photos/seed/avatar1/100' },
  { id: 2, url: 'https://picsum.photos/seed/avatar2/100' },
  { id: 3, url: 'https://picsum.photos/seed/avatar3/100' },
  { id: 4, url: 'https://picsum.photos/seed/avatar5/100' },
  { id: 5, url: 'https://picsum.photos/seed/avatar5/100' },
  { id: 6, url: 'https://picsum.photos/seed/avatar6/100' },
];

export const POINTS_FOR_AVATAR = 500;

const BookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path></svg>;
const FlaskIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6"></path><path d="M10 9h4"></path><path d="M10 3v6l-4 11h12l-4-11V3Z"></path></svg>;
const SigmaIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 7V4H6v3"></path><path d="M18 17v3H6v-3"></path><path d="M6 12h12"></path><path d="m6 7 12 10"></path><path d="m6 17 12-10"></path></svg>;
const GlobeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>;
const AtomIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"></path><path d="M3.8 20.2c-2.04-2.03-.02-7.36 4.5-11.9 4.54-4.52 9.87-6.54 11.9-4.5 2.04 2.03.02 7.36-4.5 11.9-4.54 4.52-9.87-6.54-11.9-4.5Z"></path></svg>;
const DnaIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 15c6.667-6 13.333 0 20-6"></path><path d="M2 9c6.667 6 13.333 0 20 6"></path></svg>;


const dummyQuiz = (topic: string) => Array.from({ length: 10 }, (_, i) => ({
  question: `Question ${i + 1}: What is a fundamental aspect of ${topic}?`,
  options: [`${topic} Option A`, `${topic} Option B`, `${topic} Option C`, `${topic} Option D`],
  correctAnswer: `${topic} Option A`,
}));

const videoUrl = 'https://www.youtube.com/embed/videoseries?list=PL687_nS-d1b-z22y8vifLqK3Ie1s_a5fx';

const grade6mathQuiz = [
  { question: 'What is the smallest 6-digit number?', options: ['100001', '100000', '999999', '111111'], correctAnswer: '100000' },
  { question: 'How many lakhs make one million?', options: ['1', '10', '100', '1000'], correctAnswer: '10' },
  { question: "The Roman numeral 'C' represents which number?", options: ['50', '100', '500', '1000'], correctAnswer: '100' },
  { question: 'What is the estimated sum of 439 + 334 by rounding to the nearest hundred?', options: ['700', '800', '770', '773'], correctAnswer: '700' },
  { question: 'Which number is greater: 5,98,765 or 5,99,102?', options: ['5,98,765', '5,99,102', 'They are equal', 'Cannot be determined'], correctAnswer: '5,99,102' },
  { question: 'What is the place value of 7 in 87,65,432?', options: ['7 Thousand', '7 Lakhs', '70 Lakhs', '7 Hundred'], correctAnswer: '7 Lakhs' },
  { question: 'How would you write 73,75,307 in words using the Indian System of Numeration?', options: ['Seventy-three lakh, seventy-five thousand, three hundred seven', 'Seven million, three hundred seventy-five thousand, three hundred seven', 'Seven crore, thirty-seven lakh, five thousand, three hundred seven', 'Seventy-three thousand, seventy-five hundred, three hundred seven'], correctAnswer: 'Seventy-three lakh, seventy-five thousand, three hundred seven' },
  { question: 'What is 1 kilometer equal to in meters?', options: ['10 m', '100 m', '1000 m', '10000 m'], correctAnswer: '1000 m' },
  { question: 'The Roman numeral for 40 is...', options: ['XXXX', 'LX', 'XL', 'IV'], correctAnswer: 'XL' },
  { question: 'What is the predecessor of 10000?', options: ['10001', '9999', '9990', '9000'], correctAnswer: '9999' },
];

const grade7scienceQuiz = [
    { question: 'What is the process by which green plants make their own food called?', options: ['Respiration', 'Photosynthesis', 'Transpiration', 'Decomposition'], correctAnswer: 'Photosynthesis' },
    { question: 'What are the tiny pores on the surface of leaves through which gases enter?', options: ['Stomata', 'Chlorophyll', 'Guard cells', 'Veins'], correctAnswer: 'Stomata' },
    { question: 'Which pigment is responsible for the green color of leaves?', options: ['Carotene', 'Xanthophyll', 'Chlorophyll', 'Anthocyanin'], correctAnswer: 'Chlorophyll' },
    { question: 'What are the raw materials needed for photosynthesis?', options: ['Oxygen and Water', 'Sunlight and Oxygen', 'Carbon dioxide, Water, and Sunlight', 'Carbon dioxide and Nitrogen'], correctAnswer: 'Carbon dioxide, Water, and Sunlight' },
    { question: 'Which of these is a parasitic plant that gets its food from a host plant?', options: ['Pitcher Plant', 'Mushroom', 'Cuscuta (Amarbel)', 'Lichen'], correctAnswer: 'Cuscuta (Amarbel)' },
    { question: 'The pitcher plant is an example of an...', options: ['Autotroph', 'Saprotroph', 'Parasite', 'Insectivorous plant'], correctAnswer: 'Insectivorous plant' },
    { question: 'Organisms that obtain nutrients from dead and decaying matter are called...', options: ['Saprotrophs', 'Autotrophs', 'Parasites', 'Hosts'], correctAnswer: 'Saprotrophs' },
    { question: 'What is the ultimate source of energy for all living organisms?', options: ['Water', 'Plants', 'The Sun', 'The Moon'], correctAnswer: 'The Sun' },
    { question: 'In lichens, which two organisms live in a symbiotic relationship?', options: ['Fungus and Bacteria', 'Alga and Fungus', 'Alga and Virus', 'Bacteria and Protozoa'], correctAnswer: 'Alga and Fungus' },
    { question: 'What gas is released into the atmosphere during photosynthesis?', options: ['Carbon Dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'], correctAnswer: 'Oxygen' },
];

const commonSubjects6to8 = [
  { name: 'Mathematics', icon: <SigmaIcon />, description: 'Numbers, shapes, and problem-solving.', videoUrl: 'https://www.youtube.com/embed/aF_QjNe2o28', quiz: grade6mathQuiz },
  { name: 'Science', icon: <FlaskIcon />, description: 'Exploring the natural world, from plants to planets.', videoUrl: 'https://www.youtube.com/embed/zSOSJ71_2zA', quiz: grade7scienceQuiz }, // Using G7 video for G6-8 for now
  { name: 'Social Science', icon: <GlobeIcon />, description: 'Learn about history, geography, and our society.', videoUrl, quiz: dummyQuiz('Social Science') },
  { name: 'English', icon: <BookIcon />, description: 'Improve your reading, writing, and grammar skills.', videoUrl, quiz: dummyQuiz('English') },
  { name: 'Hindi', icon: <BookIcon />, description: 'Master the Hindi language and its literature.', videoUrl, quiz: dummyQuiz('Hindi') },
  { name: 'Sanskrit', icon: <BookIcon />, description: 'Discover the ancient language of Sanskrit.', videoUrl, quiz: dummyQuiz('Sanskrit') },
];

const commonSubjects9to10 = [
  { name: 'Mathematics', icon: <SigmaIcon />, description: 'Delve into algebra, geometry, and trigonometry.', videoUrl, quiz: dummyQuiz('Mathematics') },
  { name: 'Science', icon: <FlaskIcon />, description: 'Physics, Chemistry, and Biology fundamentals.', videoUrl, quiz: dummyQuiz('Science') },
  { name: 'Social Science', icon: <GlobeIcon />, description: 'Indian history, world events, and civics.', videoUrl, quiz: dummyQuiz('Social Science') },
  { name: 'English', icon: <BookIcon />, description: 'Advanced literature analysis and composition.', videoUrl, quiz: dummyQuiz('English') },
  { name: 'Hindi', icon: <BookIcon />, description: 'Advanced Hindi grammar and literary works.', videoUrl, quiz: dummyQuiz('Hindi') },
  { name: 'Computer Applications', icon: <BookIcon />, description: 'Learn the basics of computers and IT.', videoUrl, quiz: dummyQuiz('Computer Applications') },
];

const scienceSubjects11to12 = [
    { name: 'Physics', icon: <AtomIcon />, description: 'Understand the laws of motion, energy, and the universe.', videoUrl, quiz: dummyQuiz('Physics') },
    { name: 'Chemistry', icon: <FlaskIcon />, description: 'Explore atoms, molecules, and chemical reactions.', videoUrl, quiz: dummyQuiz('Chemistry') },
    { name: 'Mathematics', icon: <SigmaIcon />, description: 'Advanced calculus, algebra, and vectors.', videoUrl, quiz: dummyQuiz('Mathematics') },
    { name: 'Biology', icon: <DnaIcon />, description: 'The study of life, from microorganisms to ecosystems.', videoUrl, quiz: dummyQuiz('Biology') },
    { name: 'English', icon: <BookIcon />, description: 'Core English language and literature skills.', videoUrl, quiz: dummyQuiz('English') },
    { name: 'Computer Science', icon: <BookIcon />, description: 'Programming, data structures, and algorithms.', videoUrl, quiz: dummyQuiz('Computer Science') },
];

export const SUBJECT_DATA: { [key: number]: Subject[] } = {
  6: commonSubjects6to8,
  7: [
    ...commonSubjects6to8.slice(0, 1), // Keep dummy math
    { name: 'Science', icon: <FlaskIcon />, description: 'Exploring the natural world, from plants to planets.', videoUrl: 'https://www.youtube.com/embed/zSOSJ71_2zA', quiz: grade7scienceQuiz },
    ...commonSubjects6to8.slice(2),
  ],
  8: commonSubjects6to8,
  9: commonSubjects9to10,
  10: commonSubjects9to10,
  11: scienceSubjects11to12,
  12: scienceSubjects11to12,
};

export const GAMES_LIST = [
  { id: 'fruit_slice_game', name: 'Fruit Slice', description: 'Slice fruits, avoid bombs!', color: 'from-red-400 to-yellow-500', implemented: true },
  { id: 'farming_game', name: 'Crop Farming', description: 'Plant, grow, and harvest crops!', color: 'from-green-400 to-blue-500', implemented: true },
  { id: 'puzzle_game', name: 'Puzzle Time', description: 'Solve the jigsaw and earn points!', color: 'from-purple-400 to-pink-500', implemented: true },
  { id: 'blocks_game', name: 'Building Blocks', description: 'Unleash your creativity.', color: 'from-yellow-400 to-orange-500', implemented: true },
  { id: 'astro_jumper', name: 'Astro Jumper', description: 'Jump between planets.', color: 'from-indigo-500 to-purple-600', implemented: false },
  { id: 'river_racer', name: 'River Racer', description: 'Navigate the rapids.', color: 'from-blue-400 to-cyan-400', implemented: false },
  { id: 'code_breaker', name: 'Code Breaker', description: 'Guess the secret code.', color: 'from-gray-700 to-gray-800', implemented: false },
  { id: 'memory_match', name: 'Memory Match', description: 'Find all the matching pairs.', color: 'from-pink-500 to-rose-500', implemented: false },
  { id: 'tower_stack', name: 'Tower Stack', description: 'Build the tallest tower.', color: 'from-amber-400 to-orange-500', implemented: false },
  { id: 'word_search', name: 'Word Search', description: 'Find hidden words.', color: 'from-lime-400 to-green-500', implemented: false },
  { id: 'chess_challenge', name: 'Chess Challenge', description: 'Checkmate the opponent.', color: 'from-slate-500 to-slate-700', implemented: false },
  { id: 'galaxy_shooter', name: 'Galaxy Shooter', description: 'Defend against alien ships.', color: 'from-fuchsia-700 to-purple-800', implemented: false },
  { id: 'bubble_pop', name: 'Bubble Pop', description: 'Pop bubbles of the same color.', color: 'from-sky-300 to-blue-400', implemented: false },
  { id: 'sudoku_sprint', name: 'Sudoku Sprint', description: 'Solve the grid against time.', color: 'from-emerald-400 to-teal-500', implemented: false },
  { id: 'trivia_time', name: 'Trivia Time', description: 'Test your general knowledge.', color: 'from-violet-500 to-fuchsia-500', implemented: false },
  { id: 'mahjong_master', name: 'Mahjong Master', description: 'Match the tiles.', color: 'from-teal-300 to-cyan-500', implemented: false },
  { id: 'pinball_pro', name: 'Pinball Pro', description: 'Keep the ball in play.', color: 'from-red-600 to-rose-700', implemented: false },
  { id: 'jungle_run', name: 'Jungle Run', description: 'Dodge obstacles and collect gems.', color: 'from-green-600 to-lime-700', implemented: false },
  { id: 'car_chaos', name: 'Car Chaos', description: 'Manage traffic at an intersection.', color: 'from-yellow-500 to-amber-600', implemented: false },
  { id: 'typing_tycoon', name: 'Typing Tycoon', description: 'Type words before they disappear.', color: 'from-blue-600 to-indigo-700', implemented: false },
  { id: 'tetris_twist', name: 'Tetris Twist', description: 'A classic with a new spin.', color: 'from-orange-500 to-red-600', implemented: false },
  { id: 'pipe_dream', name: 'Pipe Dream', description: 'Connect the pipes to make water flow.', color: 'from-cyan-600 to-sky-700', implemented: false },
  { id: 'snake_supreme', name: 'Snake Supreme', description: 'Grow the longest snake.', color: 'from-lime-500 to-emerald-600', implemented: false },
  { id: 'labyrinth_legends', name: 'Labyrinth Legends', description: 'Find your way out of the maze.', color: 'from-stone-500 to-neutral-600', implemented: false },
  { id: 'cooking_craze', name: 'Cooking Craze', description: 'Serve dishes to hungry customers.', color: 'from-rose-400 to-pink-500', implemented: false },
  { id: 'fishing_frenzy', name: 'Fishing Frenzy', description: 'Catch the biggest fish.', color: 'from-blue-300 to-sky-400', implemented: false },
  { id: 'golf_galaxy', name: 'Golf Galaxy', description: 'Putt your way through space.', color: 'from-purple-400 to-violet-500', implemented: false },
  { id: 'domino_dash', name: 'Domino Dash', description: 'A fast-paced dominoes game.', color: 'from-gray-300 to-gray-400', implemented: false },
  { id: 'archery_ace', name: 'Archery Ace', description: 'Hit the bullseye.', color: 'from-amber-600 to-yellow-700', implemented: false },
  { id: 'music_maestro', name: 'Music Maestro', description: 'Repeat the musical patterns.', color: 'from-fuchsia-400 to-pink-500', implemented: false },
];