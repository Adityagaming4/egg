import React, { useEffect, useState } from "react";

export default function MovingChicken({ sprite }) {
  const [pos, setPos] = useState({ x: 150, y: 150 });
  const [dir, setDir] = useState("right");
  const [frame, setFrame] = useState(0);

  const size = 48; // pixel art scale, can adjust
  const speed = 1.2;

  useEffect(() => {
    const move = setInterval(() => {
      const action = Math.random();

      let dx = 0, dy = 0;

      if (action < 0.25) { dx = speed; setDir("right"); }
      else if (action < 0.5) { dx = -speed; setDir("left"); }
      else if (action < 0.75) dy = speed;
      else dy = -speed;

      setPos(p => {
        const newX = Math.min(420 - size, Math.max(0, p.x + dx));
        const newY = Math.min(220 - size, Math.max(0, p.y + dy));
        return { x: newX, y: newY };
      });

      setFrame(f => (f + 1) % 4);
    }, 120);

    return () => clearInterval(move);
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        left: pos.x,
        top: pos.y,
        width: size,
        height: size,
        backgroundImage: `url(${sprite})`,
        backgroundSize: `${size * 4}px ${size}px`,
        backgroundPosition: `-${frame * size}px 0px`,
        imageRendering: "pixelated",
        transform: dir === "left" ? "scaleX(-1)" : "scaleX(1)",
        filter: "drop-shadow(0px 0px 3px #000)",
      }}
    />
  );
}
