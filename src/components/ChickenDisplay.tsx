import React from 'react';
import { useGameStore } from '../store/gameStore';

import eggImage from '../assets/egg.png';
import babyChickImage from '../assets/baby_chick.png';
import teenChickenImage from '../assets/teen_chicken.png';
import adultChickenImage from '../assets/adult_chicken.png';

const ChickenDisplay: React.FC = () => {
  const { egg, chicken, tapEgg } = useGameStore();

  const handleClick = () => {
    if (!egg.isHatched) {
      tapEgg();
    }
  };

  const getImageSrc = () => {
    if (!egg.isHatched) {
      return eggImage;
    }
    switch (chicken.stage) {
      case 'baby':
        return babyChickImage;
      case 'teen':
        return teenChickenImage;
      case 'adult':
        return adultChickenImage;
      default:
        return eggImage; // Fallback
    }
  };

  return (
    <div className="chicken-display" onClick={handleClick}>
      <img src={getImageSrc()} alt={egg.isHatched ? `Chicken (${chicken.stage})` : 'Egg'} style={{ width: '100px', height: '100px', imageRendering: 'pixelated' }} />
      {!egg.isHatched && <p>Hatching Progress: {egg.hatchingProgress.toFixed(0)}%</p>}
    </div>
  );
};

export default ChickenDisplay;
