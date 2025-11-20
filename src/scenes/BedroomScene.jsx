import React from 'react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * The bedroom scene for the pet to sleep.
 * Features a dark, calming background with a bed and a sleeping pet sprite.
 * @returns {JSX.Element} The rendered bedroom scene.
 */
const BedroomScene = () => (
    // Main container for the bedroom scene, with a dark blue background
    <div className="absolute inset-0 bg-indigo-900 flex flex-col">
        {/* Upper part of the room, representing the night sky */}
        <div className="h-2/3 bg-indigo-900 relative">
           {/* Moon-like element */}
           <div className="absolute top-4 right-8 w-16 h-16 bg-indigo-800 rounded-full flex items-center justify-center border-2 border-indigo-950">
                <div className="w-12 h-12 bg-yellow-100 rounded-full opacity-20 animate-pulse"></div>
           </div>
           {/* Small star-like elements */}
           <div className="absolute top-10 left-10 w-1 h-1 bg-white opacity-50"></div>
           <div className="absolute top-20 left-24 w-1 h-1 bg-white opacity-70"></div>
        </div>
        {/* Lower part of the room, representing the floor */}
        <div className="h-1/3 bg-indigo-950"></div>
        
        {/* Pet and bed, positioned in the center */}
        <div className="flex-1 relative flex items-center justify-center z-20 w-full h-full pointer-events-none">
            {/* Sleeping chick sprite */}
            <div id="pet-sprite" className="transition-all duration-1000 ease-in-out z-40 relative" style={{ marginBottom: '25px' }}>
                <PixelSprite data={SPRITES.chickSleep} scale={5} />
            </div>
            {/* Bed sprite */}
            <div className="absolute bottom-2 z-10"><PixelSprite data={SPRITES.bed} scale={7} /></div>
        </div>
    </div>
);

export default BedroomScene;
