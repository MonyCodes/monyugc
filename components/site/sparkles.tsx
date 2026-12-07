import { cn } from "@/lib/utils"

/** Three chunky dashes that flash and change color each beat
    (from the Canva page's "pop" sticker). */
export function PopLines({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn("pointer-events-none absolute overflow-visible", className)}>
      {[
        { x: 10, y: 40, r: -70 },
        { x: 36, y: 14, r: -35 },
        { x: 70, y: 6, r: 0 },
      ].map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={b.y}
          width="16"
          height="34"
          rx="5"
          transform={`rotate(${b.r} ${b.x + 8} ${b.y + 17})`}
          className="pop-cycle"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </svg>
  )
}

/** Orange rays that pop outward and fade. */
export function Sparkle({ className }: { className?: string }) {
  const rays = Array.from({ length: 12 }, (_, i) => (i * 360) / 12)
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn("pointer-events-none absolute", className)}>
      <g className="sparkle-burst">
        {rays.map((a) => (
          <line
            key={a}
            x1="50"
            y1="12"
            x2="50"
            y2={a % 60 === 0 ? 24 : 20}
            stroke="#f6bd84"
            strokeWidth="3.4"
            strokeLinecap="round"
            transform={`rotate(${a} 50 50)`}
          />
        ))}
      </g>
    </svg>
  )
}
