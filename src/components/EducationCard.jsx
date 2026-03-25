import React, { useState } from "react";
import "../styles/EducationCard.css";

const EducationCard = ({ card }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "#4CAF50";
      case "Intermediate":
        return "#FFC107";
      case "Advanced":
        return "#FF5722";
      default:
        return "#2196F3";
    }
  };

  return (
    <div className="education-card">
      <div className="card-header">
        <h3>{card.title}</h3>
        <span
          className="difficulty-badge"
          style={{ backgroundColor: getDifficultyColor(card.difficulty) }}
        >
          {card.difficulty}
        </span>
      </div>

      <p className="card-description">{card.description}</p>

      <div className="card-meta">
        <span className="duration">⏱️ {card.duration}</span>
      </div>

      {isExpanded && (
        <div className="card-content">
          <p>{card.content}</p>
        </div>
      )}

      <button
        className="read-more-btn"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? "Show Less" : "Read More"}
      </button>
    </div>
  );
};

export default EducationCard;
