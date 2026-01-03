import React, { useState, useEffect } from 'react';
import './ProductivityTip.css';

const PRODUCTIVITY_TIPS = [
  {
    id: 1,
    title: "Prioritize with the Eisenhower Matrix",
    tip: "Categorize tasks into four quadrants: urgent/important, not urgent/important, urgent/not important, and not urgent/not important. Focus on important tasks first.",
    icon: "🎯"
  },
  {
    id: 2,
    title: "Use the Pomodoro Technique",
    tip: "Work in focused 25-minute intervals with 5-minute breaks. After four cycles, take a longer 15-30 minute break.",
    icon: "⏰"
  },
  {
    id: 3,
    title: "Break Down Large Tasks",
    tip: "Divide complex projects into smaller, manageable subtasks. This makes them less overwhelming and easier to track.",
    icon: "🧩"
  },
  {
    id: 4,
    title: "Set SMART Goals",
    tip: "Make goals Specific, Measurable, Achievable, Relevant, and Time-bound for better clarity and motivation.",
    icon: "✅"
  },
  {
    id: 5,
    title: "Review and Reflect Daily",
    tip: "Spend 5-10 minutes at the end of each day reviewing accomplishments and planning for tomorrow.",
    icon: "📅"
  },
  {
    id: 6,
    title: "Minimize Distractions",
    tip: "Turn off non-essential notifications and create a dedicated workspace to maintain focus.",
    icon: "📵"
  }
];

const ProductivityTip = () => {
  const [currentTip, setCurrentTip] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentTip((prev) => (prev + 1) % PRODUCTIVITY_TIPS.length);
        setIsVisible(true);
      }, 300);
    }, 15000); // Change tip every 15 seconds

    return () => clearInterval(interval);
  }, []);

  const handleNextTip = () => {
    setIsVisible(false);
    setTimeout(() => {
      setCurrentTip((prev) => (prev + 1) % PRODUCTIVITY_TIPS.length);
      setIsVisible(true);
    }, 300);
  };

  const handlePreviousTip = () => {
    setIsVisible(false);
    setTimeout(() => {
      setCurrentTip((prev) => (prev - 1 + PRODUCTIVITY_TIPS.length) % PRODUCTIVITY_TIPS.length);
      setIsVisible(true);
    }, 300);
  };

  if (PRODUCTIVITY_TIPS.length === 0) return null;

  return (
    <div className="productivity-tip">
      <div className={`tip-content ${isVisible ? 'visible' : 'hidden'}`}>
        <div className="tip-header">
          <span className="tip-icon">{PRODUCTIVITY_TIPS[currentTip].icon}</span>
          <h3 className="tip-title">{PRODUCTIVITY_TIPS[currentTip].title}</h3>
        </div>
        <p className="tip-text">{PRODUCTIVITY_TIPS[currentTip].tip}</p>
        <div className="tip-navigation">
          <button className="tip-nav-button" onClick={handlePreviousTip}>
            ← Previous
          </button>
          <span className="tip-counter">
            {currentTip + 1} / {PRODUCTIVITY_TIPS.length}
          </span>
          <button className="tip-nav-button" onClick={handleNextTip}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductivityTip;