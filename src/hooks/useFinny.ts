import { useState, useCallback } from "react";
import { 
  getRandomGreeting, 
  getMessageByTrigger, 
  getRandomEncouragement,
  getCelebrationMessage 
} from "@/data/finny-messages";
import type { FinnyMessage } from "@/types";

interface UseFinnyReturn {
  currentMessage: FinnyMessage | null;
  isDialogOpen: boolean;
  showGreeting: (trigger: string) => void;
  showTip: (trigger: string) => void;
  showEncouragement: () => void;
  showCelebration: (trigger: string, replacements: Record<string, string | number>) => void;
  closeDialog: () => void;
  getMessage: () => string;
}

export function useFinny(): UseFinnyReturn {
  const [currentMessage, setCurrentMessage] = useState<FinnyMessage | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState<string>("");

  const showGreeting = useCallback((trigger: string) => {
    const message = getRandomGreeting(trigger);
    setCurrentMessage(message);
    setCustomMessage("");
    setIsDialogOpen(true);
  }, []);

  const showTip = useCallback((trigger: string) => {
    const message = getMessageByTrigger(trigger);
    if (message) {
      setCurrentMessage(message);
      setCustomMessage("");
      setIsDialogOpen(true);
    }
  }, []);

  const showEncouragement = useCallback(() => {
    const message = getRandomEncouragement();
    setCurrentMessage(message);
    setCustomMessage("");
    setIsDialogOpen(true);
  }, []);

  const showCelebration = useCallback(
    (trigger: string, replacements: Record<string, string | number>) => {
      const message = getCelebrationMessage(trigger, replacements);
      setCustomMessage(message);
      setCurrentMessage(null);
      setIsDialogOpen(true);
    },
    []
  );

  const closeDialog = useCallback(() => {
    setIsDialogOpen(false);
  }, []);

  const getMessage = useCallback(() => {
    return customMessage || currentMessage?.message || "";
  }, [customMessage, currentMessage]);

  return {
    currentMessage,
    isDialogOpen,
    showGreeting,
    showTip,
    showEncouragement,
    showCelebration,
    closeDialog,
    getMessage,
  };
}
