import React, { useState, useEffect } from 'react';
import { useGameStore } from '../store/gameStore';

interface Card {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const generateCards = (): Card[] => {
  const cardValues = ['🥚', '🐣', '🐥', '🐔', '🌾', '🌻']; // Example emojis for cards
  let id = 0;
  const cards: Card[] = [];
  cardValues.forEach(value => {
    cards.push({ id: id++, value, isFlipped: false, isMatched: false });
    cards.push({ id: id++, value, isFlipped: false, isMatched: false });
  });
  return cards.sort(() => Math.random() - 0.5); // Shuffle cards
};

const MemoryMatch: React.FC = () => {
  const [cards, setCards] = useState<Card[]>(generateCards());
  const [flippedCards, setFlippedCards] = useState<number[]>([]); // IDs of flipped cards
  const [matches, setMatches] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  const earnMoney = useGameStore((state) => state.earnMoney);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find(card => card.id === firstId);
      const secondCard = cards.find(card => card.id === secondId);

      if (firstCard && secondCard && firstCard.value === secondCard.value) {
        // Match found
        setCards(prevCards =>
          prevCards.map(card =>
            card.id === firstId || card.id === secondId ? { ...card, isMatched: true } : card
          )
        );
        setMatches(prevMatches => prevMatches + 1);
      }

      setTimeout(() => setFlippedCards([]), 1000); // Flip back after 1 second
    }
  }, [flippedCards, cards]);

  useEffect(() => {
    if (matches === cards.length / 2 && cards.length > 0) {
      setGameWon(true);
      earnMoney(50); // Reward for winning
    }
  }, [matches, cards.length, earnMoney]);

  const handleCardClick = (id: number) => {
    if (!gameStarted) setGameStarted(true);
    if (flippedCards.length === 2) return; // Prevent flipping more than 2 cards
    
    setMoves(prevMoves => prevMoves + 1);

    setCards(prevCards =>
      prevCards.map(card =>
        card.id === id ? { ...card, isFlipped: true } : card
      )
    );
    setFlippedCards(prevFlipped => [...prevFlipped, id]);
  };

  const resetGame = () => {
    setCards(generateCards());
    setFlippedCards([]);
    setMatches(0);
    setMoves(0);
    setGameStarted(false);
    setGameWon(false);
  };

  return (
    <div className="memory-match-container">
      <h2>Memory Match</h2>
      {gameWon ? (
        <div>
          <h3>You Won!</h3>
          <p>Moves: {moves}</p>
          <button onClick={resetGame}>Play Again</button>
        </div>
      ) : (
        <>
          <p>Moves: {moves}</p>
          <div className="cards-grid">
            {cards.map(card => (
              <div
                key={card.id}
                className={`memory-card ${card.isFlipped || card.isMatched ? 'flipped' : ''}`}
                onClick={() => !card.isFlipped && !card.isMatched && handleCardClick(card.id)}
              >
                {card.isFlipped || card.isMatched ? card.value : '?'}
              </div>
            ))}
          </div>
          <button onClick={resetGame}>Reset Game</button>
        </>
      )}
    </div>
  );
};

export default MemoryMatch;
