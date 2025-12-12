import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FinnyAvatar } from "./FinnyAvatar";

interface FinnyDialogProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  mood?: "happy" | "excited" | "thinking" | "encouraging" | "celebrating";
  title?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function FinnyDialog({
  isOpen,
  onClose,
  message,
  mood = "happy",
  title = "Finny says...",
  actionLabel,
  onAction,
}: FinnyDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Dialog */}
          <motion.div
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="relative bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
              {/* Gradient header */}
              <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-cyan-500/20" />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/10 transition-colors z-10"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>

              {/* Content */}
              <div className="relative pt-8 pb-6 px-6">
                {/* Finny Avatar */}
                <div className="flex justify-center mb-4">
                  <FinnyAvatar size="lg" mood={mood} animate />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-center mb-3 gradient-text">
                  {title}
                </h3>

                {/* Message */}
                <motion.p
                  className="text-center text-muted-foreground leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {message}
                </motion.p>

                {/* Actions */}
                <div className="flex justify-center gap-3 mt-6">
                  {actionLabel && onAction ? (
                    <>
                      <Button variant="outline" onClick={onClose}>
                        Maybe Later
                      </Button>
                      <Button
                        onClick={() => {
                          onAction();
                          onClose();
                        }}
                        className="gradient-primary"
                      >
                        {actionLabel}
                      </Button>
                    </>
                  ) : (
                    <Button onClick={onClose} className="gradient-primary">
                      Got it! 👍
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
