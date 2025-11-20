import React from 'react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * The work scene for the pet to earn coins.
 * @returns {JSX.Element} The rendered work scene.
 */
const WorkScene = () => (
    <div className="absolute inset-0 bg-gray-300 flex flex-col items-center justify-end pb-4">
        <div className="absolute top-0 w-full h-2/3 bg-gray-200 border-b-4 border-gray-400"></div>
        <div className="z-10"><PixelSprite data={SPRITES.computer} scale={8} /></div>
        <div className="absolute top-4 text-xs font-bold text-gray-600">OFFICE</div>
        <div className="flex-1 relative flex items-center justify-center z-20 w-full h-full pointer-events-none">
            <div id="pet-sprite" className="transition-all duration-1000 ease-in-out z-40 relative" style={{ marginBottom: '30px', transform: 'scale(1.2)' }}>
                <PixelSprite data={SPRITES.chickWork} scale={5} />
            </div>
        </div>
    </div>
);

export default WorkScene;
