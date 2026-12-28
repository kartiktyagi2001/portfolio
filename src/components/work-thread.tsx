"use client"

import { useEffect, useRef, useState } from "react"
import type { Moment } from "@/components/items"
import { PixelMan } from "@/components/pixel-man"

// one purple line wanders down the page and draws itself as you scroll, the pixel man rides the end of it
export function WorkThread({ moments }: { moments: Moment[] }) {
  const box = useRef<HTMLDivElement>(null)
  const line = useRef<SVGPathElement>(null)
  const rider = useRef<HTMLSpanElement>(null)
  const [curve, setCurve] = useState({ d: "", height: 0, startY: 0 })

  // lay the line out beside the moments, again whenever the size changes
  useEffect(() => {
    const el = box.current
    if (!el) return
    const trace = () => {
      const width = el.clientWidth
      if (!width) return // hidden on laptops
      const wide = width >= 640
      let last = { x: wide ? width * 0.5 : 14, y: 0 }
      let d = `M ${last.x} 0`
      const points = [...el.querySelectorAll<HTMLElement>("li")].map((item, i) => ({
        x: wide ? width * (i % 2 ? 0.3 : 0.7) : i % 2 ? 6 : 24,
        y: item.offsetTop + item.offsetHeight / 2,
      }))
      for (const point of points) {
        const middle = (last.y + point.y) / 2
        d += ` C ${last.x} ${middle}, ${point.x} ${middle}, ${point.x} ${point.y}`
        last = point
      }
      setCurve({ d, height: el.clientHeight, startY: points[0]?.y ?? 0 })
    }
    const observer = new ResizeObserver(trace)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const path = line.current
    if (!path || !curve.d) return
    const total = path.getTotalLength()
    const endY = path.getPointAtLength(total).y
    path.style.strokeDasharray = `${total}`
    const draw = () => {
      const top = box.current?.getBoundingClientRect().top ?? 0
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const y = atEnd ? endY : Math.min(endY, Math.max(curve.startY, window.innerHeight * 0.6 - top))
      // the line only ever goes down, so search for the length that reaches y
      let low = 0
      let high = total
      for (let i = 0; i < 18; i++) {
        const middle = (low + high) / 2
        if (path.getPointAtLength(middle).y < y) low = middle
        else high = middle
      }
      const tip = path.getPointAtLength(high)
      path.style.strokeDashoffset = `${total - high}`
      if (rider.current) rider.current.style.transform = `translate(${tip.x - 10}px, ${tip.y - 25}px)`
    }
    draw()
    window.addEventListener("scroll", draw, { passive: true })
    return () => window.removeEventListener("scroll", draw)
  }, [curve])

  return (
    // clipped, so he can't stretch the page while a phone is being rotated
    <div className="-mx-4 overflow-x-clip px-4">
      <div ref={box} className="relative mt-6 pb-[20vh]">
        <svg aria-hidden="true" width="100%" height={curve.height} className="absolute inset-0 overflow-visible">
          <path d={curve.d} fill="none" className="stroke-gray-800" />
          <path ref={line} d={curve.d} fill="none" className="stroke-purple-500" strokeWidth={1.5} strokeLinecap="round" />
        </svg>
        <span ref={rider} aria-hidden="true" className={`absolute top-0 left-0 z-10 ${curve.d ? "" : "invisible"}`}>
          <PixelMan />
        </span>
        <ol>
          {moments.map((moment, i) => (
            <li key={moment.id} className={`py-12 pl-14 sm:w-[52%] sm:py-14 sm:pl-0 ${i % 2 ? "sm:ml-auto" : ""}`}>
              <h2 className="text-2xl font-semibold tracking-tight text-balance text-white">{moment.title}</h2>
              <p className="mt-2 text-pretty text-gray-400">{moment.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
