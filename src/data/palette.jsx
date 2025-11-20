/**
 * @file Defines the color palette for the pixel art sprites.
 * This is a simple object that maps a numeric ID to a CSS color string.
 * The `PixelSprite` component uses these IDs from the sprite data arrays
 * to look up the correct color for each pixel.
 * 
 * A value of 0 is conventionally used for 'transparent'.
 */
export const PALETTE = {
  0: 'transparent', // Transparent
  1: '#1a1a1a',     // Black / Outline
  2: '#ffffff',     // White
  3: '#ffd93f',     // Yellow (Chick body)
  4: '#ff9900',     // Orange (Beak/Feet)
  5: '#ffb7b2',     // Pink (Blush)
  6: '#8b4513',     // Brown (Poop)
  7: '#4DA6FF',     // Light Blue (Water)
  8: '#718096',     // Gray (Shadow)
  9: '#5D4037',     // Dark Brown (Burger)
  10: '#e2e8f0',    // Light Gray (Grains)
  11: '#94a3b8',    // Medium Gray
  12: '#bfdbfe',    // Light Blue (Potion)
  13: '#60a5fa',    // Bright Blue
  14: '#9ca3af',    // UI Gray
  15: '#4ade80',    // Green (Snake)
  16: 'rgba(255,255,255,0.9)', // Semi-transparent White (Soap)
  17: '#ef4444',    // Red (Snake Food)
  18: '#fbbf24',    // Amber (Ball)
  19: '#1e3a8a',    // Dark Blue (Night)
};
