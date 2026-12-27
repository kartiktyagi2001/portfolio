"use client"

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react"
import { PixelMan, Pixels } from "@/components/pixel-man"
import { MAN_FACE, NOTE } from "@/components/rail-character"

// Trying out where the headphones man lives below xl, where there's no nav rail.
const spots = ["nav", "name", "footer"] as const
type Spot = (typeof spots)[number]

const STORE = "man-spot"
const CHANGED = "man-spot-changed"

const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGED, onChange)
  return () => window.removeEventListener(CHANGED, onChange)
}
const readSpot = () => spots.find((spot) => spot === localStorage.getItem(STORE)) ?? spots[0]

export function useSpot(): Spot {
  return useSyncExternalStore(subscribe, readSpot, () => spots[0])
}

// stands on the current word in the sticky nav and hops to the next one
export function ManOnNav({ active }: { active: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const man = ref.current
    const link = man?.parentElement?.querySelector<HTMLElement>(`a[href="#${active}"]`)
    if (!man || !link) return

    const move = () => {
      const middle = link.offsetLeft + link.offsetWidth / 2
      man.style.transform = `translateX(${Math.round(middle - man.offsetWidth / 2)}px)`
    }
    move()
    // the words shift when the font loads or the phone turns
    const observer = new ResizeObserver(move)
    observer.observe(link)
    observer.observe(man.parentElement!)
    return () => observer.disconnect()
  }, [active])

  return (
    <span
      ref={ref}
      data-man="nav"
      style={{ transform: "translateX(6px)" }} // over the first word until it's measured
      className="pointer-events-none absolute top-2 left-0 transition-transform duration-450 ease-in-out motion-reduce:transition-none xl:hidden"
    >
      <span key={active} className="block motion-safe:animate-skip">
        <PixelMan />
      </span>
    </span>
  )
}

const NAME_SETTLED_MS = 1200 // a moment after ScrambleText is done

// drops in next to the name once it has stopped scrambling
export function ManByName() {
  const spot = useSpot()
  const [settled, setSettled] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), NAME_SETTLED_MS)
    return () => clearTimeout(timer)
  }, [])

  if (spot !== "name" || !settled) return null
  return (
    <span data-man="name" className="relative inline-block xl:hidden">
      <span className="absolute bottom-0 left-2.5 motion-safe:animate-land">
        <PixelMan pixel={3} />
      </span>
    </span>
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

// sits on the edge of the footer, legs over the side
export function ManOnFooter() {
  if (useSpot() !== "footer") return null
  return (
    <span data-man="footer" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gray-700 xl:hidden">
      <svg
        aria-hidden="true"
        viewBox="0 0 10 14"
        width={30}
        height={42}
        shapeRendering="crispEdges"
        className="absolute right-1.5 -bottom-2 overflow-visible"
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
        <g transform="translate(11.5 1) scale(0.8)" className="motion-reduce:hidden">
          <g className="animate-drift">
            <Pixels rows={NOTE} />
          </g>
        </g>
        <g transform="translate(-4 2) scale(0.8)" className="motion-reduce:hidden">
          <g className="animate-drift [animation-delay:-1100ms]">
            <Pixels rows={NOTE} />
          </g>
        </g>
      </svg>
    </span>
  )
}

export function ManSwitch() {
  const current = useSpot()

  const pick = (spot: Spot) => {
    localStorage.setItem(STORE, spot)
    window.dispatchEvent(new Event(CHANGED))
  }

  return (
    <>
      {/* room to scroll the footer clear of the switcher */}
      <div aria-hidden="true" className="h-16 xl:hidden" />
      <div
        role="group"
        aria-label="Where the man lives"
        className="fixed right-4 bottom-4 z-30 flex items-center rounded-full border border-gray-800 bg-(--background) px-2 text-sm text-gray-500 xl:hidden"
      >
        {spots.map((spot) => (
          <button
            key={spot}
            type="button"
            aria-pressed={spot === current}
            onClick={() => pick(spot)}
            className={`h-11 cursor-pointer px-3 ${spot === current ? "text-purple-400" : ""}`}
          >
            {spot}
          </button>
        ))}
      </div>
    </>
  )
}
