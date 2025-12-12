import type { Achievement } from "@/types";

export const achievements: Achievement[] = [
  // Learning Achievements
  {
    id: "first-steps",
    title: "First Steps",
    description: "Complete your first lesson",
    icon: "🎯",
    xpReward: 50,
    category: "learning",
    requirement: { type: "lessons_completed", value: 1 },
    unlocked: false,
  },
  {
    id: "knowledge-seeker",
    title: "Knowledge Seeker",
    description: "Complete 10 lessons",
    icon: "📚",
    xpReward: 200,
    category: "learning",
    requirement: { type: "lessons_completed", value: 10 },
    unlocked: false,
  },
  {
    id: "money-fundamentals-master",
    title: "Money Master",
    description: "Complete all Money Fundamentals lessons",
    icon: "💰",
    xpReward: 300,
    category: "milestone",
    requirement: { type: "module_completed", value: 1 },
    unlocked: false,
  },
  {
    id: "banking-pro",
    title: "Banking Pro",
    description: "Complete all Banking & Budgeting lessons",
    icon: "🏦",
    xpReward: 400,
    category: "milestone",
    requirement: { type: "module_completed", value: 2 },
    unlocked: false,
  },
  {
    id: "crypto-explorer",
    title: "Crypto Explorer",
    description: "Complete your first crypto lesson",
    icon: "🚀",
    xpReward: 250,
    category: "learning",
    requirement: { type: "crypto_lesson", value: 1 },
    unlocked: false,
  },
  {
    id: "blockchain-believer",
    title: "Blockchain Believer",
    description: "Complete all crypto lessons",
    icon: "⛓️",
    xpReward: 500,
    category: "milestone",
    requirement: { type: "module_completed", value: 5 },
    unlocked: false,
  },

  // Quiz Achievements
  {
    id: "quiz-ace",
    title: "Quiz Ace",
    description: "Score 100% on any quiz",
    icon: "🏆",
    xpReward: 100,
    category: "quiz",
    requirement: { type: "perfect_quiz", value: 1 },
    unlocked: false,
  },
  {
    id: "quiz-master",
    title: "Quiz Master",
    description: "Score 100% on 5 quizzes",
    icon: "🎓",
    xpReward: 300,
    category: "quiz",
    requirement: { type: "perfect_quiz", value: 5 },
    unlocked: false,
  },
  {
    id: "quick-learner",
    title: "Quick Learner",
    description: "Pass a quiz on your first try",
    icon: "⚡",
    xpReward: 75,
    category: "quiz",
    requirement: { type: "first_try_pass", value: 1 },
    unlocked: false,
  },

  // Streak Achievements
  {
    id: "week-warrior",
    title: "Week Warrior",
    description: "Maintain a 7-day learning streak",
    icon: "🔥",
    xpReward: 150,
    category: "streak",
    requirement: { type: "streak", value: 7 },
    unlocked: false,
  },
  {
    id: "month-master",
    title: "Month Master",
    description: "Maintain a 30-day learning streak",
    icon: "🌟",
    xpReward: 500,
    category: "streak",
    requirement: { type: "streak", value: 30 },
    unlocked: false,
  },
  {
    id: "dedicated-learner",
    title: "Dedicated Learner",
    description: "Log in for 14 consecutive days",
    icon: "📅",
    xpReward: 250,
    category: "streak",
    requirement: { type: "streak", value: 14 },
    unlocked: false,
  },

  // Milestone Achievements
  {
    id: "level-5",
    title: "Rising Star",
    description: "Reach Level 5",
    icon: "⭐",
    xpReward: 200,
    category: "milestone",
    requirement: { type: "level", value: 5 },
    unlocked: false,
  },
  {
    id: "level-10",
    title: "Money Mogul",
    description: "Reach Level 10",
    icon: "👑",
    xpReward: 1000,
    category: "milestone",
    requirement: { type: "level", value: 10 },
    unlocked: false,
  },
  {
    id: "xp-collector",
    title: "XP Collector",
    description: "Earn 5,000 total XP",
    icon: "💎",
    xpReward: 250,
    category: "milestone",
    requirement: { type: "total_xp", value: 5000 },
    unlocked: false,
  },

  // Social Achievements
  {
    id: "social-butterfly",
    title: "Social Butterfly",
    description: "Refer your first friend",
    icon: "🦋",
    xpReward: 500,
    category: "social",
    requirement: { type: "referrals", value: 1 },
    unlocked: false,
  },
  {
    id: "community-builder",
    title: "Community Builder",
    description: "Refer 5 friends",
    icon: "🤝",
    xpReward: 1000,
    category: "social",
    requirement: { type: "referrals", value: 5 },
    unlocked: false,
  },
];

// Finny messages for achievements
export const achievementFinnyMessages: Record<string, string> = {
  "first-steps": "🎉 Amazing! You've taken your first step on your financial journey! I'm so proud of you!",
  "knowledge-seeker": "📚 Wow! 10 lessons completed! You're becoming a true financial scholar!",
  "quiz-ace": "🏆 Perfect score! You're absolutely crushing it! Your brain is like a money-making machine!",
  "week-warrior": "🔥 7 days in a row! Your dedication is inspiring! Keep that fire burning!",
  "crypto-explorer": "🚀 Welcome to the future of money! You're now officially a crypto explorer!",
  "level-5": "⭐ Level 5! You've gone from newbie to rising star! The sky's the limit!",
};

// Get achievement by ID
export function getAchievementById(id: string): Achievement | undefined {
  return achievements.find(a => a.id === id);
}

// Get achievements by category
export function getAchievementsByCategory(category: Achievement["category"]): Achievement[] {
  return achievements.filter(a => a.category === category);
}

// Check if achievement is unlocked based on user stats
export function checkAchievementUnlocked(
  achievement: Achievement,
  userStats: {
    lessonsCompleted: number;
    perfectQuizzes: number;
    streak: number;
    level: number;
    totalXp: number;
    referrals: number;
    modulesCompleted: number[];
  }
): boolean {
  const { type, value } = achievement.requirement;
  
  switch (type) {
    case "lessons_completed":
      return userStats.lessonsCompleted >= value;
    case "perfect_quiz":
      return userStats.perfectQuizzes >= value;
    case "streak":
      return userStats.streak >= value;
    case "level":
      return userStats.level >= value;
    case "total_xp":
      return userStats.totalXp >= value;
    case "referrals":
      return userStats.referrals >= value;
    case "module_completed":
      return userStats.modulesCompleted.includes(value);
    default:
      return false;
  }
}
