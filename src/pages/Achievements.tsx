import { motion } from "framer-motion";
import { Trophy, Zap, Filter } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AchievementBadge } from "@/components/rewards";
import { FinnyTip } from "@/components/finny";
import { achievements } from "@/data/achievements";
import type { Achievement } from "@/types";

interface AchievementsProps {
  unlockedAchievements: string[];
  totalXp: number;
}

type FilterCategory = "all" | Achievement["category"];

export function Achievements({ unlockedAchievements, totalXp }: AchievementsProps) {
  const [filter, setFilter] = useState<FilterCategory>("all");

  const filteredAchievements = achievements.filter(
    (a) => filter === "all" || a.category === filter
  );

  const unlockedCount = achievements.filter((a) =>
    unlockedAchievements.includes(a.id)
  ).length;

  const totalXpFromAchievements = achievements
    .filter((a) => unlockedAchievements.includes(a.id))
    .reduce((sum, a) => sum + a.xpReward, 0);

  const categories: { id: FilterCategory; label: string }[] = [
    { id: "all", label: "All" },
    { id: "learning", label: "Learning" },
    { id: "streak", label: "Streaks" },
    { id: "quiz", label: "Quizzes" },
    { id: "milestone", label: "Milestones" },
    { id: "social", label: "Social" },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Achievements</h1>
        <p className="text-muted-foreground">
          Earn badges as you progress through your learning journey
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6 text-center">
              <Trophy className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">{unlockedCount}</div>
              <div className="text-xs text-muted-foreground">Unlocked</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6 text-center">
              <div className="h-8 w-8 rounded-full bg-secondary/50 mx-auto mb-2 flex items-center justify-center text-muted-foreground">
                🔒
              </div>
              <div className="text-2xl font-bold">
                {achievements.length - unlockedCount}
              </div>
              <div className="text-xs text-muted-foreground">Locked</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6 text-center">
              <Zap className="h-8 w-8 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">{totalXpFromAchievements}</div>
              <div className="text-xs text-muted-foreground">XP from Badges</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6 text-center">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm">
                %
              </div>
              <div className="text-2xl font-bold">
                {Math.round((unlockedCount / achievements.length) * 100)}%
              </div>
              <div className="text-xs text-muted-foreground">Complete</div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Finny Tip */}
      <FinnyTip
        message={
          unlockedCount === 0
            ? "Start completing lessons to unlock your first achievement! Each badge comes with bonus XP! 🎯"
            : unlockedCount < 5
            ? `You've unlocked ${unlockedCount} achievements! Keep going to collect them all! 🏆`
            : "Wow, you're an achievement hunter! Keep up the amazing work! 🌟"
        }
        type="tip"
      />

      {/* Filter */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter by Category
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category.id}
                variant="outline"
                className={`cursor-pointer transition-colors ${
                  filter === category.id
                    ? "bg-indigo-500/20 text-indigo-400 border-indigo-500"
                    : "hover:bg-secondary"
                }`}
                onClick={() => setFilter(category.id)}
              >
                {category.label}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredAchievements.map((achievement, index) => (
          <AchievementBadge
            key={achievement.id}
            achievement={{
              ...achievement,
              unlocked: unlockedAchievements.includes(achievement.id),
            }}
            index={index}
          />
        ))}
      </div>

      {filteredAchievements.length === 0 && (
        <div className="text-center py-12">
          <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">
            No achievements found in this category.
          </p>
        </div>
      )}
    </div>
  );
}
