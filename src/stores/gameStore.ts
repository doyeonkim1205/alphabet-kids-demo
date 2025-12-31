import { create } from 'zustand';

export interface GameLog {
  id: string;
  userName: string;
  stageId: number;
  stageName: string;
  startTime: Date;
  endTime?: Date;
  correctCount: number;
  totalCount: number;
  attempts: number;
  feedback: string;
}

interface User {
  name: string;
  isGuest: boolean;
}

interface GameState {
  user: User | null;
  currentStage: number | null;
  score: number;
  correctAnswers: number;
  totalAttempts: number;
  gameLogs: GameLog[];
  currentGameLog: GameLog | null;
  
  setUser: (user: User | null) => void;
  setCurrentStage: (stage: number | null) => void;
  incrementScore: () => void;
  incrementCorrect: () => void;
  incrementAttempts: () => void;
  resetGame: () => void;
  startGameLog: (stageId: number, stageName: string) => void;
  endGameLog: (feedback: string) => void;
  addGameLog: (log: GameLog) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  user: null,
  currentStage: null,
  score: 0,
  correctAnswers: 0,
  totalAttempts: 0,
  gameLogs: [],
  currentGameLog: null,

  setUser: (user) => set({ user }),
  setCurrentStage: (stage) => set({ currentStage: stage }),
  incrementScore: () => set((state) => ({ score: state.score + 10 })),
  incrementCorrect: () => set((state) => ({ correctAnswers: state.correctAnswers + 1 })),
  incrementAttempts: () => set((state) => ({ totalAttempts: state.totalAttempts + 1 })),
  resetGame: () => set({ score: 0, correctAnswers: 0, totalAttempts: 0, currentGameLog: null }),
  
  startGameLog: (stageId, stageName) => {
    const user = get().user;
    const log: GameLog = {
      id: Date.now().toString(),
      userName: user?.name || 'Guest',
      stageId,
      stageName,
      startTime: new Date(),
      correctCount: 0,
      totalCount: 5,
      attempts: 0,
      feedback: '',
    };
    set({ currentGameLog: log });
  },
  
  endGameLog: (feedback) => {
    const currentLog = get().currentGameLog;
    if (currentLog) {
      const completedLog: GameLog = {
        ...currentLog,
        endTime: new Date(),
        correctCount: get().correctAnswers,
        attempts: get().totalAttempts,
        feedback,
      };
      set((state) => ({
        gameLogs: [...state.gameLogs, completedLog],
        currentGameLog: null,
      }));
    }
  },
  
  addGameLog: (log) => set((state) => ({ gameLogs: [...state.gameLogs, log] })),
}));

export const STAGES = [
  {
    id: 1,
    name: 'Stage 1',
    title: '친절한 선생님',
    emoji: '🌟',
    color: 'from-yellow-400 to-orange-400',
    persona: '따뜻하고 격려하는 선생님',
    description: '항상 칭찬과 격려로 응원해요!',
  },
  {
    id: 2,
    name: 'Stage 2',
    title: '재미있는 친구',
    emoji: '🎉',
    color: 'from-pink-400 to-purple-400',
    persona: '유쾌하고 재미있는 친구',
    description: '재미있는 이야기로 함께 배워요!',
  },
  {
    id: 3,
    name: 'Stage 3',
    title: '꼼꼼한 코치',
    emoji: '📚',
    color: 'from-blue-400 to-cyan-400',
    persona: '차분하고 체계적인 코치',
    description: '차근차근 자세히 알려줘요!',
  },
  {
    id: 4,
    name: 'Stage 4',
    title: '신나는 응원단',
    emoji: '🎊',
    color: 'from-green-400 to-teal-400',
    persona: '열정적인 응원단장',
    description: '힘차게 응원하며 함께해요!',
  },
  {
    id: 5,
    name: 'Stage 5',
    title: '지혜로운 멘토',
    emoji: '🦉',
    color: 'from-indigo-400 to-purple-400',
    persona: '지혜롭고 사려깊은 멘토',
    description: '깊이 있는 조언을 해줘요!',
  },
];

export const ALPHABETS = ['A', 'B', 'C', 'D', 'E'];
