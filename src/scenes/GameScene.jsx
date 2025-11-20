import React from 'react';
import { Trophy } from 'lucide-react';
import PixelSprite from '../components/PixelSprite';
import { SPRITES } from '../data/sprites';

/**
 * The game scene for the classic Snake minigame.
 * Displays the snake, food, score, and a game over screen.
 * @param {object} props - The component props.
 * @param {number} props.gameScore - The player's current score in the game.
 * @param {Array} props.snake - An array of objects representing the snake's segments (x, y coordinates).
 * @param {object} props.snakeFood - An object representing the food's position (x, y coordinates).
 * @param {boolean} props.isGameOver - A boolean indicating if the game has ended.
 * @param {number} props.GRID_COLS - The number of columns in the game grid.
 * @param {number} props.GRID_ROWS - The number of rows in the game grid.
 * @returns {JSX.Element} The rendered game scene.
 */
const GameScene = ({ gameScore, snake, snakeFood, isGameOver, GRID_COLS, GRID_ROWS }) => (
    // Main container for the game scene, with a retro green background
    <div className="absolute inset-0 bg-[#9bbc0f] flex flex-col items-center justify-center relative font-mono text-[#0f380f]">
        {/* Score display at the top */}
        <div className="absolute top-0 w-full flex justify-center px-2 py-1 border-b-2 border-[#0f380f] bg-[#8bac0f] z-20">
           <span className="text-xs font-bold">SNAKE | SCORE: {gameScore}</span>
        </div>
        
        {/* Game grid container */}
        <div className="relative w-full h-full" style={{ display: 'grid', gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`, gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)` }}>
             {/* Render each segment of the snake */}
             {snake.map((segment, i) => (
                <div 
                    key={i} 
                    style={{ gridColumn: segment.x + 1, gridRow: segment.y + 1 }} 
                    className={`${i===0 ? 'z-10' : ''} flex items-center justify-center`}
                >
                    {/* Head of the snake is the chick sprite, body segments are simple squares */}
                    {i===0 ? <PixelSprite data={SPRITES.chickIdle} scale={1.5} /> : <div className="w-3 h-3 bg-[#0f380f] rounded-sm"></div>}
                </div>
             ))}
             {/* Render the snake food */}
             <div 
                style={{ gridColumn: snakeFood.x + 1, gridRow: snakeFood.y + 1 }} 
                className="flex items-center justify-center animate-bounce"
             >
                <PixelSprite data={SPRITES.foodSnake} scale={2} />
            </div>
        </div>
        
        {/* Game Over overlay */}
        {isGameOver && (
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-30 animate-in fade-in zoom-in">
                <div className="bg-white border-4 border-black p-4 text-center shadow-[4px_4px_0_black]">
                    <Trophy size={32} className="mx-auto mb-2 text-yellow-500" />
                    <div className="font-bold text-lg">GAME OVER</div>
                    <div className="text-sm">SCORE: {gameScore}</div>
                    <div className="text-[10px] mt-2 animate-pulse">TAP D-PAD TO RETRY</div>
                </div>
            </div>
        )}
    </div>
);

export default GameScene;
