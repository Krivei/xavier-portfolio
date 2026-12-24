"use client";

/**
 * Sleek, sharp anime pair of Itachi eyes modeled after the reference:
 * - Flat horizontal top lid across the outer/mid span with 1 single downward curve into the inner corner
 * - Nearly flat lower lid with pointed outer wing & lower flick
 * - Furrowed eyebrows sitting cleanly above the upper crease
 * - Embeds /sharingan_triple.svg clipped inside each sclera, rotating smoothly
 * - Contrast-aware: crisp luminous lines on dark (#000000), solid #0a0a0a on light (#FFFFFF).
 */

interface ItachiEyesProps {
  targetTheme: "dark" | "light";
}

function AnimeEye({
  side,
  targetTheme,
}: {
  side: "left" | "right";
  targetTheme: "dark" | "light";
}) {
  const isDarkBg = targetTheme === "dark";
  const clipId = `anime-eye-clip-${side}`;
  const scleraGradId = `anime-sclera-grad-${side}`;
  const irisGlowId = `anime-iris-glow-${side}`;

  const lineColor = isDarkBg ? "#e4e4e7" : "#0a0a0a";
  const irisGradId = `sharingan-triple-grad-${side}`;

  // Taller outer half (30,42 -> 64,90) tapering into narrower inner corner (214,84)
  const scleraD =
    "M 30 42 L 142 44 Q 184 46, 214 84 C 172 91, 108 92, 64 90 C 44 82, 34 64, 30 42 Z";

  return (
    <svg
      viewBox="0 0 240 140"
      className="w-[min(38vw,320px)] h-auto overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: side === "right" ? "scaleX(-1)" : undefined,
        filter: isDarkBg
          ? "drop-shadow(0 0 10px rgba(255, 255, 255, 0.25))"
          : "drop-shadow(0 0 10px rgba(160, 0, 0, 0.16))",
      }}
    >
      <defs>
        {/* Crisp anime sclera shading */}
        <linearGradient id={scleraGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDarkBg ? "#d4d4d8" : "#ededed"} />
          <stop offset="42%" stopColor="#f8f8f8" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>

        {/* Exact radial gradient from sharingan_triple.svg */}
        <radialGradient id={irisGradId}>
          <stop offset="0" stopColor="#660000" />
          <stop offset="0.6" stopColor="#c30000" />
          <stop offset="1" stopColor="#a00000" />
        </radialGradient>

        {/* Subtle crimson glow filter around the Sharingan iris */}
        <filter id={irisGlowId} x="-35%" y="-35%" width="170%" height="170%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation={isDarkBg ? "5" : "2.5"}
            floodColor="#cc0000"
            floodOpacity={isDarkBg ? "0.7" : "0.38"}
          />
        </filter>

        <clipPath id={clipId}>
          <path d={scleraD} />
        </clipPath>
      </defs>

      {/* Hostile furrowed eyebrow sitting cleanly above the crease */}
      <path
        d="M 16 12 C 78 14, 150 24, 222 56 C 219 59, 214 59, 208 56 C 146 29, 78 21, 18 20 C 13 19, 12 15, 16 12 Z"
        fill={lineColor}
      />

      {/* Parallel upper eyelid crease matching the 1-curve top lid */}
      <path
        d="M 40 31 L 142 33 Q 180 35, 208 65"
        stroke={lineColor}
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.78"
      />

      {/* Sclera */}
      <path d={scleraD} fill={`url(#${scleraGradId})`} />

      {/* Sharingan SVG clipped cleanly inside sclera */}
      <g clipPath={`url(#${clipId})`}>
        <g filter={`url(#${irisGlowId})`}>
          <g transform="translate(120 65)">
            <g className="mangekyo-spin">
              {/* Exact inline geometry from sharingan_triple.svg (scaled 300 -> 74) */}
              <g transform="scale(0.2467) translate(-150 -150)">
                <circle
                  cx="150"
                  cy="150"
                  r="145"
                  fill={`url(#${irisGradId})`}
                  stroke="#000"
                  strokeWidth="10"
                />
                <circle
                  cx="150"
                  cy="150"
                  r="90"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="4"
                  strokeOpacity="0.3"
                />
                {[0, 120, -120].map((angle) => (
                  <g key={angle} transform={`rotate(${angle} 150 150)`}>
                    <circle cx="60" cy="150" r="20" fill="#000" />
                    <path
                      fill="#000"
                      d="M 60,170 59.4,152.9 C 43.9,152.9 28.7,154.1 18.8,133.3 22.4,156 32.8,170 60,170 z"
                    />
                  </g>
                ))}
                <circle cx="150" cy="150" r="25" fill="#000" />
              </g>
            </g>
          </g>
        </g>

        {/* Subtle upper-lid cast shadow */}
        <path
          d="M 26 39 L 142 41 Q 184 43, 218 80 L 218 88 Q 184 52, 142 50 L 30 48 Z"
          fill="#000000"
          opacity="0.24"
        />
      </g>

      {/* Thick tapered upper eyelid: straight outer/mid edge + 1 curve down */}
      <path
        d="M 8 37 L 28 39 L 142 41 Q 186 43, 216 84 C 215 85, 214 85, 212 84 Q 182 49, 142 47 L 33 45 C 40 64, 49 79, 64 89 C 43 81, 29 63, 20 45 C 15 43, 11 42, 8 37 Z"
        fill="#0a0a0a"
      />
      <path d="M 14 35 L 26 39 L 18 41 Z" fill="#0a0a0a" />

      {/* Crisp flat lower lid contour + tiny pointed lower outer flick */}
      <path
        d="M 61 89 C 107 92, 173 91, 214 84"
        stroke="#0a0a0a"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 63 90 L 48 94 L 69 92 Z" fill="#0a0a0a" />
    </svg>
  );
}

export default function ItachiEyes({ targetTheme }: ItachiEyesProps) {
  return (
    <div className="animate-eyes-snap-open flex items-center justify-center gap-[min(4.5vw,54px)]">
      <AnimeEye side="left" targetTheme={targetTheme} />
      <AnimeEye side="right" targetTheme={targetTheme} />
    </div>
  );
}
