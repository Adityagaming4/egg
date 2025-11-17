import React, { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import Farm from '../components/Farm';
import ChickenStats from '../components/ChickenStats';
import ActionButtons from '../components/ActionButtons';
import Egg from '../components/Egg';
import ThreeDSLayout from '../components/ThreeDSLayout';

const Game: React.FC = () => {
  const { egg, updateGame } = useGameStore();

  useEffect(() => {
    const gameLoop = setInterval(() => {
      updateGame();
    }, 1000 * 60); // Update every minute

    return () => clearInterval(gameLoop);
  }, [updateGame]);

  return (
    <div className="game-container">
      <h1>Pixel-Pet</h1>
      {egg.isHatched ? (
        <ThreeDSLayout
          topScreen={<Farm />}
          bottomScreen={
            <>
              <ChickenStats />
              <ActionButtons />
            </>
          }
        />
      ) : (
        <Egg />
      )}
    </div>
  );
};

export default Game;
