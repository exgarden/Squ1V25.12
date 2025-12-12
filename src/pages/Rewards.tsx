import { motion } from "framer-motion";
import { Wallet, Gift, Zap, TrendingUp, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EscrowBalance } from "@/components/rewards";
import { FinnyTip } from "@/components/finny";
import { getLevelFromXp, LEVELS } from "@/types";

interface RewardsProps {
  userXp: number;
  escrowBalance: number;
  completedLessons: string[];
}

export function Rewards({ userXp, escrowBalance, completedLessons }: RewardsProps) {
  const level = getLevelFromXp(userXp);
  const pendingRewards = completedLessons.length * 0.1; // $0.10 per lesson

  // XP milestones with rewards
  const xpMilestones = [
    { xp: 500, reward: "$1.00", unlocked: userXp >= 500 },
    { xp: 1500, reward: "$2.50", unlocked: userXp >= 1500 },
    { xp: 3000, reward: "$5.00", unlocked: userXp >= 3000 },
    { xp: 5000, reward: "$10.00", unlocked: userXp >= 5000 },
    { xp: 10000, reward: "$25.00", unlocked: userXp >= 10000 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Rewards</h1>
        <p className="text-muted-foreground">
          Earn real rewards as you learn and grow your financial knowledge
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Escrow Balance */}
        <div className="lg:col-span-1">
          <EscrowBalance
            balance={escrowBalance}
            pendingRewards={pendingRewards}
          />
        </div>

        {/* Rewards Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Finny Tip */}
          <FinnyTip
            message="Every lesson you complete earns you real rewards! Keep learning to grow your escrow balance. When you reach $10, you can withdraw to your wallet! 💰"
            type="tip"
          />

          {/* How to Earn */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Gift className="h-5 w-5 text-purple-400" />
                How to Earn Rewards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-secondary/50 border border-border/50"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20">
                      <Zap className="h-5 w-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Complete Lessons</h4>
                      <p className="text-xs text-muted-foreground">$0.10 per lesson</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="p-4 rounded-lg bg-secondary/50 border border-border/50"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/20">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Ace Quizzes</h4>
                      <p className="text-xs text-muted-foreground">$0.25 for 100% score</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="p-4 rounded-lg bg-secondary/50 border border-border/50"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/20">
                      <TrendingUp className="h-5 w-5 text-orange-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Level Up</h4>
                      <p className="text-xs text-muted-foreground">$0.50 - $5.00 per level</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="p-4 rounded-lg bg-secondary/50 border border-border/50"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-500/20">
                      <Clock className="h-5 w-5 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Daily Streaks</h4>
                      <p className="text-xs text-muted-foreground">$0.05 per day</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </CardContent>
          </Card>

          {/* XP Milestones */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-amber-400" />
                XP Milestones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {xpMilestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.xp}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      milestone.unlocked
                        ? "bg-green-500/10 border-green-500/30"
                        : "bg-secondary/30 border-border/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          milestone.unlocked
                            ? "bg-green-500 text-white"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        {milestone.unlocked ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <span className="text-xs font-bold">{index + 1}</span>
                        )}
                      </div>
                      <div>
                        <p className="font-medium">
                          {milestone.xp.toLocaleString()} XP
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {milestone.unlocked ? "Unlocked!" : `${milestone.xp - userXp} XP to go`}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-bold ${
                        milestone.unlocked ? "text-green-400" : "text-muted-foreground"
                      }`}
                    >
                      {milestone.reward}
                    </span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Level Rewards */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Wallet className="h-5 w-5 text-indigo-400" />
            Level Rewards
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {LEVELS.slice(0, 10).map((lvl, index) => {
              const isUnlocked = level.level >= lvl.level;
              const reward = (lvl.level * 0.5).toFixed(2);

              return (
                <motion.div
                  key={lvl.level}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 rounded-xl border text-center ${
                    isUnlocked
                      ? "bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/30"
                      : "bg-secondary/30 border-border/50 opacity-60"
                  }`}
                >
                  <div className="text-2xl mb-1">{lvl.badge}</div>
                  <p className="text-sm font-semibold">Level {lvl.level}</p>
                  <p className="text-xs text-muted-foreground">{lvl.title}</p>
                  <p
                    className={`text-sm font-bold mt-2 ${
                      isUnlocked ? "text-green-400" : "text-muted-foreground"
                    }`}
                  >
                    ${reward}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
