import { motion } from "framer-motion";
import { Wallet, TrendingUp, Gift, Lock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface EscrowBalanceProps {
  balance: number;
  pendingRewards: number;
  onWithdraw?: () => void;
}

export function EscrowBalance({ balance, pendingRewards, onWithdraw }: EscrowBalanceProps) {
  const canWithdraw = balance >= 10; // Minimum withdrawal amount

  return (
    <Card className="border-border/50 bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-sm overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Wallet className="h-5 w-5 text-amber-400" />
            Escrow Balance
          </CardTitle>
          <span className="text-xs px-2 py-1 rounded-full bg-amber-500/20 text-amber-400">
            Coming Soon
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Balance */}
        <div className="text-center py-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-4xl font-bold gradient-gold bg-clip-text text-transparent"
          >
            ${balance.toFixed(2)}
          </motion.div>
          <p className="text-sm text-muted-foreground mt-1">Available Balance</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 rounded-lg bg-secondary/50 text-center">
            <div className="flex items-center justify-center gap-1 text-green-400 mb-1">
              <TrendingUp className="h-4 w-4" />
              <span className="text-lg font-bold">${pendingRewards.toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted-foreground">Pending Rewards</p>
          </div>
          <div className="p-3 rounded-lg bg-secondary/50 text-center">
            <div className="flex items-center justify-center gap-1 text-purple-400 mb-1">
              <Gift className="h-4 w-4" />
              <span className="text-lg font-bold">$10.00</span>
            </div>
            <p className="text-xs text-muted-foreground">Min. Withdrawal</p>
          </div>
        </div>

        {/* How it works */}
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
            <Lock className="h-4 w-4 text-amber-400" />
            How Escrow Works
          </h4>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Complete lessons to earn real rewards</li>
            <li>• Rewards are held in escrow until withdrawal</li>
            <li>• Minimum $10 balance required to withdraw</li>
            <li>• Withdraw to your connected wallet</li>
          </ul>
        </div>

        {/* Withdraw Button */}
        <Button
          className="w-full"
          variant={canWithdraw ? "default" : "secondary"}
          disabled={!canWithdraw}
          onClick={onWithdraw}
        >
          {canWithdraw ? (
            <>
              <Wallet className="mr-2 h-4 w-4" />
              Withdraw Funds
            </>
          ) : (
            <>
              <Lock className="mr-2 h-4 w-4" />
              Earn ${(10 - balance).toFixed(2)} more to withdraw
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
