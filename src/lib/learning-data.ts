import { 
  Bitcoin, 
  Blocks, 
  Wallet, 
  TrendingUp, 
  Image, 
  Coins,
  Shield,
  BarChart3,
  type LucideIcon
} from "lucide-react";

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: string;
  lessons: number;
  isLocked: boolean;
  progress: number;
  topics: string[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  duration: string;
  isCompleted: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}

export const modules: Module[] = [
  {
    id: "blockchain-basics",
    title: "Blockchain Basics",
    description: "Understand the fundamental technology behind cryptocurrencies. Learn how blocks, chains, and consensus mechanisms work.",
    icon: Blocks,
    difficulty: "beginner",
    duration: "2 hours",
    lessons: 6,
    isLocked: false,
    progress: 0,
    topics: ["What is Blockchain?", "Decentralization", "Consensus Mechanisms", "Cryptographic Hashing", "Smart Contracts Intro", "Use Cases"],
  },
  {
    id: "bitcoin-fundamentals",
    title: "Bitcoin Fundamentals",
    description: "Dive deep into Bitcoin, the first and most valuable cryptocurrency. Learn about mining, halving, and the Bitcoin network.",
    icon: Bitcoin,
    difficulty: "beginner",
    duration: "3 hours",
    lessons: 8,
    isLocked: false,
    progress: 0,
    topics: ["Bitcoin History", "How Bitcoin Works", "Mining & Proof of Work", "Bitcoin Halving", "Lightning Network", "Bitcoin Wallets", "Security Best Practices", "Bitcoin Economics"],
  },
  {
    id: "ethereum-defi",
    title: "Ethereum & DeFi",
    description: "Explore Ethereum's smart contract platform and the decentralized finance ecosystem built on top of it.",
    icon: Coins,
    difficulty: "intermediate",
    duration: "4 hours",
    lessons: 10,
    isLocked: true,
    progress: 0,
    topics: ["Ethereum Overview", "Smart Contracts Deep Dive", "ERC-20 Tokens", "DeFi Protocols", "Yield Farming", "Liquidity Pools", "DEXs vs CEXs", "Gas & Transactions", "Layer 2 Solutions", "Ethereum 2.0"],
  },
  {
    id: "nfts-digital-assets",
    title: "NFTs & Digital Assets",
    description: "Learn about non-fungible tokens, digital art, and the future of digital ownership and collectibles.",
    icon: Image,
    difficulty: "intermediate",
    duration: "2.5 hours",
    lessons: 7,
    isLocked: true,
    progress: 0,
    topics: ["What are NFTs?", "NFT Standards", "Creating NFTs", "NFT Marketplaces", "Digital Art & Collectibles", "Gaming NFTs", "Future of NFTs"],
  },
  {
    id: "crypto-wallets",
    title: "Crypto Wallets & Security",
    description: "Master the art of securing your crypto assets. Learn about different wallet types and security best practices.",
    icon: Wallet,
    difficulty: "beginner",
    duration: "1.5 hours",
    lessons: 5,
    isLocked: false,
    progress: 0,
    topics: ["Types of Wallets", "Hot vs Cold Storage", "Seed Phrases", "Hardware Wallets", "Security Best Practices"],
  },
  {
    id: "trading-strategies",
    title: "Trading Strategies",
    description: "Learn technical analysis, trading patterns, and risk management strategies for cryptocurrency trading.",
    icon: TrendingUp,
    difficulty: "advanced",
    duration: "5 hours",
    lessons: 12,
    isLocked: true,
    progress: 0,
    topics: ["Technical Analysis Basics", "Chart Patterns", "Indicators & Oscillators", "Support & Resistance", "Risk Management", "Position Sizing", "Trading Psychology", "Market Cycles", "Order Types", "Portfolio Management", "Tax Implications", "Advanced Strategies"],
  },
];

