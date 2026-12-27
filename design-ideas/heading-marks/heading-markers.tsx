"use client"

import { useEffect, useSyncExternalStore, type ReactNode } from "react"

// temporary: the options for the mark beside section titles, with a switcher that only shows in development
const markers = ["star", "circle", "scribble", "note", "arc", "line", "planet"] as const
type Marker = (typeof markers)[number]

const STORE = "heading-marker"
const CHANGED = "heading-marker-changed"

const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGED, onChange)
  return () => window.removeEventListener(CHANGED, onChange)
}
const read = (): Marker => {
  if (process.env.NODE_ENV !== "development") return "star"
  return markers.find((marker) => marker === localStorage.getItem(STORE)) ?? "circle"
}
export const useMarker = () => useSyncExternalStore(subscribe, read, () => "star" as Marker)

// ---------- drawn by hand ----------

type Point = [x: number, y: number]
const toPath = (points: Point[]) => "M" + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")

// a different number for every title, so no two drawings are identical
const seedOf = (title: string) => [...title].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 7

// pushes an oval's corners out a little, so it clears the first and last letters
const fuller = (value: number) => Math.sign(value) * Math.abs(value) ** 0.8

// once around the title and a bit more; it starts and ends outside the oval, so the two ends cross at the
// top right corner instead of closing cleanly
function penCircle(width: number, height: number, seed: number) {
  const radiusX = width / 2 + 14.5
  const radiusY = height / 2 + 5
  const start = -0.62 - seed * 0.04
  const overlap = 42 / Math.hypot(radiusX * Math.sin(start - 0.2), radiusY * Math.cos(start - 0.2))
  const turn = Math.PI * 2 + overlap
  const tilt = -0.025 - seed * 0.004
  const points: Point[] = []
  for (let i = 0; i <= 120; i++) {
    const travelled = (i / 120) * turn
    const angle = start - travelled
    const tail = 8 * Math.max(0, 1 - travelled / overlap) ** 1.8 + 10 * Math.max(0, 1 - (turn - travelled) / overlap) ** 1.8
    const lopsided = 1 + 0.03 * Math.sin(angle * 2 + seed) + 0.02 * Math.cos(angle * 3 + seed)
    const x = fuller(Math.cos(angle)) * (radiusX * lopsided + tail)
    const y = fuller(Math.sin(angle)) * (radiusY * lopsided + tail)
    points.push([
      width / 2 + 1.5 + x * Math.cos(tilt) - y * Math.sin(tilt),
      height / 2 + x * Math.sin(tilt) + y * Math.cos(tilt),
    ])
  }
  return toPath(points)
}

// testing a pen that won't write: loops on top of loops, none of them in the same place
function penScribble(seed: number) {
  const points: Point[] = []
  for (let i = 0; i <= 220; i++) {
    const t = i / 220
    const angle = t * Math.PI * 2 * 5.5
    const radiusX = 9.5 + 2.4 * Math.sin(t * 13 + seed)
    const radiusY = 6.2 + 2.6 * Math.cos(t * 9 + seed)
    const tilt = -0.45 + 0.8 * Math.sin(t * 6 + seed)
    const x = Math.cos(angle) * radiusX
    const y = Math.sin(angle) * radiusY
    points.push([
      15 + 1.8 * Math.sin(t * 8 + seed) + x * Math.cos(tilt) - y * Math.sin(tilt),
      13 + 1.4 * Math.cos(t * 7) + x * Math.sin(tilt) + y * Math.cos(tilt),
    ])
  }
  return toPath(points)
}

const pen = "fill-none stroke-purple-500 [stroke-dasharray:1] motion-safe:animate-draw"

// ---------- small pictures ----------

const NOTE = ["..ttt", "..t.t", "..t..", "..t..", "ttt..", "ttt.."]

function MusicNote() {
  return (
    <svg aria-hidden="true" viewBox="0 0 5 6" width={15} height={18} shapeRendering="crispEdges" className="mr-3 shrink-0 fill-purple-500">
      {NOTE.flatMap((row, y) =>
        [...row].map((dot, x) => dot === "t" && <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} />)
      )}
    </svg>
  )
}

function Planet() {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 20" width={28} height={20} strokeWidth={1.5} strokeLinecap="round" className="mr-2.5 shrink-0 fill-none stroke-gray-300">
      <path d="M1.8 14.45A13 4 -20 0 1 26.2 5.55" />
      <circle cx={14} cy={10} r={7} className="fill-purple-500 stroke-none" />
      <path d="M1.8 14.45A13 4 -20 0 0 26.2 5.55" />
    </svg>
  )
}

// ---------- the title with its mark ----------

type MarkerProps = { marker: Marker; title: string; size: { width: number; height: number }; children: ReactNode }

export function HeadingMarker({ marker, title, size, children }: MarkerProps) {
  const seed = seedOf(title)

  if (marker === "circle") {
    return (
      <span className="relative">
        {children}
        {size.width > 0 && (
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
            <path d={penCircle(size.width, size.height, seed)} pathLength={1} strokeWidth={1.75} strokeLinecap="round" className={pen} />
          </svg>
        )}
      </span>
    )
  }
  if (marker === "scribble") {
    return (
      <>
        <svg aria-hidden="true" viewBox="0 0 30 26" width={30} height={26} className="mr-2.5 shrink-0 overflow-visible">
          {size.width > 0 && <path d={penScribble(seed)} pathLength={1} strokeWidth={1} strokeLinecap="round" className={pen} />}
        </svg>
        {children}
      </>
    )
  }
  if (marker === "note") return <><MusicNote />{children}</>
  if (marker === "planet") return <><Planet />{children}</>
  if (marker === "arc") {
    return (
      <span className="relative">
        {children}
        <span aria-hidden="true" className="absolute top-full left-0.5 h-1 w-9 rounded-t-[50%_100%] border-t-2 border-purple-500" />
      </span>
    )
  }
  if (marker === "line") {
    return <><span aria-hidden="true" className="mr-3 h-0.5 w-6 bg-purple-500" />{children}</>
  }
  return <><span aria-hidden="true" className="mr-2 text-purple-500">*</span>{children}</>
}

export function MarkerSwitch() {
  const current = useMarker()

  const pick = (marker: Marker) => {
    localStorage.setItem(STORE, marker)
    window.dispatchEvent(new Event(CHANGED))
  }

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const marker = /^\d$/.test(event.key) && markers[Number(event.key)]
      if (marker) pick(marker)
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [])

  return (
    <div
      role="group"
      aria-label="Heading marks"
      className="fixed right-4 bottom-4 z-30 flex items-center rounded-full border border-gray-800 bg-(--background) px-3 py-1 text-sm text-gray-500"
    >
      <span className="mr-2">{current}</span>
      {markers.map((marker, i) => (
        <button
          key={marker}
          type="button"
          aria-label={marker}
          aria-pressed={marker === current}
          onClick={() => pick(marker)}
          className={`cursor-pointer px-1.5 ${marker === current ? "text-purple-400" : "hover:text-white"}`}
        >
          {i}
        </button>
      ))}
    </div>
  )
}
