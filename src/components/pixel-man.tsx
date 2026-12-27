"use client"

import { MAN_BODY, MAN_FACE, MAN_LEGS, NOTE, PALETTE } from "@/components/rail-character"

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

const SEATED_BODY = [
  "..vvvvvv..",
  ".vvvvvvvv.",
  "svvvvvvvvs",
  ".nnnnnnnn.",
]
const LEFT_LEG = [".nn", ".nn", ".qq"]
const RIGHT_LEG = [".......nn", ".......nn", ".......qq"]

function Note({ at, className = "" }: { at: string; className?: string }) {
  return (
    <g transform={`translate(${at}) scale(0.8)`} className="motion-reduce:hidden">
      <g className={`animate-drift ${className}`}>
        <Pixels rows={NOTE} />
      </g>
    </g>
  )
}

// sitting on an edge with his music on; the last 3 of his 14 rows hang below it
export function SeatedMan({ pixel = 3 }: { pixel?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 14"
      width={10 * pixel}
      height={14 * pixel}
      shapeRendering="crispEdges"
      className="block overflow-visible"
    >
      <g className="motion-safe:animate-kick">
        <Pixels rows={LEFT_LEG} top={11} />
      </g>
      <g className="motion-safe:animate-kick [animation-delay:-700ms]">
        <Pixels rows={RIGHT_LEG} top={11} />
      </g>
      <Pixels rows={SEATED_BODY} top={7} />
      <g className="motion-safe:animate-nod">
        <Pixels rows={MAN_FACE} />
      </g>
      <Note at="11 1" />
      <Note at="-4 2" className="[animation-delay:-1100ms]" />
    </svg>
  )
}
