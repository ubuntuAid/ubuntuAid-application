import type { ReactNode } from "react";

const solid = "bg-brand-blue/40";
const green = "bg-brand-green/60";
const outline = "border-2 border-brand-blue/50";
const outlineGreen = "border-2 border-brand-green-dark/50";

// Start, top (% of the picture), size (px), seconds per drift, look.
// All sit on or just past the edges. Fixed, so every build is the same.
const shapes = [
  [-5, -12, 56, 14, outline],
  [93, -14, 40, 11, green],
  [96, 78, 64, 17, outlineGreen],
  [-4, 82, 36, 10, solid],
  // Particles
  [18, -9, 8, 7, solid],
  [42, -15, 6, 9, green],
  [68, -8, 10, 8, solid],
  [101, 24, 8, 10, solid],
  [102, 52, 6, 8, green],
  [74, 108, 10, 9, solid],
  [46, 104, 8, 7, green],
  [20, 110, 6, 11, solid],
  [-5, 50, 10, 9, green],
  [-3, 24, 6, 8, solid],
] as const;

/** Shapes and particles drifting around a picture (motion rules in globals.css). */
export function ShapesAround({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {shapes.map(([x, y, size, seconds, look], i) => (
          <span
            key={i}
            className={`drift absolute ${look}`}
            style={{
              insetInlineStart: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              animationDuration: `${seconds}s`,
              animationDelay: `-${i}s`,
            }}
          />
        ))}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
