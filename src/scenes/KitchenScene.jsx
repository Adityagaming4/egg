import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * The kitchen scene, allowing the user to feed their pet.
 * Features a food selection interface and displays the pet and a table.
 * @param {object} props - The component props.
 * @param {Array} props.FOOD_ITEMS - The array of available food items, each with sprite, name, and price.
 * @param {number} props.foodIndex - The index of the currently selected food item in the `FOOD_ITEMS` array.
 * @param {function} props.setFoodIndex - Function to update the `foodIndex` state.
 * @param {function} props.consumeItem - Function to handle the action of consuming the selected food item.
 * @returns {JSX.Element} The rendered kitchen scene.
 */
const KitchenScene = ({ FOOD_ITEMS, foodIndex, setFoodIndex, consumeItem }) => (
    // Main container for the kitchen scene
    <div className="absolute inset-0 bg-sky-100 flex flex-col">
        {/* Upper background (wall) with a tiled pattern */}
        <div className="h-2/3 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDIwIDIwIiBmaWxsPSJub25lIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMTkiIGhlaWdodD0iMTkiIGZpbGw9IndoaXRlIiBzdHJva2U9IiNkMWQ1ZGIiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==')] opacity-50"></div>
        {/* Lower background (floor) with a wooden counter */}
        <div className="h-1/3 bg-slate-300 flex items-end justify-center pb-4">
            <div className="w-32 h-full bg-amber-800 translate-y-4"></div>
        </div>
        
        {/* Food selection and interaction overlay */}
        <div className="absolute inset-0 bg-black/10 flex flex-col items-center justify-end pb-4 z-50">
           <div className="bg-white border-4 border-zinc-800 p-2 rounded-xl shadow-xl flex items-center gap-4 animate-slide-up">
              {/* Previous food item button */}
              <button 
                onClick={(e) => { e.stopPropagation(); setFoodIndex(i => i===0 ? FOOD_ITEMS.length-1 : i-1); }} 
                className="p-1 hover:bg-gray-200 rounded"
              >
                <ChevronLeft />
              </button>
              {/* Currently selected food item display */}
              <div 
                className="flex flex-col items-center w-20 cursor-pointer hover:scale-105 transition-transform" 
                onClick={(e) => {e.stopPropagation(); consumeItem(); }}
              >
                 <PixelSprite data={FOOD_ITEMS[foodIndex].sprite} scale={3} />
                 <span className="text-[10px] font-bold mt-1">{FOOD_ITEMS[foodIndex].name}</span>
                 {FOOD_ITEMS[foodIndex].price > 0 && <span className="text-[8px] text-orange-600 font-bold">${FOOD_ITEMS[foodIndex].price}</span>}
              </div>
              {/* Next food item button */}
              <button 
                onClick={(e) => { e.stopPropagation(); setFoodIndex(i => i===FOOD_ITEMS.length-1 ? 0 : i+1); }} 
                className="p-1 hover:bg-gray-200 rounded"
              >
                <ChevronRight />
              </button>
           </div>
           {/* Instruction text */}
           <div className="text-[8px] font-bold mt-2 bg-white/80 px-2 rounded">TAP ITEM TO USE</div>
        </div>
        
        {/* Pet and table sprites */}
        <div className="flex-1 relative flex items-center justify-center z-20 w-full h-full pointer-events-none">
            {/* Pet sprite, slightly scaled and positioned */}
            <div id="pet-sprite" className="transition-all duration-1000 ease-in-out z-40 relative" style={{ marginBottom: '100px', transform: 'scale(1.2)' }}>
                <PixelSprite data={SPRITES.chickIdle} scale={3} />
            </div>
            {/* Table sprite */}
            <div className="absolute bottom-0 z-10"><PixelSprite data={SPRITES.table} scale={6} /></div>
        </div>
    </div>
);

export default KitchenScene;
