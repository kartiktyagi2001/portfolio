"use client"

import { useEffect, useRef, useState } from "react"
import { intro, Man, moments as stops, Pixels } from "./shared"

const STEP = 15 // degrees between two stops

// what he stops at, by moment id
const ICONS: Record<string, string[]> = {
  lead: ["nnnnnnnn", "nttttttn", "nttttttn", "nttttttn", "nnnnnnnn", "...nn...", "..nnnn.."],
  paper: ["qqqqq...", "qnnnqq..", "qqqqqq..", "qnnnnq..", "qqqqqq..", "qnnnqq..", "qqqqqq.."],
  learns: ["tttttttt", "tqtqqtqt", "tttttttt", "tttttttt", ".tt.....", ".t......", ".n......", ".n......"],
  faster: ["..qqqq..", ".qqqqqq.", "qqqvqqqq", "qqqvqqqq", "qqqvvvqq", "qqqqqqqq", ".qqqqqq.", "..qqqq.."],
  server: ["nnnnnnnn", "ntnnqqqn", "nnnnnnnn", "ntnnqqqn", "nnnnnnnn", "ntnnqqqn", "nnnnnnnn"],
  cafes: [".q..q...", "..q..q..", "........", "qqqqqq..", "qqqqqqqq", "qqqqqq.q", "qqqqqqqq", ".qqqq..."],
  security: ["..qqqq..", ".qq..qq.", ".q....q.", "vvvvvvvv", "vvvttvvv", "vvvttvvv", "vvvvvvvv"],
  agents: ["qqqqqqqq", "qnqqqqnq", "qqnqqnqq", "qqqnnqqq", "qqqqqqqq", "qqqqqqqq"],
  award: ["...tt...", "...tt...", "tttttttt", ".tttttt.", "..tttt..", ".tt..tt.", ".t....t."],
}

// 5. he walks around a small planet, one thing at a time
export function Planet() {
  const ground = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const [walking, setWalking] = useState(false)
  const [back, setBack] = useState(false)

  useEffect(() => {
    let rest: ReturnType<typeof setTimeout>
    let last = window.scrollY
    const turn = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? (window.scrollY / max) * (stops.length - 1) : 0
      // linger at each stop, walk in between
      const between = Math.min(1, Math.max(0, ((p % 1) - 0.25) / 0.5))
      const eased = Math.floor(p) + between * between * (3 - 2 * between)
      if (ground.current) ground.current.style.transform = `rotate(${-eased * STEP}deg)`
      setCurrent(Math.round(p))
    }
    const onScroll = () => {
      turn()
      if (window.scrollY !== last) setBack(window.scrollY < last)
      last = window.scrollY
      setWalking(true)
      clearTimeout(rest)
      rest = setTimeout(() => setWalking(false), 160)
    }
    turn()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", turn)
    return () => {
      clearTimeout(rest)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", turn)
    }
  }, [])

  return (
    <div style={{ height: `${stops.length * 55}vh` }}>
      <div className="pointer-events-none fixed inset-0 overflow-hidden [--r:560px] sm:[--r:900px]">
        <h1 className="sr-only">Work</h1>
        <div aria-hidden="true" className="stars absolute inset-0" />
        <div className="absolute inset-x-0 top-[22vh] px-6 text-center sm:top-[24vh] [@media(max-height:500px)]:top-10">
          <p className="text-sm text-gray-500">{current === 0 ? intro : `${current + 1} of ${stops.length}`}</p>
          <ol>
            {stops.map((m, i) => (
              <li
                key={m.title}
                className={`absolute inset-x-0 mx-auto mt-5 max-w-2xl [@media(max-height:500px)]:mt-2 px-6 transition duration-500 ${
                  i === current ? "opacity-100" : `opacity-0 ${i < current ? "-translate-x-10" : "translate-x-10"}`
                }`}
              >
                <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-5xl [@media(max-height:500px)]:text-2xl">{m.title}</h2>
                <p className="mx-auto mt-5 max-w-md text-balance text-gray-400 sm:text-lg [@media(max-height:500px)]:mt-2 [@media(max-height:500px)]:text-base">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div aria-hidden="true" className="absolute top-[72vh] left-1/2 size-[calc(var(--r)*2)] -translate-x-1/2">
          <div className="absolute -inset-px rounded-full border-t border-purple-400 bg-[radial-gradient(circle_at_50%_0%,#3b1a66_0%,#150a24_22%,#090a0a_45%)] shadow-[0_-12px_90px_-10px_rgba(168,85,247,0.35)]" />
          <div ref={ground} className="absolute inset-0">
            {stops.map((m, i) => {
              const rows = ICONS[m.id] ?? ICONS.award
              return (
              <div key={m.id} className="absolute inset-0" style={{ transform: `rotate(${i * STEP + 3}deg)` }}>
                <svg
                  viewBox={`0 0 8 ${rows.length}`}
                  width={24}
                  height={rows.length * 3}
                  shapeRendering="crispEdges"
                  className={`absolute bottom-full left-1/2 ml-1 -translate-x-1/2 transition-opacity duration-500 ${i === current ? "" : "opacity-40"}`}
                >
                  <Pixels rows={rows} />
                </svg>
              </div>
              )
            })}
          </div>
          <span className="absolute bottom-full left-1/2 -translate-x-1/2">
            <Man size={3} walking={walking} flip={back} />
          </span>
        </div>
      </div>
    </div>
  )
}
