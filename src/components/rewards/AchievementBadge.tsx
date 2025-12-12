import { motion } from "framer-motion";
import { Lock, Zap } from "lucide-react";
import type { Achievement } from "@/types";

interface AchievementBadgeProps {
  achievement: Achievement;
  index: number;
}

const categoryColors = {
  learning: "from-blue-500 to-indigo-600",
  streak: "from-orange-500 to-red-600",
  quiz: "from-green-500 to-emerald-600",
  milestone: "from-purple-500 to-violet-600",
  social: "from-pink-500 to-rose-600",
};

export function AchievementBadge({ achievement, index }: AchievementBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, type: "spring" }}
      whileHover={achievement.unlocked ? { scale: 1.05, y: -5 } : {}}
      className={`relative p-4 rounded-xl border transition-all ${
        achievement.unlocked
          ? "border-indigo-500/50 bg-gradient-to-br from-indigo-500/10 to-purple-500/10"
          : "border-border/50 bg-card/30 opacity-60"
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <motion.div
          className={`relative flex h-16 w-16 items-center justify-center rounded-full mb-3 ${
            achievement.unlocked
              ? `bg-gradient-to-br ${categoryColors[achievement.category]}`
              : "bg-secondary/50"
          }`}
          animate={
            achievement.unlocked
              ? {
                  boxShadow: [
                    "0 0 0 0 rgba(99, 102, 241, 0)",
                    "0 0 20px 10px rgba(99, 102, 241, 0.3)",
                    "0 0 0 0 rgba(99, 102, 241, 0)",
                  ],
                }
              : {}
          }
          transition={{ duration: 2, repeat: Infinity }}
        >
          {achievement.unlocked ? (
            <span className="text-3xl">{achievement.icon}</span>
          ) : (
            <Lock className="h-6 w-6 text-muted-foreground" />
          )}
        </motion.div>
        <h4 className="font-semibold text-sm">{achievement.title}</h4>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
          {achievement.description}
        </p>
        {achievement.unlocked && (
          <div className="flex items-center gap-1 mt-2 text-xs text-purple-400">
            <Zap className="h-3 w-3" />
            <span>+{achievement.xpReward} XP</span>
          </div>
        )}
      </div>

      {achievement.unlocked && (
        <motion.div
          className="absolute -top-1 -right-1"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.3 }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-xs">
            ✓
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
