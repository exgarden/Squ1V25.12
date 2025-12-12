import { LucideIcon } from "lucide-react";

// User Types
export interface User {
  id: string;
  email: string;
  displayName: string;
  avatar?: string;
  level: number;
  xp: number;
  streak: number;
  completedLessons: string[];
  achievements: string[];
  escrowBalance: number;
  createdAt: Date;
  lastLoginAt: Date;
}

// Lesson Types
export type DifficultyLevel = "beginner" | "intermediate" | "advanced";
export type LessonCategory = 
  | "money-fundamentals"
  | "banking-budgeting"
  | "advanced-banking"
  | "investing-basics"
  | "crypto";

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: LessonCategory;
  difficulty: DifficultyLevel;
  icon: LucideIcon;
  duration: string;
  xpReward: number;
  order: number;
  isLocked: boolean;
  prerequisites: string[];
  topics: string[];
  content?: LessonContent[];
}

export interface LessonContent {
  id: string;
  type: "text" | "image" | "video" | "interactive" | "finny-tip";
  content: string;
  finnyMessage?: string;
}

// Quiz Types
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  finnyHint?: string;
}

export interface Quiz {
  id: string;
  lessonId: string;
  questions: QuizQuestion[];
  passingScore: number;
  xpBonus: number;
}

// Achievement Types
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  category: "learning" | "streak" | "quiz" | "milestone" | "social";
  requirement: {
    type: string;
    value: number;
  };
  unlocked: boolean;
}

// Progress Types
export interface UserProgress {
  lessonId: string;
  completed: boolean;
  completedAt?: Date;
  quizScore?: number;
  timeSpent: number;
}

// Finny Types
export interface FinnyMessage {
  id: string;
  type: "greeting" | "tip" | "encouragement" | "celebration" | "hint" | "warning";
  message: string;
  trigger: string;
  emoji?: string;
}

// Level System
export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  maxXp: number;
  badge: string;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, title: "Money Newbie", minXp: 0, maxXp: 500, badge: "🌱" },
  { level: 2, title: "Penny Pincher", minXp: 501, maxXp: 1500, badge: "💰" },
  { level: 3, title: "Budget Boss", minXp: 1501, maxXp: 3000, badge: "📊" },
  { level: 4, title: "Savings Star", minXp: 3001, maxXp: 5000, badge: "⭐" },
  { level: 5, title: "Bronze Scholar", minXp: 5001, maxXp: 8000, badge: "🥉" },
  { level: 6, title: "Silver Investor", minXp: 8001, maxXp: 12000, badge: "🥈" },
  { level: 7, title: "Gold Guardian", minXp: 12001, maxXp: 17000, badge: "🥇" },
  { level: 8, title: "Crypto Explorer", minXp: 17001, maxXp: 23000, badge: "🚀" },
  { level: 9, title: "Finance Master", minXp: 23001, maxXp: 30000, badge: "🎓" },
  { level: 10, title: "Money Mogul", minXp: 30001, maxXp: Infinity, badge: "👑" },
];

// XP Rewards
export const XP_REWARDS = {
  COMPLETE_LESSON: 100,
  ACE_QUIZ: 50,
  DAILY_LOGIN: 10,
  WEEKLY_STREAK: 100,
  COMPLETE_MODULE: 200,
  REFER_FRIEND: 500,
  FIRST_LESSON: 50,
} as const;

// Helper Functions
export function getLevelFromXp(xp: number): LevelInfo {
  return LEVELS.find(level => xp >= level.minXp && xp <= level.maxXp) || LEVELS[0];
}

export function getXpProgress(xp: number): { current: number; required: number; percentage: number } {
  const level = getLevelFromXp(xp);
  const current = xp - level.minXp;
  const required = level.maxXp - level.minXp;
  const percentage = Math.min((current / required) * 100, 100);
  return { current, required, percentage };
}
