import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header, Sidebar } from "@/components/layout";
import { LandingPage, Dashboard, Lessons, Achievements, Rewards } from "@/pages";
import { FinnyDialog } from "@/components/finny";
import { XP_REWARDS, getLevelFromXp } from "@/types";

type View = "landing" | "app";
type Page = "dashboard" | "lessons" | "achievements" | "rewards" | "settings" | "help";

// Initial user state (in real app, this would come from auth/database)
const initialUserState = {
  xp: 250,
  streak: 3,
  completedLessons: ["what-is-money"],
  achievements: ["first-steps"],
  escrowBalance: 0.10,
};

export function SquareOneApp() {
  const [currentView, setCurrentView] = useState<View>("landing");
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // User state
  const [userXp, setUserXp] = useState(initialUserState.xp);
  const [streak, setStreak] = useState(initialUserState.streak);
  const [completedLessons, setCompletedLessons] = useState<string[]>(initialUserState.completedLessons);
  const [achievements, setAchievements] = useState<string[]>(initialUserState.achievements);
  const [escrowBalance, setEscrowBalance] = useState(initialUserState.escrowBalance);

  // Finny welcome dialog
  const [showWelcome, setShowWelcome] = useState(false);
  const [levelUpDialog, setLevelUpDialog] = useState<{ show: boolean; level: number; title: string }>({
    show: false,
    level: 0,
    title: "",
  });

  // Show welcome dialog on first app visit
  useEffect(() => {
    if (currentView === "app") {
      const hasSeenWelcome = localStorage.getItem("squareone_welcome_seen");
      if (!hasSeenWelcome) {
        setTimeout(() => setShowWelcome(true), 500);
        localStorage.setItem("squareone_welcome_seen", "true");
      }
    }
  }, [currentView]);

  // Handle lesson completion
  const handleCompleteLesson = (lessonId: string, xpReward: number) => {
    if (!completedLessons.includes(lessonId)) {
      const previousLevel = getLevelFromXp(userXp);
      const newXp = userXp + xpReward;
      const newLevel = getLevelFromXp(newXp);

      setCompletedLessons([...completedLessons, lessonId]);
      setUserXp(newXp);
      setEscrowBalance(escrowBalance + 0.10);

      // Check for level up
      if (newLevel.level > previousLevel.level) {
        setTimeout(() => {
          setLevelUpDialog({
            show: true,
            level: newLevel.level,
            title: newLevel.title,
          });
        }, 1000);
      }

      // Check for first lesson achievement
      if (completedLessons.length === 0 && !achievements.includes("first-steps")) {
        setAchievements([...achievements, "first-steps"]);
        setUserXp(newXp + XP_REWARDS.FIRST_LESSON);
      }
    }
  };

  // Handle quiz completion
  const handleCompleteQuiz = (lessonId: string, score: number, isPerfect: boolean) => {
    if (isPerfect && !achievements.includes("quiz-ace")) {
      setAchievements([...achievements, "quiz-ace"]);
      setUserXp(userXp + XP_REWARDS.ACE_QUIZ);
      setEscrowBalance(escrowBalance + 0.25);
    }
  };

  // Handle navigation
  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    setSidebarOpen(false);
  };

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return (
          <Dashboard
            userXp={userXp}
            streak={streak}
            completedLessons={completedLessons}
            achievements={achievements}
            onNavigate={handleNavigate}
          />
        );
      case "lessons":
        return (
          <Lessons
            completedLessons={completedLessons}
            onCompleteLesson={handleCompleteLesson}
            onCompleteQuiz={handleCompleteQuiz}
          />
        );
      case "achievements":
        return (
          <Achievements
            unlockedAchievements={achievements}
            totalXp={userXp}
          />
        );
      case "rewards":
        return (
          <Rewards
            userXp={userXp}
            escrowBalance={escrowBalance}
            completedLessons={completedLessons}
          />
        );
      default:
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold mb-4">Coming Soon</h2>
            <p className="text-muted-foreground">
              This section is under development.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AnimatePresence mode="wait">
        {currentView === "landing" ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4 }}
          >
            <LandingPage onGetStarted={() => setCurrentView("app")} />
          </motion.div>
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex min-h-screen"
          >
            {/* Sidebar */}
            <Sidebar
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
              currentPage={currentPage}
              onNavigate={handleNavigate}
            />

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen">
              {/* Header */}
              <Header
                userXp={userXp}
                streak={streak}
                onMenuClick={() => setSidebarOpen(true)}
                onProfileClick={() => handleNavigate("settings")}
              />

              {/* Page Content */}
              <main className="flex-1 container mx-auto px-4 py-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPage}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {renderPage()}
                  </motion.div>
                </AnimatePresence>
              </main>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome Dialog */}
      <FinnyDialog
        isOpen={showWelcome}
        onClose={() => setShowWelcome(false)}
        message="Hey there! 👋 I'm Finny, your personal finance friend. Think of me as your GPS through the world of money - I'll help you navigate every turn! Ready to start your financial journey?"
        mood="excited"
        title="Welcome to SquareOne!"
        actionLabel="Let's Go!"
        onAction={() => handleNavigate("lessons")}
      />

      {/* Level Up Dialog */}
      <FinnyDialog
        isOpen={levelUpDialog.show}
        onClose={() => setLevelUpDialog({ ...levelUpDialog, show: false })}
        message={`🎉 LEVEL UP! You're now Level ${levelUpDialog.level}: ${levelUpDialog.title}! The world of finance is opening up to you! Keep learning to unlock even more rewards!`}
        mood="celebrating"
        title="Level Up!"
      />
    </div>
  );
}
