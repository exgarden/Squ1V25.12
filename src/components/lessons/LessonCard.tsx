import { motion } from "framer-motion";
import { Lock, Clock, Zap, ChevronRight, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Lesson } from "@/types";

interface LessonCardProps {
  lesson: Lesson;
  isCompleted: boolean;
  onSelect: (lesson: Lesson) => void;
  index: number;
}

const difficultyColors = {
  beginner: "bg-green-500/20 text-green-400 border-green-500/30",
  intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  advanced: "bg-red-500/20 text-red-400 border-red-500/30",
};

export function LessonCard({ lesson, isCompleted, onSelect, index }: LessonCardProps) {
  const Icon = lesson.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card
        className={`group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 ${
          lesson.isLocked ? "opacity-60" : ""
        } ${isCompleted ? "border-green-500/30" : ""}`}
      >
        {/* Completed indicator */}
        {isCompleted && (
          <div className="absolute top-3 right-3 z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500"
            >
              <CheckCircle className="h-5 w-5 text-white" />
            </motion.div>
          </div>
        )}

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <CardHeader className="relative">
          <div className="flex items-start gap-4">
            <motion.div
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Icon className="h-6 w-6 text-indigo-400" />
            </motion.div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className={difficultyColors[lesson.difficulty]}>
                  {lesson.difficulty}
                </Badge>
                {lesson.isLocked && (
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  </motion.div>
                )}
              </div>
              <CardTitle className="text-lg">{lesson.title}</CardTitle>
            </div>
          </div>
          <CardDescription className="mt-2">{lesson.description}</CardDescription>
        </CardHeader>

        <CardContent className="relative space-y-4">
          {/* Meta info */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{lesson.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="h-4 w-4 text-purple-400" />
              <span className="text-purple-400">+{lesson.xpReward} XP</span>
            </div>
          </div>

          {/* Topics preview */}
          <div className="flex flex-wrap gap-1">
            {lesson.topics.slice(0, 3).map((topic) => (
              <span
                key={topic}
                className="text-xs px-2 py-1 rounded-full bg-secondary/50 text-muted-foreground"
              >
                {topic}
              </span>
            ))}
            {lesson.topics.length > 3 && (
              <span className="text-xs px-2 py-1 rounded-full bg-secondary/50 text-muted-foreground">
                +{lesson.topics.length - 3} more
              </span>
            )}
          </div>

          {/* Action button */}
          <Button
            className="w-full group/btn"
            variant={lesson.isLocked ? "secondary" : isCompleted ? "outline" : "default"}
            disabled={lesson.isLocked}
            onClick={() => onSelect(lesson)}
          >
            {lesson.isLocked ? (
              "Complete prerequisites to unlock"
            ) : isCompleted ? (
              <>
                Review Lesson
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </>
            ) : (
              <>
                Start Lesson
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
