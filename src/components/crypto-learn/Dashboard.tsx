import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  BookOpen, 
  Trophy, 
  BookMarked,
  ChevronLeft,
  Flame,
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ModuleCard } from "./ModuleCard";
import { Quiz } from "./Quiz";
import { Glossary } from "./Glossary";
import { AchievementBadge } from "./AchievementBadge";
import { AnimatedBackground } from "./AnimatedBackground";
import { modules, quizQuestions, achievements, type Module } from "@/lib/learning-data";

interface DashboardProps {
  onBack: () => void;
}

export function Dashboard({ onBack }: DashboardProps) {
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [activeTab, setActiveTab] = useState("modules");
  const [userProgress, setUserProgress] = useState({
    completedLessons: 3,
    totalLessons: 48,
    streak: 5,
    achievements: ["first-lesson"],
  });

  const overallProgress = Math.round(
    (userProgress.completedLessons / userProgress.totalLessons) * 100
  );

  const handleModuleSelect = (module: Module) => {
    setSelectedModule(module);
  };

  const handleQuizComplete = (score: number) => {
    console.log("Quiz completed with score:", score);
    if (score === 100 && !userProgress.achievements.includes("quiz-ace")) {
      setUserProgress((prev) => ({
        ...prev,
        achievements: [...prev.achievements, "quiz-ace"],
      }));
    }
  };

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />

      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={onBack}>
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-xl font-bold gradient-text">CryptoLearn</h1>
                  <p className="text-sm text-muted-foreground">Your learning dashboard</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center gap-2 text-sm">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span className="font-medium">{userProgress.streak} day streak</span>
                </div>
                <div className="hidden md:flex items-center gap-2 text-sm">
                  <Target className="h-5 w-5 text-purple-500" />
                  <span className="font-medium">{overallProgress}% complete</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <AnimatePresence mode="wait">
            {selectedModule ? (
              <motion.div
                key="module-detail"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Button
                  variant="ghost"
                  onClick={() => setSelectedModule(null)}
                  className="mb-6"
                >
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Back to Modules
                </Button>

                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20">
                            <selectedModule.icon className="h-7 w-7 text-purple-400" />
                          </div>
                          <div>
                            <CardTitle className="text-2xl">{selectedModule.title}</CardTitle>
                            <p className="text-muted-foreground">{selectedModule.description}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <h3 className="font-semibold">Topics Covered</h3>
                          <div className="grid sm:grid-cols-2 gap-3">
                            {selectedModule.topics.map((topic, index) => (
                              <motion.div
                                key={topic}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border/50"
                              >
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/20 text-sm font-medium text-purple-400">
                                  {index + 1}
                                </div>
                                <span className="text-sm">{topic}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {quizQuestions[selectedModule.id] && (
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Module Quiz</h3>
                        <Quiz
                          questions={quizQuestions[selectedModule.id]}
                          onComplete={handleQuizComplete}
                        />
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="text-lg">Module Progress</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Completion</span>
                            <span className="text-purple-400">{selectedModule.progress}%</span>
                          </div>
                          <Progress value={selectedModule.progress} className="h-3" />
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-4">
                          <div className="text-center p-3 rounded-lg bg-secondary/50">
                            <div className="text-2xl font-bold">{selectedModule.lessons}</div>
                            <div className="text-xs text-muted-foreground">Lessons</div>
                          </div>
                          <div className="text-center p-3 rounded-lg bg-secondary/50">
                            <div className="text-2xl font-bold">{selectedModule.duration}</div>
                            <div className="text-xs text-muted-foreground">Duration</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress Overview */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20">
                            <Target className="h-6 w-6 text-purple-400" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-muted-foreground">Overall Progress</p>
                            <p className="text-2xl font-bold">{overallProgress}%</p>
                          </div>
                        </div>
                        <Progress value={overallProgress} className="mt-4 h-2" />
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/20">
                            <Flame className="h-6 w-6 text-orange-400" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Current Streak</p>
                            <p className="text-2xl font-bold">{userProgress.streak} days</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20">
                            <BookOpen className="h-6 w-6 text-cyan-400" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Lessons Completed</p>
                            <p className="text-2xl font-bold">
                              {userProgress.completedLessons}/{userProgress.totalLessons}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                {/* Main Content Tabs */}
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                  <TabsList className="bg-secondary/50 border border-border/50">
                    <TabsTrigger value="modules" className="data-[state=active]:bg-purple-500/20">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Modules
                    </TabsTrigger>
                    <TabsTrigger value="glossary" className="data-[state=active]:bg-purple-500/20">
                      <BookMarked className="mr-2 h-4 w-4" />
                      Glossary
                    </TabsTrigger>
                    <TabsTrigger value="achievements" className="data-[state=active]:bg-purple-500/20">
                      <Trophy className="mr-2 h-4 w-4" />
                      Achievements
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="modules" className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Learning Modules</h2>
                      <p className="text-muted-foreground">
                        Start with the basics and work your way up to advanced topics
                      </p>
                    </div>

                    {/* Beginner Modules */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-500"></span>
                        Beginner
                      </h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {modules
                          .filter((m) => m.difficulty === "beginner")
                          .map((module, index) => (
                            <ModuleCard
                              key={module.id}
                              module={module}
                              index={index}
                              onSelect={handleModuleSelect}
                            />
                          ))}
                      </div>
                    </div>

                    {/* Intermediate Modules */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                        Intermediate
                      </h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {modules
                          .filter((m) => m.difficulty === "intermediate")
                          .map((module, index) => (
                            <ModuleCard
                              key={module.id}
                              module={module}
                              index={index}
                              onSelect={handleModuleSelect}
                            />
                          ))}
                      </div>
                    </div>

                    {/* Advanced Modules */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-500"></span>
                        Advanced
                      </h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {modules
                          .filter((m) => m.difficulty === "advanced")
                          .map((module, index) => (
                            <ModuleCard
                              key={module.id}
                              module={module}
                              index={index}
                              onSelect={handleModuleSelect}
                            />
                          ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="glossary">
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold mb-2">Crypto Glossary</h2>
                      <p className="text-muted-foreground">
                        Learn the essential terminology used in the cryptocurrency world
                      </p>
                    </div>
                    <Glossary />
                  </TabsContent>

                  <TabsContent value="achievements">
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold mb-2">Your Achievements</h2>
                      <p className="text-muted-foreground">
                        Earn badges as you progress through your learning journey
                      </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                      {achievements.map((achievement, index) => (
                        <AchievementBadge
                          key={achievement.id}
                          title={achievement.title}
                          description={achievement.description}
                          icon={achievement.icon}
                          unlocked={userProgress.achievements.includes(achievement.id)}
                          index={index}
                        />
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
