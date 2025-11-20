import React from 'react';
import { PALETTE } from '../data/palette';

/**
 * Renders a pixel art sprite from a 2D array of color codes.
 * It generates an SVG where each colored cell in the array becomes a <rect> element.
 * @param {object} props - The component props.
 * @param {number[][]} props.data - The 2D array representing the sprite. Each number is an index into the PALETTE.
 * @param {number} [props.scale=4] - The scaling factor for the sprite. The final SVG size will be (width * scale) x (height * scale).
 * @param {string} [props.className=""] - Additional CSS classes for the root SVG element.
 * @returns {JSX.Element|null} The rendered SVG sprite or null if no data is provided.
 */
const PixelSprite = ({ data, scale = 4, className = "" }) => {
  // Don't render anything if there's no sprite data
  if (!data) return null;

  const height = data.length;
  const width = data[0].length;

  return (
    <svg 
      width={width * scale} 
      height={height * scale} 
      viewBox={`0 0 ${width} ${height}`} 
      className={className}
      // Ensures the pixels are sharp and not blurry when scaled
      style={{ imageRendering: 'pixelated' }}
    >
      {/* Map over each row (y-axis) */}
      {data.map((row, y) => 
        // Map over each pixel in the row (x-axis)
        row.map((pixel, x) => {
          // A pixel value of 0 is treated as transparent, so we render nothing.
          if (pixel === 0) return null;
          // For any other pixel value, render a 1x1 rectangle.
          // The color is looked up from the imported PALETTE using the pixel value as an index.
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PALETTE[pixel]} />;
        })
      )}
    </svg>
  );
};

export default PixelSprite;
