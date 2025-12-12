import type { FinnyMessage } from "@/types";

export const finnyMessages: FinnyMessage[] = [
  // Greetings
  {
    id: "greeting-1",
    type: "greeting",
    message: "Hey there! 👋 I'm Finny, your personal finance friend. Think of me as your GPS through the world of money - I'll help you navigate every turn!",
    trigger: "first_visit",
    emoji: "👋",
  },
  {
    id: "greeting-2",
    type: "greeting",
    message: "Welcome back, superstar! 🌟 Ready to learn more about money today? I've got some exciting lessons waiting for you!",
    trigger: "return_visit",
    emoji: "🌟",
  },
  {
    id: "greeting-3",
    type: "greeting",
    message: "Great to see you again! 🎉 Your streak is looking amazing. Let's keep that momentum going!",
    trigger: "streak_active",
    emoji: "🎉",
  },

  // Tips
  {
    id: "tip-money",
    type: "tip",
    message: "Money is just a tool for trading! Long ago, people traded chickens for bread. Now we use dollars, but crypto is the new kid on the block! 🐔➡️💰",
    trigger: "lesson_what-is-money",
    emoji: "💡",
  },
  {
    id: "tip-saving",
    type: "tip",
    message: "Here's a secret: Pay yourself first! Before spending on anything else, put some money into savings. Your future self will thank you! 🐷",
    trigger: "lesson_earning-spending-saving",
    emoji: "💡",
  },
  {
    id: "tip-budget",
    type: "tip",
    message: "The 50/30/20 rule is like a recipe for financial success: 50% for needs, 30% for wants, and 20% for savings. Simple but powerful! 📊",
    trigger: "lesson_art-of-budgeting",
    emoji: "💡",
  },
  {
    id: "tip-credit",
    type: "tip",
    message: "Credit cards are powerful tools - like fire. Use them wisely! Always pay your full balance each month to avoid interest charges. 🔥",
    trigger: "lesson_credit-cards-deep-dive",
    emoji: "⚠️",
  },
  {
    id: "tip-blockchain",
    type: "tip",
    message: "Think of blockchain as a notebook that everyone can see but no one can erase! It's like a permanent record that keeps everyone honest. 📓",
    trigger: "lesson_what-is-cryptocurrency",
    emoji: "💡",
  },
  {
    id: "tip-wallet",
    type: "tip",
    message: "Your seed phrase is like the master key to your crypto kingdom. Never share it with anyone, and store it somewhere super safe! 🔐",
    trigger: "lesson_crypto-wallets",
    emoji: "⚠️",
  },

  // Encouragement
  {
    id: "encourage-1",
    type: "encouragement",
    message: "You're doing amazing! Every lesson you complete is a step toward financial freedom. Keep going! 💪",
    trigger: "lesson_complete",
    emoji: "💪",
  },
  {
    id: "encourage-2",
    type: "encouragement",
    message: "Don't worry if this seems tricky at first. Even the best investors started exactly where you are now! 🌱",
    trigger: "quiz_retry",
    emoji: "🌱",
  },
  {
    id: "encourage-3",
    type: "encouragement",
    message: "I believe in you! Take your time with this lesson - understanding is more important than speed. 🐢",
    trigger: "lesson_slow",
    emoji: "🐢",
  },
  {
    id: "encourage-4",
    type: "encouragement",
    message: "You've got this! Remember, every expert was once a beginner. You're building skills that will last a lifetime! 🎯",
    trigger: "difficult_topic",
    emoji: "🎯",
  },

  // Celebrations
  {
    id: "celebrate-lesson",
    type: "celebration",
    message: "🎉 Woohoo! You just completed a lesson! That's {xp} XP in your pocket. You're on fire!",
    trigger: "lesson_complete",
    emoji: "🎉",
  },
  {
    id: "celebrate-quiz",
    type: "celebration",
    message: "🏆 Amazing quiz score! You really know your stuff! Here's a bonus {xp} XP for being awesome!",
    trigger: "quiz_pass",
    emoji: "🏆",
  },
  {
    id: "celebrate-perfect",
    type: "celebration",
    message: "🌟 PERFECT SCORE! You're absolutely crushing it! Your brain is like a money-making machine!",
    trigger: "quiz_perfect",
    emoji: "🌟",
  },
  {
    id: "celebrate-streak",
    type: "celebration",
    message: "🔥 {streak} day streak! Your dedication is inspiring! Keep that fire burning!",
    trigger: "streak_milestone",
    emoji: "🔥",
  },
  {
    id: "celebrate-level",
    type: "celebration",
    message: "⬆️ LEVEL UP! You're now Level {level}: {title}! The world of finance is opening up to you!",
    trigger: "level_up",
    emoji: "⬆️",
  },
  {
    id: "celebrate-achievement",
    type: "celebration",
    message: "🏅 Achievement Unlocked: {achievement}! You earned {xp} bonus XP! You're building an impressive collection!",
    trigger: "achievement_unlock",
    emoji: "🏅",
  },

  // Hints
  {
    id: "hint-quiz",
    type: "hint",
    message: "Psst! 🤫 Remember what we learned about {topic}? The answer might be hiding there!",
    trigger: "quiz_struggle",
    emoji: "🤫",
  },
  {
    id: "hint-review",
    type: "hint",
    message: "Not sure about this one? No worries! You can always go back and review the lesson. Learning takes time! 📖",
    trigger: "quiz_wrong",
    emoji: "📖",
  },

  // Warnings
  {
    id: "warning-scam",
    type: "warning",
    message: "⚠️ Important: If something sounds too good to be true in crypto, it probably is! Always do your research and never share your private keys!",
    trigger: "crypto_safety",
    emoji: "⚠️",
  },
  {
    id: "warning-credit",
    type: "warning",
    message: "⚠️ Remember: Credit card debt can grow quickly due to interest. Only spend what you can pay back in full each month!",
    trigger: "credit_lesson",
    emoji: "⚠️",
  },
];

// Get random greeting
export function getRandomGreeting(trigger: string): FinnyMessage {
  const greetings = finnyMessages.filter(
    m => m.type === "greeting" && m.trigger === trigger
  );
  return greetings[Math.floor(Math.random() * greetings.length)] || finnyMessages[0];
}

// Get message by trigger
export function getMessageByTrigger(trigger: string): FinnyMessage | undefined {
  return finnyMessages.find(m => m.trigger === trigger);
}

// Get random encouragement
export function getRandomEncouragement(): FinnyMessage {
  const encouragements = finnyMessages.filter(m => m.type === "encouragement");
  return encouragements[Math.floor(Math.random() * encouragements.length)];
}

// Get celebration message with replacements
export function getCelebrationMessage(
  trigger: string,
  replacements: Record<string, string | number>
): string {
  const message = finnyMessages.find(
    m => m.type === "celebration" && m.trigger === trigger
  );
  if (!message) return "";
  
  let text = message.message;
  Object.entries(replacements).forEach(([key, value]) => {
    text = text.replace(`{${key}}`, String(value));
  });
  return text;
}
