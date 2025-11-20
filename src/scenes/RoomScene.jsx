import React from 'react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * The main room scene.
 * @param {object} props - The component props.
 * @param {Array} props.poops - The array of poop objects.
 * @param {boolean} props.wiperActive - Whether the wiper animation is active.
 * @param {string} props.animation - The current animation for the pet.
 * @param {boolean} props.isSleeping - Whether the pet is sleeping.
 * @param {number} props.roomPos - The pet's position in the room.
 * @param {function} props.getSprite - The function to get the current sprite for the pet.
 * @param {number} props.age - The age of the pet.
 * @returns {JSX.Element} The rendered room scene.
 */
const RoomScene = ({ poops, wiperActive, animation, isSleeping, roomPos, getSprite, age }) => (
    <div className="absolute inset-0 flex flex-col">
        <div className="h-[65%] bg-amber-100 relative border-b-4 border-amber-900">
            <PixelSprite data={SPRITES.window} scale={3} className="absolute top-4 left-4 opacity-90" />
            <div className="absolute top-6 left-6 w-8 h-8 bg-sky-300 -z-10 rounded-sm overflow-hidden">
                {age % 2 === 0 ? <div className="w-2 h-2 bg-yellow-400 rounded-full m-1"></div> : <div className="w-2 h-2 bg-white rounded-full m-1"></div>}
            </div>
        </div>
        <div className="h-[35%] bg-amber-700 relative flex items-end justify-between px-4 pb-2"><div className="absolute bottom-8 right-4 flex flex-col items-center"><PixelSprite data={SPRITES.tv} scale={3} /><PixelSprite data={SPRITES.table} scale={3} className="-mt-1" /></div></div>
        <div className="flex-1 relative flex items-center justify-center z-20 w-full h-full pointer-events-none">
            {poops.map((poop) => (<div key={poop.id} className="absolute bottom-6 transition-all duration-300 z-30" style={{ left: `calc(50% + ${poop.x}px)` }}><PixelSprite data={SPRITES.poop} scale={3} /></div>))}
            {wiperActive && (<div className="absolute inset-0 z-50 flex items-center animate-wiper"><PixelSprite data={SPRITES.wiper} scale={12} className="opacity-90" /></div>)}
            <div id="pet-sprite" className={`transition-all duration-1000 ease-in-out z-40 relative 
                ${animation === 'happy' ? 'animate-bounce' : ''} 
                ${!isSleeping && animation === 'idle' ? 'animate-pulse' : ''}
            `} 
            style={{ 
                transform: `translateX(${roomPos}px)` 
            }}>
                <PixelSprite data={getSprite()} scale={5} />
            </div>
        </div>
    </div>
);

export default RoomScene;
