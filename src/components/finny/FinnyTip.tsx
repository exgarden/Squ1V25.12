import { motion } from "framer-motion";
import { Lightbulb, AlertTriangle, Info } from "lucide-react";
import { FinnyAvatar } from "./FinnyAvatar";

interface FinnyTipProps {
  message: string;
  type?: "tip" | "warning" | "info";
  className?: string;
}

const typeConfig = {
  tip: {
    icon: Lightbulb,
    bgColor: "from-indigo-500/10 to-purple-500/10",
    borderColor: "border-indigo-500/30",
    iconColor: "text-yellow-400",
    mood: "happy" as const,
  },
  warning: {
    icon: AlertTriangle,
    bgColor: "from-amber-500/10 to-orange-500/10",
    borderColor: "border-amber-500/30",
    iconColor: "text-amber-400",
    mood: "thinking" as const,
  },
  info: {
    icon: Info,
    bgColor: "from-cyan-500/10 to-blue-500/10",
    borderColor: "border-cyan-500/30",
    iconColor: "text-cyan-400",
    mood: "encouraging" as const,
  },
};

export function FinnyTip({ message, type = "tip", className = "" }: FinnyTipProps) {
  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <motion.div
      className={`relative rounded-xl border ${config.borderColor} bg-gradient-to-r ${config.bgColor} p-4 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-start gap-4">
        {/* Finny Avatar */}
        <div className="flex-shrink-0">
          <FinnyAvatar size="sm" mood={config.mood} animate={false} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Icon className={`w-4 h-4 ${config.iconColor}`} />
            <span className="text-sm font-medium text-foreground">
              {type === "tip" ? "Finny's Tip" : type === "warning" ? "Heads Up!" : "Did You Know?"}
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{message}</p>
        </div>
      </div>

      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-xl">
        <div className={`absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br ${config.bgColor} rotate-45`} />
      </div>
    </motion.div>
  );
}
