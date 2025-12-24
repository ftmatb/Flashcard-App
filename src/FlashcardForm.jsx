import React, { useState } from 'react';

function FlashcardForm({ addCard }) {
  const [side1, setSide1] = useState('');
  const [side2, setSide2] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (side1.trim() && side2.trim()) {
      addCard({ side1, side2 });
      setSide1('');
      setSide2('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flashcard-form">
      <div className="form-group">
        <label htmlFor="side1">Side 1</label>
        <input
          type="text"
          id="side1"
          value={side1}
          onChange={(e) => setSide1(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="side2">Side 2</label>
        <input
          type="text"
          id="side2"
          value={side2}
          onChange={(e) => setSide2(e.target.value)}
        />
      </div>
      <button type="submit">Add Card</button>
    </form>
  );
}

export default FlashcardForm;