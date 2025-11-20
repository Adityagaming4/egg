import React, { useMemo } from 'react';
import { PALETTE } from '../data/palette';

const PixelSprite = ({ data, scale = 4, className = "", label }) => {
  // Safety check: Ensure data exists and has at least one row
  if (!data || data.length === 0) return null;

  const height = data.length;
  // Safety check: Ensure the first row exists before accessing length
  const width = data[0]?.length || 0;

  // Optimization: Memoize the rects so we don't re-map the array 
  // unless the data actually changes.
  const pixels = useMemo(() => {
    return data.map((row, y) => 
      row.map((pixel, x) => {
        if (pixel === 0) return null;
        return (
          <rect 
            key={`${x}-${y}`} 
            x={x} 
            y={y} 
            width={1} 
            height={1} 
            fill={PALETTE[pixel]} 
          />
        );
      })
    );
  }, [data]);

  return (
    <svg 
      width={width * scale} 
      height={height * scale} 
      viewBox={`0 0 ${width} ${height}`} 
      className={className}
      // Accessibility: Mark as an image
      role="img"
      aria-label={label || "Pixel sprite"}
      // crispEdges ensures the browser doesn't try to anti-alias the squares
      shapeRendering="crispEdges" 
      style={{ display: 'block' }}
    >
      {pixels}
    </svg>
  );
};

export default React.memo(PixelSprite);