import React, { useState } from "react";
import "../styles/EducationSection.css";
import EducationCard from "./EducationCard";

const EducationSection = () => {
  const [activeCategory, setActiveCategory] = useState("basics");

  const educationalContent = {
    basics: [
      {
        id: 1,
        title: "What is Cryptocurrency?",
        description: "Learn the fundamentals of digital currencies and how they work.",
        content: "Cryptocurrency is a digital or virtual currency that uses cryptography for security. Unlike traditional currencies issued by governments, cryptocurrencies operate on decentralized networks using blockchain technology. Bitcoin was the first cryptocurrency, created in 2009.",
        difficulty: "Beginner",
        duration: "5 min read",
      },
      {
        id: 2,
        title: "Understanding Blockchain",
        description: "Discover how blockchain technology powers cryptocurrencies.",
        content: "Blockchain is a distributed ledger technology that records transactions across multiple computers. Each block contains a cryptographic hash of the previous block, creating an immutable chain. This technology ensures security and transparency without a central authority.",
        difficulty: "Beginner",
        duration: "7 min read",
      },
      {
        id: 3,
        title: "What is Bitcoin?",
        description: "Explore the world's first and most well-known cryptocurrency.",
        content: "Bitcoin is a peer-to-peer electronic cash system created by an anonymous person or group using the pseudonym Satoshi Nakamoto. It was designed to enable online payments without going through a financial institution. Bitcoin has a maximum supply of 21 million coins.",
        difficulty: "Beginner",
        duration: "6 min read",
      },
    ],
    investing: [
      {
        id: 4,
        title: "Getting Started with Crypto Investing",
        description: "Learn how to begin your cryptocurrency investment journey safely.",
        content: "Before investing in cryptocurrencies, understand the market, set a budget, and start small. Use reputable exchanges, enable security features, and diversify your portfolio. Never invest more than you can afford to lose, as crypto markets are highly volatile.",
        difficulty: "Intermediate",
        duration: "8 min read",
      },
      {
        id: 5,
        title: "Wallets and Security",
        description: "Understand how to secure your cryptocurrencies.",
        content: "Crypto wallets store your private keys needed to access your coins. There are hot wallets (online) and cold wallets (offline). Use strong passwords, enable 2FA, and never share your private keys. Hardware wallets offer the highest security for large holdings.",
        difficulty: "Intermediate",
        duration: "6 min read",
      },
      {
        id: 6,
        title: "Risk Management Strategies",
        description: "Learn techniques to manage risks in crypto investing.",
        content: "Diversify your portfolio across different cryptocurrencies. Use stop-loss orders to limit potential losses. Dollar-cost averaging helps reduce the impact of volatility. Never use leverage unless you understand the risks completely.",
        difficulty: "Intermediate",
        duration: "7 min read",
      },
    ],
    advanced: [
      {
        id: 7,
        title: "Smart Contracts and DeFi",
        description: "Explore decentralized finance and smart contracts.",
        content: "Smart contracts are self-executing contracts with terms written in code on blockchain networks. DeFi (Decentralized Finance) uses these smart contracts to provide financial services without intermediaries. Ethereum popularized smart contracts, enabling complex decentralized applications.",
        difficulty: "Advanced",
        duration: "10 min read",
      },
      {
        id: 8,
        title: "Technical Analysis for Crypto",
        description: "Learn to analyze price charts and market trends.",
        content: "Technical analysis involves studying price charts and volume data to predict future movements. Key tools include moving averages, RSI, MACD, and support/resistance levels. This approach assumes historical price action can indicate future trends.",
        difficulty: "Advanced",
        duration: "12 min read",
      },
      {
        id: 9,
        title: "Mining and Staking",
        description: "Understand how cryptocurrencies are validated and earned.",
        content: "Mining validates transactions on Proof-of-Work networks like Bitcoin by solving complex puzzles. Staking involves locking up coins to validate transactions on Proof-of-Stake networks, earning rewards. Both methods help secure the network.",
        difficulty: "Advanced",
        duration: "9 min read",
      },
    ],
  };

  const categories = [
    { id: "basics", label: "Basics", icon: "📚" },
    { id: "investing", label: "Investing", icon: "💰" },
    { id: "advanced", label: "Advanced", icon: "🚀" },
  ];

  return (
    <div className="education-container">
      <div className="education-header">
        <h2>Crypto Education Hub</h2>
        <p>Learn everything you need to know about cryptocurrency and blockchain</p>
      </div>

      <div className="education-categories">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-btn ${activeCategory === category.id ? "active" : ""}`}
            onClick={() => setActiveCategory(category.id)}
          >
            <span className="category-icon">{category.icon}</span>
            {category.label}
          </button>
        ))}
      </div>

      <div className="education-grid">
        {educationalContent[activeCategory].map((item) => (
          <EducationCard key={item.id} card={item} />
        ))}
      </div>
    </div>
  );
};

export default EducationSection;
