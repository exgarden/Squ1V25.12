import { useState, useCallback } from "react";
import { getLevelFromXp, getXpProgress, XP_REWARDS } from "@/types";

interface UseProgressReturn {
  xp: number;
  level: ReturnType<typeof getLevelFromXp>;
  xpProgress: ReturnType<typeof getXpProgress>;
  streak: number;
  completedLessons: string[];
  achievements: string[];
  addXp: (amount: number) => void;
  completeLesson: (lessonId: string) => void;
  unlockAchievement: (achievementId: string) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
}

export function useProgress(initialState?: {
  xp?: number;
  streak?: number;
  completedLessons?: string[];
  achievements?: string[];
}): UseProgressReturn {
  const [xp, setXp] = useState(initialState?.xp ?? 0);
  const [streak, setStreak] = useState(initialState?.streak ?? 0);
  const [completedLessons, setCompletedLessons] = useState<string[]>(
    initialState?.completedLessons ?? []
  );
  const [achievements, setAchievements] = useState<string[]>(
    initialState?.achievements ?? []
  );

  const level = getLevelFromXp(xp);
  const xpProgress = getXpProgress(xp);

  const addXp = useCallback((amount: number) => {
    setXp((prev) => prev + amount);
  }, []);

  const completeLesson = useCallback(
    (lessonId: string) => {
      if (!completedLessons.includes(lessonId)) {
        setCompletedLessons((prev) => [...prev, lessonId]);
        addXp(XP_REWARDS.COMPLETE_LESSON);
      }
    },
    [completedLessons, addXp]
  );

  const unlockAchievement = useCallback(
    (achievementId: string) => {
      if (!achievements.includes(achievementId)) {
        setAchievements((prev) => [...prev, achievementId]);
      }
    },
    [achievements]
  );

  const incrementStreak = useCallback(() => {
    setStreak((prev) => prev + 1);
    addXp(XP_REWARDS.DAILY_LOGIN);
  }, [addXp]);

  const resetStreak = useCallback(() => {
    setStreak(0);
  }, []);

  return {
    xp,
    level,
    xpProgress,
    streak,
    completedLessons,
    achievements,
    addXp,
    completeLesson,
    unlockAchievement,
    incrementStreak,
    resetStreak,
  };
}
