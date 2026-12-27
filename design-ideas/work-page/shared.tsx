"use client"

import { useEffect, useState, type RefObject } from "react"
import { experienceItems } from "@/components/items"
import { MAN_BODY, MAN_FACE, MAN_LEGS, MAN_LEGS_HOPPING, PALETTE } from "@/components/rail-character"

const { intro, moments } = experienceItems[0]
export { intro, moments }

export function Pixels({ rows, top = 0, className }: { rows: string[]; top?: number; className?: string }) {
  return (
    <g className={className}>
      {rows.flatMap((row, y) =>
        [...row].map((c, x) =>
          PALETTE[c] ? <rect key={`${x}-${y}`} x={x} y={y + top} width={1.02} height={1.02} fill={PALETTE[c]} /> : null
        )
      )}
    </g>
  )
}

export function Man({ walking = false, flip = false, size = 2 }: { walking?: boolean; flip?: boolean; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 13"
      width={10 * size}
      height={13 * size}
      shapeRendering="crispEdges"
      className={`block overflow-visible ${flip ? "-scale-x-100" : ""}`}
    >
      <Pixels rows={MAN_BODY} top={7} />
      <Pixels rows={MAN_LEGS} top={11} className={walking ? "man-step-a" : ""} />
      {walking && <Pixels rows={MAN_LEGS_HOPPING} top={11} className="man-step-b" />}
      <Pixels rows={MAN_FACE} className="man-nod" />
    </svg>
  )
}

// index of the item currently crossing the reading line
export function useActive(ref: RefObject<HTMLElement | null>, line = 0.5) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const update = () => {
      const items = [...(ref.current?.querySelectorAll("[data-item]") ?? [])]
      const { scrollHeight } = document.documentElement
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2
      let current = 0
      items.forEach((item, i) => {
        if (item.getBoundingClientRect().top <= window.innerHeight * line) current = i
      })
      setActive(atEnd ? items.length - 1 : current)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [ref, line])
  return active
}

export function Heading() {
  return (
    <header>
      <h1 className="flex items-center text-2xl font-bold text-white">
        <span className="mr-2 text-purple-500">*</span> Work
      </h1>
      <p className="mt-3 text-gray-400">{intro}</p>
    </header>
  )
}
