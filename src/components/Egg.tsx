import React from 'react';
import { useGameStore } from '../store/gameStore';
import eggImage from '../assets/egg.png';

const Egg: React.FC = () => {
  const { egg, tapEgg } = useGameStore();

  const handleClick = () => {
    if (!egg.isHatched) {
      tapEgg();
    }
  };

  return (
    <div className="egg-display" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <img src={eggImage} alt="Egg" style={{ width: '100px', height: '100px', imageRendering: 'pixelated' }} />
      <p>Hatching Progress: {egg.hatchingProgress.toFixed(0)}%</p>
    </div>
  );
};

export default Egg;
