import React from 'react';

/**
 * A reusable component to display a labeled progress bar.
 * @param {object} props - The component props.
 * @param {number} props.value - The current value of the progress bar.
 * @param {number} [props.max=100] - The maximum value of the progress bar.
 * @param {string} [props.color="bg-green-500"] - The Tailwind CSS background color class for the progress bar fill.
 * @param {string} props.label - The label displayed above the progress bar.
 * @returns {JSX.Element} The rendered progress bar.
 */
const ProgressBar = ({ value, max = 100, color = "bg-green-500", label }) => (
  <div className="mb-1 w-full">
    {/* Header section with label and percentage value */}
    <div className="flex justify-between text-[8px] font-bold text-teal-900 mb-0.5">
      <span>{label}</span>
      <span>{Math.round(value)}%</span>
    </div>
    {/* The track of the progress bar */}
    <div className="h-2 flex-1 bg-gray-300 border border-gray-600 rounded-sm relative overflow-hidden">
      {/* The filled portion of the progress bar */}
      <div 
        className={`h-full ${color} transition-all duration-500`} 
        // Width is calculated as a percentage of the value over max
        style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` }} 
      />
    </div>
  </div>
);

export default ProgressBar;