export const quizQuestions: Record<string, QuizQuestion[]> = {
  "blockchain-basics": [
    {
      id: "bb-1",
      question: "What is the primary purpose of blockchain technology?",
      options: [
        "To create digital currencies",
        "To provide a decentralized, immutable ledger",
        "To replace traditional banking",
        "To enable faster internet speeds"
      ],
      correctAnswer: 1,
      explanation: "Blockchain's primary purpose is to provide a decentralized, immutable ledger that can record transactions without the need for a central authority."
    },
    {
      id: "bb-2",
      question: "What is a 'block' in blockchain?",
      options: [
        "A type of cryptocurrency",
        "A collection of transactions bundled together",
        "A mining computer",
        "A digital wallet"
      ],
      correctAnswer: 1,
      explanation: "A block is a collection of transactions that are bundled together and added to the blockchain after being validated."
    },
    {
      id: "bb-3",
      question: "What does 'decentralization' mean in the context of blockchain?",
      options: [
        "All data is stored in one location",
        "No single entity controls the network",
        "Only banks can access the network",
        "The network is controlled by governments"
      ],
      correctAnswer: 1,
      explanation: "Decentralization means that no single entity has control over the entire network. Instead, it's distributed across many participants."
    },
  ],
  "bitcoin-fundamentals": [
    {
      id: "bf-1",
      question: "Who created Bitcoin?",
      options: [
        "Vitalik Buterin",
        "Satoshi Nakamoto",
        "Elon Musk",
        "Mark Zuckerberg"
      ],
      correctAnswer: 1,
      explanation: "Bitcoin was created by an anonymous person or group using the pseudonym Satoshi Nakamoto in 2008."
    },
    {
      id: "bf-2",
      question: "What is Bitcoin halving?",
      options: [
        "When Bitcoin's price drops by 50%",
        "When the block reward for miners is cut in half",
        "When half of all Bitcoin is burned",
        "When transaction fees are reduced by half"
      ],
      correctAnswer: 1,
      explanation: "Bitcoin halving is an event that occurs approximately every 4 years where the block reward for miners is cut in half, reducing the rate of new Bitcoin creation."
    },
    {
      id: "bf-3",
      question: "What is the maximum supply of Bitcoin?",
      options: [
        "Unlimited",
        "21 million",
        "100 million",
        "1 billion"
      ],
      correctAnswer: 1,
      explanation: "Bitcoin has a fixed maximum supply of 21 million coins, making it a deflationary asset."
    },
  ],
};

export const glossaryTerms: GlossaryTerm[] = [
  { term: "Blockchain", definition: "A distributed digital ledger that records transactions across many computers in a way that makes it nearly impossible to alter retroactively.", category: "Technology" },
  { term: "Bitcoin", definition: "The first and most well-known cryptocurrency, created in 2009 by Satoshi Nakamoto.", category: "Cryptocurrency" },
  { term: "Ethereum", definition: "A decentralized platform that enables smart contracts and decentralized applications (dApps).", category: "Cryptocurrency" },
  { term: "DeFi", definition: "Decentralized Finance - financial services built on blockchain technology without traditional intermediaries.", category: "Finance" },
  { term: "NFT", definition: "Non-Fungible Token - a unique digital asset that represents ownership of a specific item like art, music, or collectibles.", category: "Digital Assets" },
  { term: "Wallet", definition: "A digital tool that allows you to store, send, and receive cryptocurrencies.", category: "Security" },
  { term: "Mining", definition: "The process of validating transactions and adding them to the blockchain, often rewarded with cryptocurrency.", category: "Technology" },
  { term: "Smart Contract", definition: "Self-executing contracts with the terms directly written into code on the blockchain.", category: "Technology" },
  { term: "Gas", definition: "The fee required to execute transactions or smart contracts on the Ethereum network.", category: "Technology" },
  { term: "HODL", definition: "A term meaning to hold onto cryptocurrency rather than selling, originating from a misspelling of 'hold'.", category: "Trading" },
  { term: "Altcoin", definition: "Any cryptocurrency other than Bitcoin.", category: "Cryptocurrency" },
  { term: "Staking", definition: "Locking up cryptocurrency to support network operations and earn rewards.", category: "Finance" },
  { term: "Seed Phrase", definition: "A series of words that can be used to recover a cryptocurrency wallet.", category: "Security" },
  { term: "Private Key", definition: "A secret cryptographic code that allows you to access and control your cryptocurrency.", category: "Security" },
  { term: "Public Key", definition: "A cryptographic code that serves as your address for receiving cryptocurrency.", category: "Security" },
];

export const achievements = [
  { id: "first-lesson", title: "First Steps", description: "Complete your first lesson", icon: "🎯", unlocked: false },
  { id: "blockchain-master", title: "Blockchain Master", description: "Complete the Blockchain Basics module", icon: "⛓️", unlocked: false },
  { id: "bitcoin-believer", title: "Bitcoin Believer", description: "Complete the Bitcoin Fundamentals module", icon: "₿", unlocked: false },
  { id: "quiz-ace", title: "Quiz Ace", description: "Score 100% on any quiz", icon: "🏆", unlocked: false },
  { id: "dedicated-learner", title: "Dedicated Learner", description: "Complete 10 lessons", icon: "📚", unlocked: false },
  { id: "crypto-expert", title: "Crypto Expert", description: "Complete all modules", icon: "🎓", unlocked: false },
];
