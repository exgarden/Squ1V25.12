import { motion } from "framer-motion";
import { Lock, Clock, BookOpen, ChevronRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import type { Module } from "@/lib/learning-data";

interface ModuleCardProps {
  module: Module;
  index: number;
  onSelect: (module: Module) => void;
}

const difficultyColors = {
  beginner: "bg-green-500/20 text-green-400 border-green-500/30",
  intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  advanced: "bg-red-500/20 text-red-400 border-red-500/30",
};

export function ModuleCard({ module, index, onSelect }: ModuleCardProps) {
  const Icon = module.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card 
        className={`group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 ${
          module.isLocked ? "opacity-70" : ""
        }`}
      >
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        <CardHeader className="relative">
          <div className="flex items-start justify-between">
            <motion.div
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Icon className="h-6 w-6 text-purple-400" />
            </motion.div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className={difficultyColors[module.difficulty]}>
                {module.difficulty}
              </Badge>
              {module.isLocked && (
                <motion.div
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </motion.div>
              )}
            </div>
          </div>
          <CardTitle className="mt-4 text-xl">{module.title}</CardTitle>
          <CardDescription className="line-clamp-2">{module.description}</CardDescription>
        </CardHeader>
        
        <CardContent className="relative space-y-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{module.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span>{module.lessons} lessons</span>
            </div>
          </div>

          {!module.isLocked && module.progress > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="text-purple-400">{module.progress}%</span>
              </div>
              <Progress value={module.progress} className="h-2" />
            </div>
          )}

          <Button
            className="w-full group/btn"
            variant={module.isLocked ? "secondary" : "default"}
            disabled={module.isLocked}
            onClick={() => onSelect(module)}
          >
            {module.isLocked ? (
              "Complete previous modules to unlock"
            ) : module.progress > 0 ? (
              <>
                Continue Learning
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </>
            ) : (
              <>
                Start Learning
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
