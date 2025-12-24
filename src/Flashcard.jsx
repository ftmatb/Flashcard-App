import React, { useState } from 'react';

function Flashcard({ card }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className={`flashcard ${isFlipped ? 'flipped' : ''}`} onClick={handleClick}>
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <p>{card.side1}</p>
        </div>
        <div className="flashcard-back">
          <p>{card.side2}</p>
        </div>
      </div>
    </div>
  );
}

export default Flashcard;