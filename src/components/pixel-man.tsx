import { MAN_BODY, MAN_FACE, MAN_LEGS, PALETTE } from "@/components/rail-character"

function Pixels({ rows, top = 0 }: { rows: string[]; top?: number }) {
  return rows.flatMap((row, y) =>
    [...row].map(
      (cell, x) =>
        PALETTE[cell] && (
          <rect key={`${x}-${y}`} x={x} y={y + top} width={1.02} height={1.02} fill={PALETTE[cell]} />
        )
    )
  )
}

// the man from the nav rail as an svg, for use anywhere on a page
export function PixelMan({ pixel = 2 }: { pixel?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 13"
      width={10 * pixel}
      height={13 * pixel}
      shapeRendering="crispEdges"
      className="block overflow-visible"
    >
      <Pixels rows={MAN_BODY} top={7} />
      <Pixels rows={MAN_LEGS} top={11} />
      <g className="motion-safe:animate-nod">
        <Pixels rows={MAN_FACE} />
      </g>
    </svg>
  )
}
