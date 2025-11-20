import React from 'react';

/**
 * A D-Pad component for navigation, styled to look like a physical controller.
 * It's built using divs and Tailwind CSS, with click handlers for each direction.
 * @param {object} props - The component props.
 * @param {function} props.onPress - The function to call with the direction ('UP', 'DOWN', 'LEFT', 'RIGHT') when a button is pressed.
 * @returns {JSX.Element} The rendered D-Pad.
 */
const DPad = ({ onPress }) => (
    // Outer container for the D-Pad
    <div className="w-24 h-24 relative bg-zinc-600/20 rounded-full p-1">
      <div className="w-full h-full relative">
        {/* Horizontal (Left/Right) buttons container */}
        <div className="absolute top-[34%] left-0 w-full h-[32%] flex justify-between z-10 pointer-events-none">
            {/* Left Button */}
            <div onClick={() => onPress('LEFT')} className="w-[32%] h-full bg-zinc-800 rounded-l-sm shadow-[0_4px_0_#27272a] active:translate-y-[2px] active:shadow-[0_2px_0_#27272a] cursor-pointer pointer-events-auto flex items-center justify-center hover:bg-zinc-700">
                {/* Triangle indicator */}
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-r-[8px] border-r-zinc-500 border-b-[6px] border-b-transparent"></div>
            </div>
            {/* Right Button */}
            <div onClick={() => onPress('RIGHT')} className="w-[32%] h-full bg-zinc-800 rounded-r-sm shadow-[0_4px_0_#27272a] active:translate-y-[2px] active:shadow-[0_2px_0_#27272a] cursor-pointer pointer-events-auto flex items-center justify-center hover:bg-zinc-700">
                {/* Triangle indicator */}
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[8px] border-l-zinc-500 border-b-[6px] border-b-transparent"></div>
            </div>
        </div>
        {/* Vertical (Up/Down) buttons container */}
        <div className="absolute left-[34%] top-0 w-[32%] h-full flex flex-col justify-between pointer-events-none">
             {/* Up Button */}
             <div onClick={() => onPress('UP')} className="w-full h-[32%] bg-zinc-800 rounded-t-sm shadow-[0_4px_0_#27272a] active:translate-y-[2px] active:shadow-[0_2px_0_#27272a] cursor-pointer pointer-events-auto flex items-center justify-center hover:bg-zinc-700 z-20">
                {/* Triangle indicator */}
                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-b-[8px] border-b-zinc-500 border-r-[6px] border-r-transparent"></div>
             </div>
             {/* Down Button */}
             <div onClick={() => onPress('DOWN')} className="w-full h-[32%] bg-zinc-800 rounded-b-sm shadow-[0_4px_0_#27272a] active:translate-y-[2px] active:shadow-[0_2px_0_#27272a] cursor-pointer pointer-events-auto flex items-center justify-center hover:bg-zinc-700 z-20">
                {/* Triangle indicator */}
                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-t-[8px] border-t-zinc-500 border-r-[6px] border-r-transparent"></div>
             </div>
        </div>
        {/* Center piece of the D-Pad */}
        <div className="absolute left-[34%] top-[34%] w-[32%] h-[32%] bg-zinc-800 rounded-sm z-0">
            <div className="w-full h-full rounded-full bg-zinc-700/50 scale-75"></div>
        </div>
      </div>
    </div>
  );

  export default DPad;
