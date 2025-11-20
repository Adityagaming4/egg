import React from 'react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * Renders falling water drops using CSS shapes.
 * Only visible when washing.
 */
const WaterDrops = () => (
  <div className="absolute top-16 left-1/2 -translate-x-1/2 flex flex-col gap-4 z-30 pointer-events-none">
    {/* Three distinct drops falling with different delays/opacities */}
    <div className="w-1 h-4 bg-blue-400 opacity-60 animate-bounce" style={{ animationDuration: '0.6s' }}></div>
    <div className="w-1 h-3 bg-blue-300 opacity-80 animate-bounce" style={{ animationDuration: '0.8s', animationDelay: '0.1s' }}></div>
    <div className="w-1 h-4 bg-blue-500 opacity-50 animate-bounce" style={{ animationDuration: '0.7s', animationDelay: '0.2s' }}></div>
  </div>
);

/**
 * The bathroom scene for washing the pet.
 * Displays a bathtub, shower head, and the pet.
 * Steam/fog animation and water drops appear when the pet is washing.
 * * @param {object} props - The component props.
 * @param {boolean} props.isWashing - Whether the pet is currently being washed.
 * @returns {JSX.Element} The rendered bathroom scene.
 */
const BathroomScene = ({ isWashing }) => {
  return (
    <div className="absolute inset-0 bg-blue-200 flex flex-col items-center justify-between relative overflow-hidden">
      
      {/* --- Background Pattern --- */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDIwIDIwIiBmaWxsPSJub25lIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMTkiIGhlaWdodD0iMTkiIGZpbGw9IndoaXRlIiBzdHJva2U9IiM5M2MzZmQiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==')]"></div>

      {/* --- Shower Head & Water --- */}
      <div className="relative z-30 mt-4">
        <PixelSprite data={SPRITES.showerHead} scale={4} />
        {/* Water drops appear directly below the shower head */}
        {isWashing && <WaterDrops />}
      </div>

      {/* --- Main Interaction Area (Pet & Tub) --- */}
      <div className="relative w-full flex-1 flex flex-col items-center justify-end pb-8">
        
        {/* Steam/Fog Effect (Layered on top) */}
        {isWashing && (
          <div className="absolute bottom-20 z-40 animate-pulse opacity-90 pointer-events-none">
            <PixelSprite data={SPRITES.fog} scale={10} />
          </div>
        )}

        {/* Pet Sprite */}
        {/* z-10 puts the pet BEHIND the bathtub front (z-20), making it look "inside" the tub */}
        <div 
          className={`relative z-10 transition-all duration-500 ${isWashing ? 'animate-bounce' : ''}`} 
          style={{ marginBottom: '15px' }} // Fine-tune to align feet inside tub
        >
          {/* You can swap this with SPRITES.chickSick if needed based on state */}
          <PixelSprite data={SPRITES.chickIdle} scale={5} />
        </div>

        {/* Bathtub Sprite */}
        <div className="relative z-20">
          <PixelSprite data={SPRITES.bathtub} scale={7} />
        </div>

      </div>
    </div>
  );
};

export default BathroomScene;