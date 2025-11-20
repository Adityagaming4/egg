import React from 'react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * The park scene, where the pet can enjoy nature and boost happiness.
 * Features a green landscape with trees and the pet sprite.
 * @returns {JSX.Element} The rendered park scene.
 */
const ParkScene = () => (
    // Main container for the park scene, with a light green background
    <div className="absolute inset-0 bg-emerald-300 flex flex-col items-center justify-center relative">
        {/* Ground/grass area */}
        <div className="absolute bottom-0 w-full h-10 bg-emerald-600"></div>
        
        {/* Tree sprites */}
        <div className="absolute top-10 left-10"><PixelSprite data={SPRITES.tree} scale={5} /></div>
        <div className="absolute top-12 right-12"><PixelSprite data={SPRITES.tree} scale={4} /></div>
        
        {/* Pet sprite, centered and animated */}
        <div className="flex-1 relative flex items-center justify-center z-20 w-full h-full pointer-events-none">
            <div id="pet-sprite" className="transition-all duration-1000 ease-in-out z-40 relative animate-bounce">
                <PixelSprite data={SPRITES.chickIdle} scale={5} />
            </div>
        </div>
    </div>
);

export default ParkScene;
