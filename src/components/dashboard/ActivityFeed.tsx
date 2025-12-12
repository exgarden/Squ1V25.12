import { motion } from "framer-motion";
import { BookOpen, Trophy, Zap, Flame, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Activity {
  id: string;
  type: "lesson" | "achievement" | "xp" | "streak" | "quiz";
  title: string;
  description: string;
  timestamp: Date;
  xp?: number;
}

interface ActivityFeedProps {
  activities: Activity[];
}

const activityIcons = {
  lesson: { icon: BookOpen, color: "text-blue-400", bg: "bg-blue-500/20" },
  achievement: { icon: Trophy, color: "text-yellow-400", bg: "bg-yellow-500/20" },
  xp: { icon: Zap, color: "text-purple-400", bg: "bg-purple-500/20" },
  streak: { icon: Flame, color: "text-orange-400", bg: "bg-orange-500/20" },
  quiz: { icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/20" },
};

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No recent activity. Start learning to see your progress here!
            </p>
          ) : (
            activities.map((activity, index) => {
              const config = activityIcons[activity.type];
              const Icon = config.icon;

              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${config.bg}`}>
                    <Icon className={`h-5 w-5 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate">{activity.title}</p>
                      {activity.xp && (
                        <span className="text-xs font-medium text-purple-400">
                          +{activity.xp} XP
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatTimeAgo(activity.timestamp)}
                    </p>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
