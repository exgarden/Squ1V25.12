import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Clock, Zap, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ModuleSection, Quiz } from "@/components/lessons";
import { FinnyTip, FinnyDialog } from "@/components/finny";
import { lessonModules, getQuizByLessonId } from "@/data/lessons";
import type { Lesson } from "@/types";

interface LessonsProps {
  completedLessons: string[];
  onCompleteLesson: (lessonId: string, xp: number) => void;
  onCompleteQuiz: (lessonId: string, score: number, isPerfect: boolean) => void;
}

export function Lessons({ completedLessons, onCompleteLesson, onCompleteQuiz }: LessonsProps) {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showFinnyDialog, setShowFinnyDialog] = useState(false);
  const [finnyMessage, setFinnyMessage] = useState("");

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setShowQuiz(false);
  };

  const handleCompleteLesson = () => {
    if (selectedLesson && !completedLessons.includes(selectedLesson.id)) {
      onCompleteLesson(selectedLesson.id, selectedLesson.xpReward);
      setFinnyMessage(
        `🎉 Amazing! You just completed "${selectedLesson.title}" and earned ${selectedLesson.xpReward} XP! Ready to test your knowledge with a quiz?`
      );
      setShowFinnyDialog(true);
    }
    setShowQuiz(true);
  };

  const handleQuizComplete = (score: number, isPerfect: boolean) => {
    if (selectedLesson) {
      onCompleteQuiz(selectedLesson.id, score, isPerfect);
      if (isPerfect) {
        setFinnyMessage(
          "🏆 PERFECT SCORE! You're absolutely crushing it! Your brain is like a money-making machine!"
        );
      } else if (score >= 70) {
        setFinnyMessage(
          `Great job! You scored ${score}%! You've demonstrated solid understanding of the material.`
        );
      } else {
        setFinnyMessage(
          `You scored ${score}%. Don't worry - learning takes time! Review the lesson and try again.`
        );
      }
      setShowFinnyDialog(true);
    }
  };

  const quiz = selectedLesson ? getQuizByLessonId(selectedLesson.id) : null;

  return (
    <div className="space-y-8">
      <AnimatePresence mode="wait">
        {selectedLesson ? (
          <motion.div
            key="lesson-detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Back Button */}
            <Button
              variant="ghost"
              onClick={() => setSelectedLesson(null)}
              className="mb-6"
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Lessons
            </Button>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Lesson Header */}
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20">
                        <selectedLesson.icon className="h-7 w-7 text-indigo-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            variant="outline"
                            className={
                              selectedLesson.difficulty === "beginner"
                                ? "bg-green-500/20 text-green-400 border-green-500/30"
                                : selectedLesson.difficulty === "intermediate"
                                ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                                : "bg-red-500/20 text-red-400 border-red-500/30"
                            }
                          >
                            {selectedLesson.difficulty}
                          </Badge>
                          {completedLessons.includes(selectedLesson.id) && (
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                              <CheckCircle className="mr-1 h-3 w-3" />
                              Completed
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-2xl">{selectedLesson.title}</CardTitle>
                        <p className="text-muted-foreground mt-2">
                          {selectedLesson.description}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{selectedLesson.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-purple-400" />
                        <span className="text-purple-400">+{selectedLesson.xpReward} XP</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Finny Tip for this lesson */}
                <FinnyTip
                  message={
                    selectedLesson.id === "what-is-money"
                      ? "Money is just a tool for trading! Long ago, people traded chickens for bread. Now we use dollars, but crypto is the new kid on the block! 🐔➡️💰"
                      : selectedLesson.id === "earning-spending-saving"
                      ? "Here's a secret: Pay yourself first! Before spending on anything else, put some money into savings. Your future self will thank you! 🐷"
                      : "Take your time with this lesson. Understanding is more important than speed! 🎯"
                  }
                  type="tip"
                />

                {/* Topics */}
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Topics Covered</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {selectedLesson.topics.map((topic, index) => (
                        <motion.div
                          key={topic}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border/50"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-medium text-indigo-400">
                            {index + 1}
                          </div>
                          <span className="text-sm">{topic}</span>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Lesson Content Placeholder */}
                {!showQuiz && (
                  <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                    <CardContent className="pt-6">
                      <div className="prose prose-invert max-w-none">
                        <p className="text-muted-foreground">
                          This is where the full lesson content would be displayed. In a complete
                          implementation, this would include:
                        </p>
                        <ul className="text-muted-foreground space-y-2 mt-4">
                          <li>• Interactive text content with examples</li>
                          <li>• Images and diagrams</li>
                          <li>• Video explanations</li>
                          <li>• Interactive exercises</li>
                          <li>• Finny's tips and explanations throughout</li>
                        </ul>
                      </div>
                      <Button
                        onClick={handleCompleteLesson}
                        className="w-full mt-6 gradient-primary"
                      >
                        {completedLessons.includes(selectedLesson.id)
                          ? "Review Complete - Take Quiz"
                          : "Complete Lesson & Take Quiz"}
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Quiz Section */}
                {showQuiz && quiz && (
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Lesson Quiz</h3>
                    <Quiz quiz={quiz} onComplete={handleQuizComplete} />
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">Lesson Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 rounded-lg bg-secondary/50">
                        <div className="text-2xl font-bold">{selectedLesson.topics.length}</div>
                        <div className="text-xs text-muted-foreground">Topics</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-secondary/50">
                        <div className="text-2xl font-bold">{selectedLesson.duration}</div>
                        <div className="text-xs text-muted-foreground">Duration</div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                      <div className="flex items-center gap-2 text-purple-400">
                        <Zap className="h-5 w-5" />
                        <span className="font-semibold">+{selectedLesson.xpReward} XP</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Complete this lesson to earn XP
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {selectedLesson.prerequisites.length > 0 && (
                  <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-lg">Prerequisites</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {selectedLesson.prerequisites.map((prereq) => (
                          <li key={prereq} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            {prereq.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="lessons-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-12"
          >
            {/* Page Header */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">Learning Modules</h1>
              <p className="text-muted-foreground">
                Start with the basics and work your way up to advanced topics
              </p>
            </div>

            {/* Modules */}
            {lessonModules.map((module) => (
              <ModuleSection
                key={module.id}
                module={module}
                completedLessons={completedLessons}
                onSelectLesson={handleSelectLesson}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Finny Dialog */}
      <FinnyDialog
        isOpen={showFinnyDialog}
        onClose={() => setShowFinnyDialog(false)}
        message={finnyMessage}
        mood="celebrating"
      />
    </div>
  );
}
