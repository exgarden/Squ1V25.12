import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FinnyTip } from "@/components/finny";
import type { Quiz as QuizType, QuizQuestion } from "@/types";

interface QuizProps {
  quiz: QuizType;
  onComplete: (score: number, isPerfect: boolean) => void;
}

export function Quiz({ quiz, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const question = quiz.questions[currentQuestion];

  const handleAnswer = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    setShowHint(false);

    if (answerIndex === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setShowHint(false);
    } else {
      const finalScore = score + (selectedAnswer === question.correctAnswer ? 1 : 0);
      const percentage = Math.round((finalScore / quiz.questions.length) * 100);
      const isPerfect = percentage === 100;
      setIsComplete(true);
      onComplete(percentage, isPerfect);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsComplete(false);
    setShowHint(false);
  };

  if (isComplete) {
    const percentage = Math.round((score / quiz.questions.length) * 100);
    const passed = percentage >= quiz.passingScore;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="pt-8 pb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className={`mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full ${
                passed ? "bg-green-500/20" : "bg-yellow-500/20"
              }`}
            >
              <span className="text-4xl font-bold">
                {percentage === 100 ? "🏆" : passed ? "🎉" : "📚"}
              </span>
            </motion.div>
            <h3 className="text-2xl font-bold mb-2">
              {percentage === 100
                ? "Perfect Score!"
                : passed
                ? "Quiz Complete!"
                : "Keep Learning!"}
            </h3>
            <p className="text-muted-foreground mb-4">
              You scored {score} out of {quiz.questions.length} ({percentage}%)
            </p>
            {percentage === 100 && (
              <p className="text-sm text-purple-400 mb-4">
                🎁 Bonus: +{quiz.xpBonus} XP for perfect score!
              </p>
            )}
            <p className="text-sm text-muted-foreground mb-6">
              {passed
                ? "Great job! You've demonstrated your understanding."
                : `You need ${quiz.passingScore}% to pass. Review the material and try again!`}
            </p>
            <div className="flex justify-center gap-3">
              <Button onClick={handleRestart} variant="outline">
                <RotateCcw className="mr-2 h-4 w-4" />
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            Question {currentQuestion + 1} of {quiz.questions.length}
          </CardTitle>
          <span className="text-sm text-muted-foreground">
            Score: {score}/{currentQuestion + (showResult ? 1 : 0)}
          </span>
        </div>
        {/* Progress bar */}
        <div className="h-2 w-full rounded-full bg-secondary mt-4">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
            initial={{ width: 0 }}
            animate={{
              width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-lg font-medium mb-6">{question.question}</p>

            {/* Hint button */}
            {question.finnyHint && !showResult && !showHint && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHint(true)}
                className="mb-4 text-yellow-400 hover:text-yellow-300"
              >
                <Lightbulb className="mr-2 h-4 w-4" />
                Need a hint?
              </Button>
            )}

            {/* Finny hint */}
            {showHint && question.finnyHint && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4"
              >
                <FinnyTip message={question.finnyHint} type="tip" />
              </motion.div>
            )}

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correctAnswer;
                const showCorrect = showResult && isCorrect;
                const showIncorrect = showResult && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={showResult}
                    className={`w-full p-4 rounded-lg border text-left transition-all ${
                      showCorrect
                        ? "border-green-500 bg-green-500/10"
                        : showIncorrect
                        ? "border-red-500 bg-red-500/10"
                        : isSelected
                        ? "border-indigo-500 bg-indigo-500/10"
                        : "border-border hover:border-indigo-500/50 hover:bg-secondary/50"
                    }`}
                    whileHover={!showResult ? { scale: 1.02 } : {}}
                    whileTap={!showResult ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showCorrect && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring" }}
                        >
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        </motion.div>
                      )}
                      {showIncorrect && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring" }}
                        >
                          <XCircle className="h-5 w-5 text-red-500" />
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 space-y-4"
          >
            <div className="p-4 rounded-lg bg-secondary/50 border border-border">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Explanation: </span>
                {question.explanation}
              </p>
            </div>
            <Button onClick={handleNext} className="w-full gradient-primary">
              {currentQuestion < quiz.questions.length - 1 ? (
                <>
                  Next Question
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              ) : (
                "See Results"
              )}
            </Button>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
