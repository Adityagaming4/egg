import React from 'react';
import { Utensils, Trash2, Zap, Moon, Map, Activity, X, ChevronLeft, ChevronRight, Trophy, Droplets, Briefcase, ShoppingBag, HeartPulse, Gamepad2, Trees, ArrowRight, ArrowLeft, Coins } from 'lucide-react';
import MenuButton from './MenuButton';

/**
 * The main menu overlay for the virtual pet.
 * It's a modal that displays action buttons in a grid.
 * The menu is paginated to show more options.
 * @param {object} props - The component props.
 * @param {function} props.performAction - The function to call when an action is selected.
 * @param {function} props.setMenuOpen - The function to close the menu.
 * @param {number} props.menuPage - The current page of the menu (0 or 1).
 * @returns {JSX.Element} The rendered menu.
 */
const Menu = ({ performAction, setMenuOpen, menuPage }) => (
    // Full-screen overlay to capture clicks outside the menu
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/20" onClick={(e) => e.stopPropagation()}>
        {/* Menu container */}
        <div className="bg-white border-4 border-zinc-800 p-2 rounded-lg shadow-2xl grid grid-cols-3 gap-2 animate-in zoom-in duration-200">
        
        {/* Ternary operator to render the correct page of menu buttons */}
        {menuPage === 0 ? (
            // --- Page 1 ---
            <>
            <MenuButton icon={Utensils} label="FEED" onClick={() => performAction('feed')} />
            <MenuButton icon={Trash2} label="CLEAN" onClick={() => performAction('clean')} />
            <MenuButton icon={Moon} label="SLEEP" onClick={() => performAction('sleep')} />
            <MenuButton icon={Droplets} label="BATH" onClick={() => performAction('bath')} />
            <MenuButton icon={Map} label="GAME" onClick={() => performAction('adventure')} />
            <MenuButton icon={ArrowRight} label="NEXT" onClick={() => performAction('next')} color="bg-gray-100" />
            </>
        ) : (
            // --- Page 2 ---
            <>
            <MenuButton icon={Briefcase} label="WORK" onClick={() => performAction('work')} />
            <MenuButton icon={ShoppingBag} label="SHOP" onClick={() => performAction('shop')} />
            <MenuButton icon={Gamepad2} label="PLAY" onClick={() => performAction('play')} />
            <MenuButton icon={HeartPulse} label="DOCTOR" onClick={() => performAction('doctor')} />
            <MenuButton icon={Trees} label="PARK" onClick={() => performAction('park')} />
            <MenuButton icon={ArrowLeft} label="BACK" onClick={() => performAction('prev')} color="bg-gray-100" />
            </>
        )}

         {/* Buttons that appear on both pages */}
         <div className="col-span-3 flex justify-center mt-1">
            <MenuButton icon={Activity} label="STATS" onClick={() => performAction('stats')} />
            <MenuButton icon={X} label="EXIT" onClick={() => setMenuOpen(false)} color="text-red-600" />
         </div>
        </div>
    </div>
);

export default Menu;
