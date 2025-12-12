import { motion } from "framer-motion";
import { LessonCard } from "./LessonCard";
import type { LessonModule } from "@/data/lessons";
import type { Lesson } from "@/types";

interface ModuleSectionProps {
  module: LessonModule;
  completedLessons: string[];
  onSelectLesson: (lesson: Lesson) => void;
}

export function ModuleSection({ module, completedLessons, onSelectLesson }: ModuleSectionProps) {
  const Icon = module.icon;
  const completedCount = module.lessons.filter((l) =>
    completedLessons.includes(l.id)
  ).length;

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Module Header */}
      <div className="flex items-center gap-4">
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${module.color}`}>
          <Icon className="h-7 w-7 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold">{module.title}</h2>
            <span className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground">
              {module.ageRange}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{module.description}</p>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-2xl font-bold">
            {completedCount}/{module.lessons.length}
          </p>
          <p className="text-xs text-muted-foreground">lessons completed</p>
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {module.lessons.map((lesson, index) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            isCompleted={completedLessons.includes(lesson.id)}
            onSelect={onSelectLesson}
            index={index}
          />
        ))}
      </div>
    </motion.section>
  );
}
