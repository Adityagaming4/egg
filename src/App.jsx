import React, { useState, useEffect, useRef } from 'react';
import { Activity, ArrowLeft } from 'lucide-react';
import usePersistentState from './hooks/usePersistentState';
import { SPRITES } from './data/sprites';
import PixelSprite from './components/PixelSprite';
import DPad from './components/DPad';
import Menu from './components/Menu';
import StatsDisplay from './components/StatsDisplay';
import EggScene from './scenes/EggScene';
import RoomScene from './scenes/RoomScene';
import KitchenScene from './scenes/KitchenScene';
import BathroomScene from './scenes/BathroomScene';
import BedroomScene from './scenes/BedroomScene';
import WorkScene from './scenes/WorkScene';
import PlayScene from './scenes/PlayScene';
import ParkScene from './scenes/ParkScene';
import GameScene from './scenes/GameScene';

// Main application component for the virtual pet game.
const App = () => {
  // --- STATE MANAGEMENT ---
  // Core game state, persisted to localStorage via a custom hook.
  const [power, setPower] = usePersistentState('power', true); // Is the device on?
  const [stage, setStage] = usePersistentState('stage', 'egg'); // Current lifecycle stage (egg, chick)
  const [age, setAge] = usePersistentState('age', 0); // Pet's age in game ticks
  const [coins, setCoins] = usePersistentState('coins', 1000); // In-game currency
  const [isSick, setIsSick] = usePersistentState('isSick', false); // Is the pet sick?
  const [stats, setStats] = usePersistentState('stats', { hunger: 50, hygiene: 100, happiness: 50, energy: 100 }); // Pet's core stats
  const [poops, setPoops] = usePersistentState('poops', []); // Array of poop objects on screen
  const [lastPoopTime, setLastPoopTime] = usePersistentState('lastPoopTime', Date.now()); // Timestamp of the last poop
  const [isSleeping, setIsSleeping] = usePersistentState('isSleeping', false); // Is the pet sleeping?
  const [viewMode, setViewMode] = usePersistentState('viewMode', 'room'); // Current active scene/view

  // Transient (non-persisted) state for UI and temporary interactions.
  const [hatchProgress, setHatchProgress] = useState(0); // Progress for hatching the egg
  const [menuOpen, setMenuOpen] = useState(false); // Is the main menu open?
  const [menuPage, setMenuPage] = useState(0); // Which page of the menu is visible
  const [showStats, setShowStats] = useState(false); // Is the stats overlay visible?
  const [foodIndex, setFoodIndex] = useState(0); // Selected food item in the kitchen
  const [wiperActive, setWiperActive] = useState(false); // Is the cleaning wiper animation playing?
  const [animation, setAnimation] = useState('idle'); // Current pet animation (e.g., 'eating', 'work')
  const [message, setMessage] = useState(''); // On-screen message text
  const [roomPos, setRoomPos] = useState(0); // Horizontal position of the pet in the room
  const [isWashing, setIsWashing] = useState(false); // Is the washing animation playing in the bathroom?
  const [ballPos, setBallPos] = useState(0); // Position of the ball in the play scene

  // --- SNAKE MINIGAME STATE ---
  const GRID_COLS = 16;
  const GRID_ROWS = 12;
  const [snake, setSnake] = useState([{x: 8, y: 6}]); // Array of snake segments
  const [snakeFood, setSnakeFood] = useState({x: 12, y: 6}); // Position of the snake's food
  const [gameScore, setGameScore] = useState(0); // Player's score in the snake game
  const [isGameOver, setIsGameOver] = useState(false); // Is the snake game over?
  const snakeDirRef = useRef({x: 1, y: 0}); // Current direction of the snake (using ref to avoid re-renders)
  const snakeFoodRef = useRef({x: 12, y: 6}); // Food position ref for access in game loop
  useEffect(() => { snakeFoodRef.current = snakeFood; }, [snakeFood]);

  // --- GAME CONFIGURATION & CONSTANTS ---
  const tickRate = 2000; // Main game loop interval in milliseconds
  const poopInterval = 300000; // Time between poops in milliseconds (5 minutes)

  // Available food items and their properties
  const FOOD_ITEMS = [
    { name: 'MILK', sprite: SPRITES.foodMilk, price: 0, hunger: 10, hygiene: 0, happiness: 5 },
    { name: 'GRAINS', sprite: SPRITES.foodGrains, price: 5, hunger: 20, hygiene: 0, happiness: 0 },
    { name: 'BURGER', sprite: SPRITES.foodBurger, price: 20, hunger: 50, hygiene: -5, happiness: 15 },
    { name: 'POTION', sprite: SPRITES.potion, price: 50, hunger: 0, hygiene: 0, happiness: 0, cure: true },
  ];

  // --- GAME LOGIC HOOKS ---

  // The main game loop, runs every `tickRate`.
  // This handles stat decay, pet movement, random messages, and poop generation.
  useEffect(() => {
    if (!power || stage !== 'chick') return; // Only run if powered on and pet has hatched

    const interval = setInterval(() => {
      if (isSleeping) return; // Pause stat decay while sleeping
      
      // Update pet stats
      setStats(prev => {
        // Chance to get sick if hygiene or hunger is low
        if ((prev.hygiene < 20 || prev.hunger < 10) && !isSick && Math.random() > 0.8) {
           setIsSick(true);
           setMessage("I feel sick...");
        }
        const decay = isSick ? 2 : 1; // Stats decay faster when sick
        return {
          hunger: Math.max(0, prev.hunger - (2 * decay)),
          hygiene: Math.max(0, prev.hygiene - (poops.length * 2) - decay), // Hygiene decreases with poops
          happiness: Math.max(0, prev.happiness - decay),
          energy: Math.max(0, prev.energy - decay),
        };
      });
      setAge(prev => prev + 1); // Increment age
      
      // Randomly move the pet in the room
      if (viewMode === 'room' && !menuOpen && !showStats) {
          const move = Math.random() > 0.5 ? (Math.random() > 0.5 ? 20 : -20) : 0;
          setRoomPos(prev => Math.max(-80, Math.min(80, prev + move)));
      }
      
      // Display random messages based on pet's status
      if (viewMode === 'room' && !message && Math.random() > 0.8) {
          if (isSick) setMessage(["Ouch...", "Doctor?", "Pain :(", "Sick..."][Math.floor(Math.random()*4)]);
          else if (stats.hunger < 30) setMessage(["Hungry!", "Feed me?", "Rumble...", "Food?"][Math.floor(Math.random()*4)]);
          else if (stats.hygiene < 30) setMessage(["Stinky...", "Bath?", "Yuck!", "Itchy"][Math.floor(Math.random()*4)]);
          else if (stats.energy < 30) setMessage(["Tired...", "Nap?", "Zzz?", "Sleepy"][Math.floor(Math.random()*4)]);
          else if (stats.happiness < 30) setMessage(["Bored", "Play?", "Park?", "Lonely"][Math.floor(Math.random()*4)]);
          else if (coins < 20) setMessage(["Need $!", "Work?", "Poor...", "Jobs?"][Math.floor(Math.random()*4)]);
          else setMessage(["Hi!", "La la la", "Happy!", "Hello"][Math.floor(Math.random()*4)]);

          // Message disappears after a short time
          setTimeout(() => setMessage(m => (m && !["Cured!", "Yum!", "Clean!", "Full!"].includes(m)) ? "" : m), 2000);
      }

      // Spawn poop periodically
      if (Date.now() - lastPoopTime > poopInterval) {
        spawnPoop();
        setLastPoopTime(Date.now());
      }
    }, tickRate);

    return () => clearInterval(interval); // Cleanup on component unmount or dependency change
  }, [stage, poops, isSleeping, power, lastPoopTime, viewMode, menuOpen, showStats, isSick, message, coins]);

  // Game loop for the Snake minigame.
  useEffect(() => {
      if (viewMode !== 'game' || isGameOver) return; // Only run during the game

      const gameInterval = setInterval(() => {
          setSnake(prevSnake => {
              const head = prevSnake[0];
              const dir = snakeDirRef.current;
              const newHead = { x: head.x + dir.x, y: head.y + dir.y };

              // Check for collisions (wall or self)
              if (newHead.x < 0 || newHead.x >= GRID_COLS || newHead.y < 0 || newHead.y >= GRID_ROWS || prevSnake.some(s => s.x === newHead.x && s.y === newHead.y)) {
                  setIsGameOver(true);
                  return prevSnake;
              }

              const newSnake = [newHead, ...prevSnake];
              const currentFood = snakeFoodRef.current;

              // Check for food consumption
              if (newHead.x === currentFood.x && newHead.y === currentFood.y) {
                  setGameScore(s => s + 1);
                  setStats(s => ({...s, happiness: Math.min(100, s.happiness + 5)})); // Increase happiness
                  // Generate new food at a random, unoccupied position
                  let newFood;
                  do { newFood = { x: Math.floor(Math.random() * GRID_COLS), y: Math.floor(Math.random() * GRID_ROWS) }; } 
                  while (newSnake.some(s => s.x === newFood.x && s.y === newFood.y));
                  setSnakeFood(newFood);
              } else {
                  newSnake.pop(); // Move the snake by removing the tail
              }
              return newSnake;
          });
      }, 400); // Snake moves faster than the main game tick

      return () => clearInterval(gameInterval);
  }, [viewMode, isGameOver]);

  // Regenerates energy while the pet is sleeping.
  useEffect(() => {
    if (!power || !isSleeping) return;
    const interval = setInterval(() => {
      setStats(prev => ({ ...prev, energy: Math.min(100, prev.energy + 5), hunger: Math.max(0, prev.hunger - 0.5) }));
    }, 1000);
    return () => clearInterval(interval);
  }, [isSleeping, power]);

  // Handles the ball animation in the 'play' scene.
  useEffect(() => {
      if (viewMode === 'play') {
          const ballInt = setInterval(() => {
              setBallPos(prev => prev === 40 ? -40 : 40); // Move ball back and forth
          }, 1000);
          return () => clearInterval(ballInt);
      }
  }, [viewMode]);

  // --- ACTION HANDLERS & HELPER FUNCTIONS ---

  // Creates a new poop object at a random horizontal position.
  const spawnPoop = () => {
    const x = Math.floor(Math.random() * 120) - 60; 
    setPoops(prev => [...prev, { id: Date.now(), x }]);
  };

  // Handles input from the D-Pad, primarily for controlling the snake game.
  const handleDPad = (direction) => {
      if (viewMode === 'game' && !isGameOver) {
          const currentDir = snakeDirRef.current;
          const dirs = { 'UP': {x: 0, y: -1}, 'DOWN': {x: 0, y: 1}, 'LEFT': {x: -1, y: 0}, 'RIGHT': {x: 1, y: 0} };
          const newDir = dirs[direction];
          // Prevent the snake from reversing its direction
          if (currentDir.x + newDir.x === 0 && currentDir.y + newDir.y === 0) return;
          snakeDirRef.current = newDir;
      } else if (viewMode === 'game' && isGameOver) {
          resetGame(); // Pressing D-Pad on game over screen resets the game
      }
  };

  // Handles clicks on the main screen area.
  const handleScreenClick = () => {
    if (!power) return;
    if (stage === 'egg') { 
      handleHatchClick(); 
    } else {
      // Different actions based on the current view
      if (viewMode === 'room' && !showStats && !wiperActive) { setMenuOpen(true); }
      if (viewMode === 'bedroom') { performAction('sleep'); }
      if (viewMode === 'game' && isGameOver) { 
          setCoins(c => c + gameScore); // Collect coins from the game
          setMessage(`+${gameScore} Coins!`);
          setTimeout(() => setMessage(''), 2000);
          setViewMode('room'); 
      }
      if (viewMode === 'bathroom' && !isWashing) { startWash(); }
      if (viewMode === 'work') { doWork(); }
      if (viewMode === 'play') { doPlay(); }
    }
  };

  // Logic for hatching the egg.
  const handleHatchClick = () => {
    if (stage !== 'egg') return;
    setHatchProgress(p => p + 10);
    // Visual feedback for the click
    const eggEl = document.getElementById('pet-sprite');
    if(eggEl) {
      eggEl.style.transform = 'translateY(-10px) scale(1.1)';
      setTimeout(() => eggEl.style.transform = 'translateY(0) scale(1)', 150);
    }
    // When progress is full, the pet hatches
    if (hatchProgress + 10 >= 100) {
      setStage('chick');
      setLastPoopTime(Date.now());
      setMessage("Hello!");
      setTimeout(() => setMessage(''), 2000);
    }
  };

  // Resets the snake minigame to its initial state.
  const resetGame = () => {
      setSnake([{x: 8, y: 6}]);
      snakeDirRef.current = {x: 1, y: 0};
      setGameScore(0);
      setIsGameOver(false);
      setSnakeFood({x: Math.floor(Math.random() * GRID_COLS), y: Math.floor(Math.random() * GRID_ROWS)});
  };

  // Starts the washing sequence in the bathroom.
  const startWash = () => {
     setIsWashing(true);
     setMessage("Scrub scrub!");
     setTimeout(() => {
        setStats(p => ({ ...p, hygiene: 100, happiness: Math.min(100, p.happiness + 10) }));
        setMessage("Sparkling!");
        setIsWashing(false);
        setTimeout(() => { setViewMode('room'); setMessage(''); }, 1500);
     }, 2500);
  };

  // Logic for the 'work' action.
  const doWork = () => {
      if (stats.energy < 10) { setMessage("Too tired..."); return; }
      setStats(p => ({ ...p, energy: p.energy - 10, happiness: Math.max(0, p.happiness - 5) }));
      setCoins(c => c + 10);
      setMessage("+$10");
      setAnimation('work');
      setTimeout(() => { setMessage(''); setAnimation('idle'); }, 500);
  };

  // Logic for the 'play' action.
  const doPlay = () => {
      if (isSick) { setMessage("I'm sick..."); return; }
      if (stats.energy < 5) { setMessage("Tired..."); return; }
      setStats(p => ({ ...p, energy: p.energy - 5, happiness: Math.min(100, p.happiness + 10) }));
      setMessage("Wheee!");
      setTimeout(() => setMessage(''), 500);
  };

  // Logic for visiting the doctor to cure sickness.
  const visitDoctor = () => {
      if (coins < 50) { setMessage("Need $50"); return; }
      if (!isSick) { setMessage("I'm healthy!"); return; }
      setCoins(c => c - 50);
      setIsSick(false);
      // Restore some stats after being cured
      setStats(p => ({ 
          ...p, 
          happiness: Math.min(100, p.happiness + 20),
          hunger: Math.max(50, p.hunger), 
          hygiene: Math.max(50, p.hygiene) 
      }));
      setMessage("Cured!");
      setMenuOpen(false);
      setTimeout(() => setMessage(''), 1500);
  };

  // Navigates back to the main room from other scenes.
  const goBack = (e) => {
    if(e) e.stopPropagation(); // Prevent click from bubbling up to the screen handler
    setViewMode('room');
    setMenuOpen(false);
    setMessage('');
  };

  // Central handler for all actions triggered from the menu.
  const performAction = (action) => {
    if (action !== 'next' && action !== 'prev') setMenuOpen(false);

    // Handle waking up
    if (action === 'sleep' && isSleeping) {
         setIsSleeping(false);
         setViewMode('room');
         setMessage("Morning!");
         setTimeout(() => setMessage(''), 1500);
         return;
    }
    // Prevent actions while sleeping or sick
    if (isSleeping && action !== 'sleep') { setMessage("Zzz..."); setTimeout(() => setMessage(''), 1000); return; }
    if (isSick && ['play', 'work', 'adventure'].includes(action)) { setMessage("Too sick..."); setTimeout(() => setMessage(''), 1500); return; }

    // Switch statement to handle each specific action
    switch(action) {
      case 'feed': setViewMode('kitchen'); setFoodIndex(0); break;
      case 'clean':
        setWiperActive(true);
        setMessage("Cleaning...");
        setTimeout(() => {
            if (poops.length > 0) { 
                setPoops([]); 
                setStats(p => ({ ...p, hygiene: Math.min(100, p.hygiene + 30) })); 
                setMessage("Clean!"); 
            } else { 
                setMessage("No Mess!"); 
            }
            setWiperActive(false);
            setTimeout(() => setMessage(''), 1000);
        }, 1500);
        break;
      case 'bath': setViewMode('bathroom'); setMessage("Tap to wash"); break;
      case 'sleep': setIsSleeping(true); setViewMode('bedroom'); setMessage("Goodnight"); break;
      case 'adventure': resetGame(); setViewMode('game'); break;
      case 'stats': setShowStats(true); break;
      case 'work': setViewMode('work'); setMessage("Tap to work"); break;
      case 'play': setViewMode('play'); setMessage("Tap to play"); break;
      case 'park': setViewMode('park'); setStats(p => ({...p, happiness: 100})); setMessage("Nature!"); setTimeout(() => { setViewMode('room'); setMessage(''); }, 3000); break;
      case 'doctor': visitDoctor(); break;
      case 'shop': setViewMode('kitchen'); setFoodIndex(2); setMessage("Shop Open"); break;
      case 'next': setMenuPage(1); break; // Go to next menu page
      case 'prev': setMenuPage(0); break; // Go to previous menu page
    }
  };

  // Handles the logic for consuming a food item.
  const consumeItem = () => {
    const item = FOOD_ITEMS[foodIndex];
    if (item.price > 0 && coins < item.price) { setMessage("No Funds"); return; }
    if (stats.hunger >= 100 && !item.cure) { setMessage("Full!"); return; }
    
    if (item.price > 0) setCoins(c => c - item.price);
    
    if (item.cure) { // Special logic for cure potions
        setIsSick(false); 
        setStats(p => ({ ...p, hunger: Math.max(50, p.hunger), hygiene: Math.max(50, p.hygiene) }));
        setMessage("Cured!"); 
    }
    else { // Logic for regular food
        setStats(p => ({
        ...p, hunger: Math.min(100, p.hunger + item.hunger),
        hygiene: Math.max(0, Math.min(100, p.hygiene + item.hygiene)),
        happiness: Math.min(100, p.happiness + item.happiness),
        energy: item.energy ? Math.min(100, p.energy + item.energy) : p.energy
        }));
        setMessage("Yum!");
    }
    setAnimation('eating'); 
    setTimeout(() => { setAnimation('idle'); setMessage(''); setViewMode('room'); }, 2000);
  };

  // --- RENDERING LOGIC ---

  // Determines which sprite to display based on the pet's current state.
  const getSprite = () => {
    if (stage === 'egg') return SPRITES.egg;
    if (isSleeping) return SPRITES.chickSleep;
    if (isSick) return SPRITES.chickSick;
    if (animation === 'eating') return SPRITES.chickEat;
    if (viewMode === 'work') return SPRITES.chickWork;
    return SPRITES.chickIdle; // Default sprite
  };

  // Renders the appropriate scene component based on the current `viewMode`.
  const renderScene = () => {
    if (stage === 'egg') {
        return <EggScene handleHatchClick={handleHatchClick} />;
    }
    switch (viewMode) {
        case 'room':
            return <RoomScene poops={poops} wiperActive={wiperActive} animation={animation} isSleeping={isSleeping} roomPos={roomPos} getSprite={getSprite} age={age} />;
        case 'kitchen':
            return <KitchenScene FOOD_ITEMS={FOOD_ITEMS} foodIndex={foodIndex} setFoodIndex={setFoodIndex} consumeItem={consumeItem} />;
        case 'bathroom':
            return <BathroomScene isWashing={isWashing} />;
        case 'bedroom':
            return <BedroomScene />;
        case 'work':
            return <WorkScene />;
        case 'play':
            return <PlayScene ballPos={ballPos} />;
        case 'park':
            return <ParkScene />;
        case 'game':
            return <GameScene gameScore={gameScore} snake={snake} snakeFood={snakeFood} isGameOver={isGameOver} GRID_COLS={GRID_COLS} GRID_ROWS={GRID_ROWS} />;
        default:
            return <RoomScene poops={poops} wiperActive={wiperActive} animation={animation} isSleeping={isSleeping} roomPos={roomPos} getSprite={getSprite} age={age} />;
    }
  }

  // --- JSX ---
  return (
    // Main container for the entire application
    <div className="min-h-screen bg-zinc-800 flex items-center justify-center p-4 font-mono select-none">
      {/* The outer shell of the virtual pet device */}
      <div className="bg-teal-500 p-6 sm:p-8 rounded-[3rem] shadow-2xl max-w-md w-full border-b-8 border-r-8 border-teal-700 relative">
        
       {/* Power button */}
<div 
  className="absolute right-8 top-8 flex flex-col items-center gap-1 cursor-pointer group"
  onClick={() => setPower(!power)}
>
    <div className="text-[10px] font-bold text-teal-900 opacity-70">POWER</div>
    <div className="w-8 h-4 bg-teal-800 rounded-full relative shadow-inner">
        <div
          className={`absolute top-0.5 bottom-0.5 w-3 rounded-full shadow-md transition-all duration-200 
              ${power ? 'right-0.5 bg-green-400' : 'left-0.5 bg-red-500'}`}
        ></div>
    </div>
</div>


        {/* Device branding */}
        <div className="text-center mb-6 mt-2 opacity-80 text-teal-900 font-bold text-xl tracking-widest flex items-center justify-center gap-2">
           <Activity size={20} /> POCKET PET DX
        </div>

        {/* Screen container */}
        <div className="bg-zinc-700 p-3 sm:p-4 rounded-xl border-4 border-zinc-600 shadow-[0_5px_0_rgba(0,0,0,0.2)]">
          <div className={`relative h-64 w-full rounded border-4 border-zinc-800 overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] flex flex-col cursor-pointer transition-all duration-500 ${!power ? 'bg-black brightness-50' : ''}`} onClick={handleScreenClick}>
            {/* Overlay when device is powered off */}
            {!power && (<div className="absolute inset-0 bg-black z-50 flex items-center justify-center"><div className="w-1 h-1 bg-white rounded-full animate-ping opacity-20"></div></div>)}

            {/* Main content area, visible only when powered on */}
            <div className={`absolute inset-0 transition-opacity duration-500 ${!power ? 'opacity-0' : 'opacity-100'}`}>
                
                {/* Back button, shown in sub-scenes */}
                {viewMode !== 'room' && stage !== 'egg' && (
                    <button 
                        onClick={goBack}
                        className="absolute top-2 left-2 z-50 bg-white/90 p-1.5 rounded-full border-2 border-zinc-800 hover:bg-white hover:scale-110 transition-transform shadow-md"
                    >
                        <ArrowLeft size={14} className="text-zinc-800" strokeWidth={3} />
                    </button>
                )}

                {/* Renders the currently active scene */}
                {renderScene()}

                {/* Scanlines overlay for retro effect */}
                <div className="absolute inset-0 pointer-events-none opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwMDAiLz4KPC9zdmc+')] z-10"></div>

                {/* --- UI OVERLAYS --- */}
                {/* Stats display */}
                {showStats && (
                    <StatsDisplay stats={stats} coins={coins} setShowStats={setShowStats} />
                )}

                {/* Main menu */}
                {menuOpen && viewMode === 'room' && (
                    <Menu performAction={performAction} setMenuOpen={setMenuOpen} menuPage={menuPage} />
                )}

                {/* On-screen message bubble */}
                {message && (<div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-40 w-full text-center"><span className="bg-white border-2 border-black px-3 py-1 rounded-lg text-xs font-bold shadow-md inline-block animate-bounce">{message}</span></div>)}
                
                {/* Top status bar */}
                {viewMode !== 'game' && (
                <div className="absolute top-0 left-0 right-0 flex justify-between p-2 text-[10px] font-bold text-teal-900 z-30">
                    {viewMode === 'room' ? <span>DAY {age}</span> : <span></span>}
                    {isSleeping ? <span className="animate-pulse text-indigo-200">ZZZ...</span> : <span>${coins}</span>}
                    {!isSleeping && !menuOpen && viewMode === 'room' && <span className="animate-pulse">MENU</span>}
                </div>
                )}
            </div>
          </div>
        </div>

        {/* Bottom section with D-Pad and decorative elements */}
        <div className="mt-8 flex justify-between items-center px-4 pb-2">
            <DPad onPress={handleDPad} />
            <div className="flex gap-1 self-end mb-4 opacity-50"><div className="w-1 h-8 bg-teal-900 rounded-full"></div><div className="w-1 h-8 bg-teal-900 rounded-full"></div><div className="w-1 h-8 bg-teal-900 rounded-full"></div></div>
            {/* This is a decorative element, not a functional button */}
            <div className="w-24 h-24 flex items-center justify-center"><div className="w-20 h-20 bg-zinc-800 rounded-full relative shadow-[inset_0_4px_8px_rgba(0,0,0,0.5)] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"><div className="absolute w-12 h-12 bg-black rounded-full opacity-50 translate-y-1"></div><div className="w-14 h-14 bg-zinc-700 rounded-full border-b-4 border-zinc-900 shadow-xl relative z-10 flex items-center justify-center"><div className="w-10 h-10 rounded-full border-2 border-zinc-600 opacity-30 bg-[radial-gradient(circle,_transparent_50%,_rgba(0,0,0,0.2)_100%)]"></div></div></div></div>
        </div>
        {/* Embedded CSS for custom animations */}
        <style>{`
            @keyframes wiper-move { 0% { transform: translateX(-120%); } 50% { transform: translateX(0%); } 100% { transform: translateX(120%); } } 
            .animate-wiper { animation: wiper-move 1.5s ease-in-out forwards; }
            @keyframes steam-rise { 0% { transform: translateY(10px) scale(0.8); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateY(-20px) scale(1.2); opacity: 0; } }
            .animate-steam { animation: steam-rise 2s infinite; }
        `}</style>
      </div>
    </div>
  );
}

export default App;
