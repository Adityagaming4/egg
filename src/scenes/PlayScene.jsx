import React from 'react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * The play scene for the pet to have fun.
 * @param {object} props - The component props.
 * @param {number} props.ballPos - The position of the ball.
 * @returns {JSX.Element} The rendered play scene.
 */
const PlayScene = ({ ballPos }) => (
    <div className="absolute inset-0 bg-pink-100 flex flex-col items-center justify-center relative">
         <div className="absolute bottom-10 transition-all duration-500 ease-in-out" style={{ transform: `translateX(${ballPos}px)` }}>
            <PixelSprite data={SPRITES.ball} scale={4} />
         </div>
        <div className="flex-1 relative flex items-center justify-center z-20 w-full h-full pointer-events-none">
            <div id="pet-sprite" className="transition-all duration-1000 ease-in-out z-40 relative animate-bounce">
                <PixelSprite data={SPRITES.chickIdle} scale={5} />
            </div>
        </div>
    </div>
);

export default PlayScene;
