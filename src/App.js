import React, { useState } from 'react';
import Flashcard from './Flashcard.jsx';
import FlashcardForm from './FlashcardForm.jsx';
import './App.css';

function App() {
  const [cards, setCards] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const addCard = (card) => {
    setCards([...cards, { ...card, id: Date.now() }]);
  };

  const filteredCards = cards.filter(card =>
    card.side1.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.side2.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Flashcard App</h1>
      <FlashcardForm addCard={addCard} />
      <div className="search-container">
        <input
          type="text"
          placeholder="Search cards..."
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flashcard-container">
        {filteredCards.map(card => (
          <Flashcard key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}

export default App;
