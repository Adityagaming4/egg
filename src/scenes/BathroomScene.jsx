import React from 'react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * The bathroom scene for washing the pet.
 * Displays a bathtub, shower head, and the pet.
 * Steam/fog animation appears when the pet is washing.
 * @param {object} props - The component props.
 * @param {boolean} props.isWashing - Whether the pet is currently being washed.
 * @returns {JSX.Element} The rendered bathroom scene.
 */
const BathroomScene = ({ isWashing }) => (
    // Main container for the bathroom scene
    <div className="absolute inset-0 bg-blue-200 flex flex-col items-center justify-center relative overflow-hidden">
         {/* Tiled background pattern */}
         <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDIwIDIwIiBmaWxsPSJub25lIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMTkiIGhlaWdodD0iMTkiIGZpbGw9IndoaXRlIiBzdHJva2U9IiM5M2MzZmQiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==')]"></div>
         
         {/* Shower head sprite positioned at the top */}
         <div className="absolute top-4 left-1/2 -translate-x-1/2"><PixelSprite data={SPRITES.showerHead} scale={4} /></div>
         
         {/* Bathtub sprite positioned at the bottom */}
         <div className="absolute bottom-4 z-10"><PixelSprite data={SPRITES.bathtub} scale={7} /></div>
         
         {/* Steam/fog effect when washing */}
         {isWashing && (
            <div className="absolute inset-0 z-50 flex flex-col items-center justify-center animate-steam pointer-events-none">
                <div className="relative mb-8 scale-150">
                     <PixelSprite data={SPRITES.fog} scale={12} className="opacity-90" />
                </div>
            </div>
         )}
        {/* Pet sprite, positioned above the bathtub */}
        <div className="flex-1 relative flex items-center justify-center z-20 w-full h-full pointer-events-none">
            <div id="pet-sprite" className="transition-all duration-1000 ease-in-out z-40 relative" style={{ marginBottom: '25px' }}>
                <PixelSprite data={SPRITES.chickIdle} scale={5} />
            </div>
        </div>
    </div>
);

export default BathroomScene;
