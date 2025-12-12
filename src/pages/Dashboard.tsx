import { motion } from "framer-motion";
import { Target, Flame, BookOpen, Trophy, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard, ProgressChart, ActivityFeed } from "@/components/dashboard";
import { FinnyTip } from "@/components/finny";
import { lessonModules, getAllLessons } from "@/data/lessons";
import { getLevelFromXp, getXpProgress } from "@/types";

interface DashboardProps {
  userXp: number;
  streak: number;
  completedLessons: string[];
  achievements: string[];
  onNavigate: (page: string) => void;
}

export function Dashboard({
  userXp,
  streak,
  completedLessons,
  achievements,
  onNavigate,
}: DashboardProps) {
  const level = getLevelFromXp(userXp);
  const xpProgress = getXpProgress(userXp);
  const allLessons = getAllLessons();
  const totalLessons = allLessons.length;

  // Find next lesson to continue
  const nextLesson = allLessons.find(
    (lesson) => !completedLessons.includes(lesson.id) && !lesson.isLocked
  );

  // Sample activities (in real app, this would come from user data)
  const recentActivities = [
    {
      id: "1",
      type: "lesson" as const,
      title: "Completed: What is Money?",
      description: "Money Fundamentals module",
      timestamp: new Date(Date.now() - 3600000),
      xp: 100,
    },
    {
      id: "2",
      type: "achievement" as const,
      title: "Achievement Unlocked!",
      description: "First Steps - Complete your first lesson",
      timestamp: new Date(Date.now() - 7200000),
      xp: 50,
    },
    {
      id: "3",
      type: "streak" as const,
      title: "Streak Extended!",
      description: `${streak} day learning streak`,
      timestamp: new Date(Date.now() - 86400000),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            Welcome back! 👋
          </h1>
          <p className="text-muted-foreground">
            You're doing great! Keep up the momentum.
          </p>
        </div>
        {nextLesson && (
          <Button onClick={() => onNavigate("lessons")} className="gradient-primary">
            Continue Learning
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </motion.div>

      {/* Finny Tip */}
      <FinnyTip
        message={`You're Level ${level.level}: ${level.title}! ${
          xpProgress.percentage < 50
            ? "Keep learning to level up!"
            : "You're halfway to the next level!"
        }`}
        type="tip"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Current Level"
          value={`${level.level}`}
          subtitle={level.title}
          icon={Target}
          iconColor="text-indigo-400"
          iconBgColor="bg-indigo-500/20"
          index={0}
        />
        <StatsCard
          title="Learning Streak"
          value={`${streak} days`}
          subtitle="Keep it going!"
          icon={Flame}
          iconColor="text-orange-400"
          iconBgColor="bg-orange-500/20"
          index={1}
        />
        <StatsCard
          title="Lessons Completed"
          value={`${completedLessons.length}/${totalLessons}`}
          subtitle={`${Math.round((completedLessons.length / totalLessons) * 100)}% complete`}
          icon={BookOpen}
          iconColor="text-cyan-400"
          iconBgColor="bg-cyan-500/20"
          index={2}
        />
        <StatsCard
          title="Achievements"
          value={achievements.length}
          subtitle="badges earned"
          icon={Trophy}
          iconColor="text-yellow-400"
          iconBgColor="bg-yellow-500/20"
          index={3}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Progress Chart */}
        <div className="lg:col-span-2">
          <ProgressChart completedLessons={completedLessons} />
        </div>

        {/* Activity Feed */}
        <div>
          <ActivityFeed activities={recentActivities} />
        </div>
      </div>

      {/* Continue Learning Section */}
      {nextLesson && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-border/50 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Continue Where You Left Off</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
                  <nextLesson.icon className="h-7 w-7 text-indigo-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{nextLesson.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {nextLesson.description}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <span>{nextLesson.duration}</span>
                    <span className="text-purple-400">+{nextLesson.xpReward} XP</span>
                  </div>
                </div>
                <Button onClick={() => onNavigate("lessons")} className="gradient-primary">
                  Start
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Quick Links */}
      <div className="grid md:grid-cols-3 gap-4">
        <motion.button
          onClick={() => onNavigate("lessons")}
          className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm text-left hover:border-indigo-500/50 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <BookOpen className="h-8 w-8 text-indigo-400 mb-3" />
          <h3 className="font-semibold mb-1">Browse Lessons</h3>
          <p className="text-sm text-muted-foreground">
            Explore all {lessonModules.length} learning modules
          </p>
        </motion.button>

        <motion.button
          onClick={() => onNavigate("achievements")}
          className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm text-left hover:border-yellow-500/50 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Trophy className="h-8 w-8 text-yellow-400 mb-3" />
          <h3 className="font-semibold mb-1">Achievements</h3>
          <p className="text-sm text-muted-foreground">
            View your badges and milestones
          </p>
        </motion.button>

        <motion.button
          onClick={() => onNavigate("rewards")}
          className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm text-left hover:border-amber-500/50 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Target className="h-8 w-8 text-amber-400 mb-3" />
          <h3 className="font-semibold mb-1">Rewards</h3>
          <p className="text-sm text-muted-foreground">
            Check your escrow balance
          </p>
        </motion.button>
      </div>
    </div>
  );
}
