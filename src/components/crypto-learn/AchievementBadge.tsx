import { motion } from "framer-motion";
import { Lock } from "lucide-react";

interface AchievementBadgeProps {
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  index: number;
}

export function AchievementBadge({ title, description, icon, unlocked, index }: AchievementBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, type: "spring" }}
      whileHover={unlocked ? { scale: 1.05, y: -5 } : {}}
      className={`relative p-4 rounded-xl border transition-all ${
        unlocked
          ? "border-purple-500/50 bg-gradient-to-br from-purple-500/10 to-cyan-500/10"
          : "border-border/50 bg-card/30 opacity-60"
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <motion.div
          className={`relative flex h-16 w-16 items-center justify-center rounded-full mb-3 ${
            unlocked
              ? "bg-gradient-to-br from-purple-500/20 to-cyan-500/20"
              : "bg-secondary/50"
          }`}
          animate={
            unlocked
              ? {
                  boxShadow: [
                    "0 0 0 0 rgba(139, 92, 246, 0)",
                    "0 0 20px 10px rgba(139, 92, 246, 0.3)",
                    "0 0 0 0 rgba(139, 92, 246, 0)",
                  ],
                }
              : {}
          }
          transition={{ duration: 2, repeat: Infinity }}
        >
          {unlocked ? (
            <span className="text-3xl">{icon}</span>
          ) : (
            <Lock className="h-6 w-6 text-muted-foreground" />
          )}
        </motion.div>
        <h4 className="font-semibold text-sm">{title}</h4>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </div>
      
      {unlocked && (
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
