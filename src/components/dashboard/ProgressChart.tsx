import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { lessonModules } from "@/data/lessons";

interface ProgressChartProps {
  completedLessons: string[];
}

export function ProgressChart({ completedLessons }: ProgressChartProps) {
  const moduleProgress = lessonModules.map((module) => {
    const totalLessons = module.lessons.length;
    const completed = module.lessons.filter((lesson) =>
      completedLessons.includes(lesson.id)
    ).length;
    const percentage = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;

    return {
      id: module.id,
      title: module.title,
      color: module.color,
      completed,
      total: totalLessons,
      percentage,
    };
  });

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-lg">Learning Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {moduleProgress.map((module, index) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{module.title}</span>
              <span className="text-sm text-muted-foreground">
                {module.completed}/{module.total} lessons
              </span>
            </div>
            <div className="relative">
              <Progress value={module.percentage} className="h-2" />
              <motion.div
                className="absolute right-0 -top-1 text-xs font-medium text-indigo-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                {module.percentage}%
              </motion.div>
            </div>
          </motion.div>
        ))}

        {/* Overall Progress */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold">Overall Progress</span>
            <span className="text-sm font-semibold text-indigo-400">
              {Math.round(
                moduleProgress.reduce((acc, m) => acc + m.percentage, 0) /
                  moduleProgress.length
              )}%
            </span>
          </div>
          <Progress
            value={
              moduleProgress.reduce((acc, m) => acc + m.percentage, 0) /
              moduleProgress.length
            }
            className="h-3"
          />
        </div>
      </CardContent>
    </Card>
  );
}
