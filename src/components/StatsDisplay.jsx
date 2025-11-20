import React from 'react';
import { X, Coins } from 'lucide-react';
import ProgressBar from './ProgressBar';

/**
 * A modal overlay that displays the pet's current stats and coin count.
 * @param {object} props - The component props.
 * @param {object} props.stats - An object containing the pet's stats (hunger, hygiene, happiness, energy).
 * @param {number} props.coins - The number of coins the player has.
 * @param {function} props.setShowStats - The function to call to close the stats display.
 * @returns {JSX.Element} The rendered stats display.
 */
const StatsDisplay = ({ stats, coins, setShowStats }) => (
    // Full-screen overlay with a semi-transparent background
    <div 
        className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" 
        // Stop propagation to prevent clicks on the overlay from triggering the main screen click handler
        onClick={(e) => e.stopPropagation()}
    >
        {/* Main container for the stats panel */}
        <div className="bg-[#c4d6b0] border-4 border-zinc-800 p-4 rounded shadow-xl w-full max-w-[200px]">
            {/* Header with title and close button */}
            <div className="flex justify-between items-center mb-2 border-b-2 border-zinc-800 pb-1">
                <span className="font-bold text-zinc-900">STATUS</span>
                <button onClick={() => setShowStats(false)}><X size={16}/></button>
            </div>
            
            {/* Renders a progress bar for each stat */}
            <ProgressBar value={stats.hunger} label="HUNGER" color="bg-orange-500" />
            <ProgressBar value={stats.hygiene} label="HYGIENE" color="bg-blue-500" />
            <ProgressBar value={stats.happiness} label="HAPPY" color="bg-pink-500" />
            <ProgressBar value={stats.energy} label="ENERGY" color="bg-yellow-500" />
            
            {/* Displays the player's current coin count */}
            <div className="mt-2 text-xs font-bold text-right text-teal-900 flex items-center justify-end gap-1">
                <Coins size={12}/> ${coins}
            </div>
        </div>
    </div>
);

export default StatsDisplay;
