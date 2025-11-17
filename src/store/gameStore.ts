import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Define interfaces for the game state
interface EggState {
  hatchingProgress: number; // 0 to 100
  isHatched: boolean;
  hatchStartTime: number; // Timestamp when hatching started
  hatchDuration: number; // Total duration for hatching in milliseconds
}

export type ChickenStage = 'egg' | 'baby' | 'teen' | 'adult';

interface ChickenState {
  stage: ChickenStage;
  hunger: number; // 0 to 100
  cleanliness: number; // 0 to 100
  energy: number; // 0 to 100
  happiness: number; // 0 to 100
  level: number;
  xp: number;
  health: number; // 0 to 100
  lastFed: number; // Timestamp
  lastCleaned: number; // Timestamp
  lastSlept: number; // Timestamp
}

interface InventoryItem {
  id: string;
  name: string;
  type: 'food' | 'soap' | 'accessory' | 'booster';
  quantity: number;
  effect?: any; // Define more specifically later
}

interface GameState {
  lastUpdate: number; // Timestamp of last game state update
  money: number;
  inventory: InventoryItem[];
}

interface GameStore {
  egg: EggState;
  chicken: ChickenState;
  game: GameState;
  
  // Actions for Egg
  initEgg: () => void;
  tapEgg: () => void;
  hatchEgg: () => void;
  updateEggHatching: () => void; // Passive hatching update

  // Actions for Chicken
  feedChicken: (amount: number) => void;
  cleanChicken: (amount: number) => void;
  walkChicken: () => void;
  adventureChicken: () => void;
  sleepChicken: () => void;
  updateChickenStats: () => void; // Passive stat decay/update

  // Actions for Game
  earnMoney: (amount: number) => void;
  spendMoney: (amount: number) => void;
  addItemToInventory: (item: InventoryItem) => void;
  removeItemFromInventory: (itemId: string, quantity: number) => void;
  updateGame: () => void; // General game update loop
}

