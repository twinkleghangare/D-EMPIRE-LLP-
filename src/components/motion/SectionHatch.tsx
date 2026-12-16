/**
 * Crisp diagonal hatch architectural band with + crosshair intersections.
 */
export function SectionHatch() {
  return (
    <div aria-hidden="true" className="relative z-10 overflow-x-clip border-y border-white/10">
      <div
        className="site-container relative h-6 sm:h-7 border-x border-white/[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, rgba(139, 92, 246, 0.14) 0, rgba(139, 92, 246, 0.14) 1px, transparent 1px, transparent 10px)',
        }}
      >
        <span className="pointer-events-none absolute -top-[9px] left-1 sm:-left-[5px] font-mono text-[13px] leading-none select-none text-[#A78BFA]/70">
          +
        </span>
        <span className="pointer-events-none absolute -top-[9px] right-1 sm:-right-[5px] font-mono text-[13px] leading-none select-none text-[#A78BFA]/70">
          +
        </span>
      </div>
    </div>
  )
}
