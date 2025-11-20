import React from 'react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * The scene displayed when the pet is in its egg stage.
 * The egg can be clicked to progress its hatching.
 * @param {object} props - The component props.
 * @param {function} props.handleHatchClick - The function to call when the egg is clicked to advance hatching progress.
 * @returns {JSX.Element} The rendered egg scene.
 */
const EggScene = ({ handleHatchClick }) => (
    // Main container for the egg scene, with a light green background
    <div className="absolute inset-0 bg-[#c4d6b0]" onClick={handleHatchClick}>
        {/* Centering container for the egg sprite */}
        <div className="flex-1 relative flex items-center justify-center z-20 w-full h-full pointer-events-none">
            {/* The egg sprite, with an ID for potential DOM manipulation (e.g., animation) */}
            <div id="pet-sprite" className="transition-all duration-1000 ease-in-out z-40 relative">
                <PixelSprite data={SPRITES.egg} scale={6} />
            </div>
        </div>
    </div>
);

export default EggScene;
