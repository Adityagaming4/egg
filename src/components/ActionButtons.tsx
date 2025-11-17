import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';

const ActionButtons: React.FC = () => {
  const navigate = useNavigate();
  const { feedChicken, cleanChicken, walkChicken, adventureChicken, sleepChicken } = useGameStore();

  return (
    <div className="action-buttons">
      <button onClick={() => feedChicken(20)}>Feed</button>
      <button onClick={() => cleanChicken(20)}>Clean</button>
      <button onClick={walkChicken}>Walk</button>
      <button onClick={adventureChicken}>Adventure</button>
      <button onClick={sleepChicken}>Sleep</button>
      <button onClick={() => navigate('/memory-match')}>Play Memory Match</button>
    </div>
  );
};

export default ActionButtons;
