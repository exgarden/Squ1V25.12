import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LandingPage } from "./LandingPage";
import { Dashboard } from "./Dashboard";

type View = "landing" | "dashboard";

export function CryptoLearnApp() {
  const [currentView, setCurrentView] = useState<View>("landing");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AnimatePresence mode="wait">
        {currentView === "landing" ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4 }}
          >
            <LandingPage onGetStarted={() => setCurrentView("dashboard")} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Dashboard onBack={() => setCurrentView("landing")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
