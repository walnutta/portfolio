import { useState, useEffect } from "react";

const SummaryModal = ({ isOpen, onClose }) => {
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      title: "Tech Stack",
      icon: "💻",
      items: [
        { name: "Python", description: "Data, backend, scripting" },
        { name: "C++", description: "Systems programming (CSE 335, 331)" },
        { name: "JavaScript / React", description: "Frontend development" },
        { name: "HTML / CSS", description: "Responsive UI design" },
        { name: "Git & GitHub", description: "Version control" },
        { name: "Linux", description: "WSL, bash, daily driver soon :]" },
      ]
    },
    {
      title: "Coursework",
      icon: "📚",
      items: [
        { name: "CSE 231", description: "Intro Programming (Python)" },
        { name: "CSE 232", description: "Advanced C++" },
        { name: "CSE 260", description: "Discrete Math" },
        { name: "CSE 320", description: "Computer Architecture" },
        { name: "CSE 331", description: "Algorithms & Data Structures" },
        { name: "CSE 335", description: "OO Software Design (C++)" },
        { name: "MTH 314", description: "Linear Algebra" },
        { name: "STT 351", description: "Probability & Stats" },
      ]
    },
    {
      title: "Hobbies",
      icon: "🎨",
      items: [
        { name: "Cooking Asian food", description: "Vietnamese + Korean cooking" },
        { name: "Photography", description: "Nature + portrait" },
        { name: "Gaming", description: "RPGs + strategy games" },
        { name: "Reading", description: "Sci-fi, ML blogs" },
        { name: "Side Projects", description: "Web apps, tools, automation" },
      ]
    }
  ];

  const handleNext = () => {
    setActiveCard((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setActiveCard((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY > 0) handleNext();
    else handlePrev();
  };

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="summary-overlay" onClick={onClose}>
      <div className="summary-container" onClick={(e) => e.stopPropagation()}>
        
        <button className="summary-close" onClick={onClose}>✕</button>

        <div className="summary-header">
          <h1>Summary</h1>
          <p>Scroll, swipe, or click to explore</p>
        </div>

        <div className="summary-card-stack" onWheel={handleWheel}>
          {cards.map((card, index) => {
            const offset = index - activeCard;
            const isActive = offset === 0;

            return (
              <div
                key={index}
                className={`summary-card-wrapper ${isActive ? "active" : ""}`}
                onClick={() => {
                  if (offset > 0) handleNext();
                  if (offset < 0) handlePrev();
                }}
                style={{
                  left: '50%',
                  marginLeft: '-210px',
                  transform: `
                    translateX(${offset * 110}px)
                    translateY(${Math.abs(offset) * 12}px)
                    scale(${isActive ? 1 : 0.9 - Math.abs(offset) * 0.05})
                    rotateY(${offset * 12}deg)
                  `,
                  opacity: Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.25,
                  zIndex: 20 - Math.abs(offset),
                  pointerEvents: Math.abs(offset) <= 1 ? 'auto' : 'none'
                }}
              >
                <div className="summary-card">
                  <div className="summary-card-header">
                    <span className="summary-card-icon">{card.icon}</span>
                    <h2>{card.title}</h2>
                  </div>

                  <div className="summary-card-content">
                    {card.items.map((item, idx) => (
                      <div key={idx} className="summary-item">
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="summary-nav">
          <button onClick={handlePrev}>‹</button>

          <div className="summary-dots">
            {cards.map((_, idx) => (
              <div
                key={idx}
                className={`summary-dot ${idx === activeCard ? "active" : ""}`}
                onClick={() => setActiveCard(idx)}
              />
            ))}
          </div>

          <button onClick={handleNext}>›</button>
        </div>

        <div className="summary-footer">
          {cards[activeCard].title}
        </div>

      </div>
    </div>
  );
};

export default SummaryModal;