const HATCH_DURATION_MS = 5 * 60 * 1000; // 5 minutes for hatching

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      egg: {
        hatchingProgress: 0,
        isHatched: false,
        hatchStartTime: Date.now(),
        hatchDuration: HATCH_DURATION_MS,
      },
      chicken: {
        stage: 'egg',
        hunger: 100,
        cleanliness: 100,
        energy: 100,
        happiness: 100,
        level: 0,
        xp: 0,
        health: 100,
        lastFed: Date.now(),
        lastCleaned: Date.now(),
        lastSlept: Date.now(),
      },
      game: {
        lastUpdate: Date.now(),
        money: 0,
        inventory: [],
      },

      initEgg: () => set((state) => ({
        egg: { ...state.egg, hatchingProgress: 0, isHatched: false, hatchStartTime: Date.now(), hatchDuration: HATCH_DURATION_MS },
        chicken: { ...state.chicken, stage: 'egg' }
      })),
      tapEgg: () => set((state) => {
        if (state.egg.isHatched) return {};
        const newProgress = Math.min(state.egg.hatchingProgress + 5, 100); // Each tap adds 5%
        if (newProgress === 100) {
          get().hatchEgg();
          return {};
        }
        return { egg: { ...state.egg, hatchingProgress: newProgress } };
      }),
      hatchEgg: () => set((state) => {
        if (state.egg.isHatched) return {};
        return {
          egg: { ...state.egg, isHatched: true },
          chicken: { ...state.chicken, stage: 'baby', level: 1, xp: 0, hunger: 100, cleanliness: 100, energy: 100, happiness: 100, health: 100 }
        };
      }),
      updateEggHatching: () => set((state) => {
        if (state.egg.isHatched) return {};
        const now = Date.now();
        const timeElapsedSinceStart = now - state.egg.hatchStartTime;
        const passiveProgress = (timeElapsedSinceStart / state.egg.hatchDuration) * 100;
        const newProgress = Math.min(state.egg.hatchingProgress + passiveProgress, 100);

        if (newProgress >= 100) {
          get().hatchEgg();
          return {};
        }
        return { egg: { ...state.egg, hatchingProgress: newProgress } };
      }),

      feedChicken: (amount: number) => set((state) => ({
        chicken: {
          ...state.chicken,
          hunger: Math.min(state.chicken.hunger + amount, 100),
          happiness: Math.min(state.chicken.happiness + amount / 2, 100),
          lastFed: Date.now(),
        }
      })),
      cleanChicken: (amount: number) => set((state) => ({
        chicken: {
          ...state.chicken,
          cleanliness: Math.min(state.chicken.cleanliness + amount, 100),
          happiness: Math.min(state.chicken.happiness + amount / 2, 100),
          lastCleaned: Date.now(),
        }
      })),
      walkChicken: () => set((state) => ({
        chicken: {
          ...state.chicken,
          energy: Math.max(state.chicken.energy - 20, 0),
          xp: state.chicken.xp + 10,
          happiness: Math.min(state.chicken.happiness + 10, 100),
        }
      })),
      adventureChicken: () => set((state) => ({
        chicken: {
          ...state.chicken,
          energy: Math.max(state.chicken.energy - 50, 0),
          xp: state.chicken.xp + 50,
          happiness: Math.min(state.chicken.happiness + 20, 100),
        },
        game: {
          ...state.game,
          money: state.game.money + 10, // Example reward
          inventory: [...state.game.inventory, { id: 'seed', name: 'Seed', type: 'food', quantity: 1 }] // Example item
        }
      })),
      sleepChicken: () => set((state) => ({
        chicken: {
          ...state.chicken,
          energy: 100,
          lastSlept: Date.now(),
        }
      })),
      updateChickenStats: () => set((state) => {
        const now = Date.now();
        const timeElapsed = now - state.game.lastUpdate; // Milliseconds
        const hoursElapsed = timeElapsed / (1000 * 60 * 60); // Convert to hours

        if (hoursElapsed < 0.1) return {}; // Update every 6 minutes (0.1 hours) for testing, adjust later

        let { hunger, cleanliness, energy, happiness, health, xp, level, stage } = state.chicken;

        // Decay stats
        hunger = Math.max(0, hunger - (5 * hoursElapsed));
        cleanliness = Math.max(0, cleanliness - (3 * hoursElapsed));
        energy = Math.max(0, energy - (10 * hoursElapsed));
        happiness = Math.max(0, happiness - (2 * hoursElapsed));

        // Health impact
        if (hunger === 0) health = Math.max(0, health - (10 * hoursElapsed));
        if (cleanliness < 20) health = Math.max(0, health - (5 * hoursElapsed));
        if (energy === 0) health = Math.max(0, health - (5 * hoursElapsed));

        // Level up logic
        const XP_PER_LEVEL = 100; // Example
        while (xp >= XP_PER_LEVEL) {
          xp -= XP_PER_LEVEL;
          level += 1;
          // Evolution logic
          if (level >= 16 && stage !== 'adult') {
            stage = 'adult';
          } else if (level >= 6 && stage !== 'teen') {
            stage = 'teen';
          }
        }

        return {
          chicken: {
            ...state.chicken,
            hunger,
            cleanliness,
            energy,
            happiness,
            health,
            xp,
            level,
            stage,
          },
          game: {
            ...state.game,
            lastUpdate: now,
          }
        };
      }),

      earnMoney: (amount: number) => set((state) => ({
        game: { ...state.game, money: state.game.money + amount }
      })),
      spendMoney: (amount: number) => set((state) => ({
        game: { ...state.game, money: Math.max(0, state.game.money - amount) }
      })),
      addItemToInventory: (item: InventoryItem) => set((state) => {
        const existingItemIndex = state.game.inventory.findIndex(i => i.id === item.id);
        if (existingItemIndex > -1) {
          const newInventory = [...state.game.inventory];
          newInventory[existingItemIndex].quantity += item.quantity;
          return { game: { ...state.game, inventory: newInventory } };
        }
        return { game: { ...state.game, inventory: [...state.game.inventory, item] } };
      }),
      removeItemFromInventory: (itemId: string, quantity: number) => set((state) => {
        const existingItemIndex = state.game.inventory.findIndex(i => i.id === itemId);
        if (existingItemIndex > -1) {
          const newInventory = [...state.game.inventory];
          newInventory[existingItemIndex].quantity -= quantity;
          if (newInventory[existingItemIndex].quantity <= 0) {
            newInventory.splice(existingItemIndex, 1);
          }
          return { game: { ...state.game, inventory: newInventory } };
        }
        return {};
      }),
      updateGame: () => set((state) => {
        get().updateChickenStats(); // Call chicken stat update
        get().updateEggHatching(); // Call egg hatching update
        return { game: { ...state.game, lastUpdate: Date.now() } };
      }),
    }),
    {
      name: 'pixel-pet-storage', // unique name
      storage: createJSONStorage(() => localStorage), // Use localStorage
    }
  )
);
