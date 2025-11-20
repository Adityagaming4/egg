import React from 'react';

/**
 * A reusable button component for the main menu.
 * Displays an icon and a label.
 * @param {object} props - The component props.
 * @param {React.ElementType} props.icon - The icon component to display (from lucide-react).
 * @param {string} props.label - The text label for the button.
 * @param {function} props.onClick - The function to call when the button is clicked.
 * @param {string} [props.color="text-zinc-800"] - Optional Tailwind CSS color class for the button text.
 * @returns {JSX.Element} The rendered menu button.
 */
const MenuButton = ({ icon: Icon, label, onClick, color = "text-zinc-800" }) => (
    <button 
        onClick={onClick} 
        className={`flex flex-col items-center justify-center p-1.5 hover:bg-gray-100 active:bg-gray-200 rounded transition-colors ${color}`}
    >
        {/* Icon from lucide-react */}
        <Icon size={16} className="mb-0.5" strokeWidth={2.5} />
        {/* Text Label */}
        <span className="text-[7px] font-bold uppercase tracking-tight">{label}</span>
    </button>
);

export default MenuButton;
