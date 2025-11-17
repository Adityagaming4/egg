import React from 'react';
import { useGameStore } from '../store/gameStore';

const ChickenStats: React.FC = () => {
  const { chicken } = useGameStore();

  return (
    <div className="chicken-stats">
      <h2>Chicken Stats</h2>
      <p>Level: {chicken.level}</p>
      <p>XP: {chicken.xp}</p>
      <p>Hunger: {chicken.hunger}%</p>
      <p>Cleanliness: {chicken.cleanliness}%</p>
      <p>Energy: {chicken.energy}%</p>
      <p>Happiness: {chicken.happiness}%</p>
      <p>Health: {chicken.health}%</p>
    </div>
  );
};

export default ChickenStats;
