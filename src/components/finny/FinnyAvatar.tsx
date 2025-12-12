import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface FinnyAvatarProps {
  size?: "sm" | "md" | "lg" | "xl";
  mood?: "happy" | "excited" | "thinking" | "encouraging" | "celebrating";
  animate?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "w-10 h-10",
  md: "w-16 h-16",
  lg: "w-24 h-24",
  xl: "w-32 h-32",
};

const moodEmojis = {
  happy: "😊",
  excited: "🤩",
  thinking: "🤔",
  encouraging: "💪",
  celebrating: "🎉",
};

export function FinnyAvatar({
  size = "md",
  mood = "happy",
  animate = true,
  className = "",
}: FinnyAvatarProps) {
  return (
    <motion.div
      className={`relative ${sizeClasses[size]} ${className}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 blur-lg opacity-50"
        animate={
          animate
            ? {
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.3, 0.5],
              }
            : {}
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main avatar body */}
      <motion.div
        className="relative w-full h-full rounded-full bg-gradient-to-br from-indigo-400 via-purple-500 to-cyan-400 flex items-center justify-center shadow-lg"
        animate={
          animate
            ? {
                y: [0, -5, 0],
              }
            : {}
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Inner glow */}
        <div className="absolute inset-1 rounded-full bg-gradient-to-br from-white/20 to-transparent" />

        {/* Face/Expression */}
        <span className="text-2xl" style={{ fontSize: size === "sm" ? "1rem" : size === "md" ? "1.5rem" : size === "lg" ? "2rem" : "2.5rem" }}>
          {moodEmojis[mood]}
        </span>

        {/* Sparkle decorations */}
        {animate && (
          <>
            <motion.div
              className="absolute -top-1 -right-1"
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </motion.div>
            <motion.div
              className="absolute -bottom-1 -left-1"
              animate={{
                scale: [1.3, 1, 1.3],
                rotate: [360, 180, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Sparkles className="w-3 h-3 text-cyan-400" />
            </motion.div>
          </>
        )}
      </motion.div>

      {/* Celebration particles for celebrating mood */}
      {mood === "celebrating" && animate && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: ["#f59e0b", "#10b981", "#6366f1", "#ec4899", "#06b6d4", "#8b5cf6"][i],
                left: "50%",
                top: "50%",
              }}
              animate={{
                x: [0, Math.cos((i * 60 * Math.PI) / 180) * 40],
                y: [0, Math.sin((i * 60 * Math.PI) / 180) * 40],
                opacity: [1, 0],
                scale: [1, 0.5],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
}
