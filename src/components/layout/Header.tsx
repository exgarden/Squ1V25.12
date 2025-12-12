import { motion } from "framer-motion";
import { Menu, Bell, Flame, Zap, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FinnyAvatar } from "@/components/finny";
import { getLevelFromXp, getXpProgress } from "@/types";

interface HeaderProps {
  userXp: number;
  streak: number;
  onMenuClick?: () => void;
  onProfileClick?: () => void;
}

export function Header({ userXp, streak, onMenuClick, onProfileClick }: HeaderProps) {
  const level = getLevelFromXp(userXp);
  const xpProgress = getXpProgress(userXp);

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: Logo & Menu */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={onMenuClick}
            >
              <Menu className="h-5 w-5" />
            </Button>

            <div className="flex items-center gap-2">
              <FinnyAvatar size="sm" mood="happy" animate={false} />
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold gradient-text">SquareOne</h1>
                <p className="text-xs text-muted-foreground -mt-1">.Finance</p>
              </div>
            </div>
          </div>

          {/* Center: Level & XP Progress */}
          <div className="hidden md:flex items-center gap-6">
            {/* Level Badge */}
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-sm">
                {level.level}
              </div>
              <div>
                <p className="text-sm font-medium">{level.title}</p>
                <div className="flex items-center gap-2">
                  <Progress value={xpProgress.percentage} className="w-24 h-1.5" />
                  <span className="text-xs text-muted-foreground">
                    {xpProgress.current}/{xpProgress.required} XP
                  </span>
                </div>
              </div>
            </div>

            {/* Streak */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-orange-400">{streak} day streak</span>
            </div>

            {/* Total XP */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30">
              <Zap className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium text-purple-400">{userXp.toLocaleString()} XP</span>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Mobile XP display */}
            <div className="flex md:hidden items-center gap-1 px-2 py-1 rounded-full bg-purple-500/10">
              <Zap className="w-3 h-3 text-purple-500" />
              <span className="text-xs font-medium text-purple-400">{userXp}</span>
            </div>

            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={onProfileClick}
              className="rounded-full"
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
