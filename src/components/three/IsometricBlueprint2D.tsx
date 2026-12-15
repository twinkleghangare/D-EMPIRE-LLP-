import { BLUEPRINT_NODES } from '@/data/blueprint'

const ISO_BLOCKS: Record<
  string,
  { cx: number; cy: number; rx: number; ry: number; h: number }
> = {
  // Interconnected multi-height architectural blueprint volumes (no text inside faces)
  services: { cx: 145, cy: 118, rx: 52, ry: 26, h: 48 },
  work: { cx: 222, cy: 88, rx: 46, ry: 23, h: 78 },
  pricing: { cx: 170, cy: 172, rx: 58, ry: 29, h: 38 },
  contact: { cx: 252, cy: 152, rx: 48, ry: 24, h: 56 },
}

export function IsometricBlueprint2D({
  activeId,
  onHover,
  onSelect,
}: {
  activeId: string | null
  onHover: (id: string | null) => void
  onSelect: (href: string) => void
}) {
  return (
    <svg
      viewBox="0 0 400 290"
      className="h-[310px] sm:h-[370px] w-full select-none"
      role="img"
      aria-label="Architectural isometric blueprint of D EMPIRE LLP capabilities"
    >
      {/* Subtle Isometric Architectural Base Grid */}
      <g stroke="var(--bp-grid)" strokeWidth="1">
        {[-120, -60, 0, 60, 120].map((offset) => (
          <g key={offset}>
            <line x1={60 + offset} y1={240} x2={260 + offset} y2={140} />
            <line x1={340 + offset} y1={240} x2={140 + offset} y2={140} />
          </g>
        ))}
      </g>

      {/* Interconnected Architectural Volumes */}
      {BLUEPRINT_NODES.map((node) => {
        const { cx, cy, rx, ry, h } = ISO_BLOCKS[node.id]
        const active = activeId === node.id
        const stroke = active ? 'var(--bp-stroke-active)' : 'var(--bp-stroke)'

        const topFace = `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`
        const leftFace = `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + h} ${cx - rx},${cy + h}`
        const rightFace = `${cx},${cy + ry} ${cx + rx},${cy} ${cx + rx},${cy + h} ${cx},${cy + ry + h}`

        return (
          <g
            key={node.id}
            className="cursor-pointer transition-transform duration-300"
            style={{ transform: active ? 'translateY(-5px)' : 'translateY(0)' }}
            onMouseEnter={() => onHover(node.id)}
            onMouseLeave={() => onHover(null)}
            onClick={() => onSelect(node.href)}
          >
            <polygon
              points={leftFace}
              fill="var(--bp-left)"
              stroke={stroke}
              strokeWidth={active ? 1.6 : 1.1}
            />
            <polygon
              points={rightFace}
              fill="var(--bp-right)"
              stroke={stroke}
              strokeWidth={active ? 1.6 : 1.1}
            />
            <polygon
              points={topFace}
              fill={active ? 'var(--bp-top-active)' : 'var(--bp-top)'}
              stroke={stroke}
              strokeWidth={active ? 1.8 : 1.2}
            />

            {/* Subtle CAD contour floor lines along side faces */}
            {[0.33, 0.66].map((step) => (
              <g key={step} stroke="var(--bp-grid)" strokeWidth="0.9">
                <line
                  x1={cx - rx}
                  y1={cy + h * step}
                  x2={cx}
                  y2={cy + ry + h * step}
                />
                <line
                  x1={cx}
                  y1={cy + ry + h * step}
                  x2={cx + rx}
                  y2={cy + h * step}
                />
              </g>
            ))}

            {/* Clean Node Anchor Pin */}
            <circle
              cx={cx}
              cy={cy}
              r={active ? 4 : 2.5}
              fill={active ? 'var(--bp-stroke-active)' : 'var(--bp-stroke)'}
            />
          </g>
        )
      })}
    </svg>
  )
}
