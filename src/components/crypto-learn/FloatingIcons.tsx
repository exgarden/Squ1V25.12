import { motion } from "framer-motion";
import { Bitcoin, Coins, Wallet, TrendingUp, BarChart3, Shield } from "lucide-react";

const icons = [
  { Icon: Bitcoin, x: "10%", y: "20%", delay: 0 },
  { Icon: Coins, x: "85%", y: "15%", delay: 0.5 },
  { Icon: Wallet, x: "75%", y: "70%", delay: 1 },
  { Icon: TrendingUp, x: "15%", y: "75%", delay: 1.5 },
  { Icon: BarChart3, x: "50%", y: "10%", delay: 2 },
  { Icon: Shield, x: "90%", y: "45%", delay: 2.5 },
];

export function FloatingIcons() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {icons.map(({ Icon, x, y, delay }, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.2, 1],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon className="w-8 h-8 md:w-12 md:h-12 text-purple-500/20" />
        </motion.div>
      ))}
    </div>
  );
}
