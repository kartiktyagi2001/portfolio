"use client"

import { useEffect, useRef, useState } from "react"

const LOOPS = 3 // more loops make a messier scribble

// testing a pen that won't write: loops on top of loops, none of them in the same place.
// the title decides the shape, so every heading gets its own
function scribble(title: string) {
  const letters = [...title].reduce((sum, letter) => sum + letter.charCodeAt(0), title.length)
  const seed = (letters % 10) / 2 // 0 to 4.5, above that the loops close up into a ball
  const points: string[] = []
  for (let i = 0; i <= 150; i++) {
    const t = i / 150
    const angle = t * Math.PI * 2 * LOOPS
    const tilt = -0.45 + 0.8 * Math.sin(t * 6 + seed)
    const x = Math.cos(angle) * (9.5 + 2.4 * Math.sin(t * 13 + seed))
    const y = Math.sin(angle) * (6.2 + 2.6 * Math.cos(t * 9 + seed))
    const left = 15 + 1.8 * Math.sin(t * 8 + seed) + x * Math.cos(tilt) - y * Math.sin(tilt)
    const top = 13 + 1.4 * Math.cos(t * 7) + x * Math.sin(tilt) + y * Math.cos(tilt)
    points.push(`${left.toFixed(1)} ${top.toFixed(1)}`)
  }
  return `M${points.join("L")}`
}

type HeadingProps = { as?: "h1" | "h2"; className?: string; children: string }

// every section title on the site, with a scribble that draws itself once the title is in view
export function Heading({ as: Tag = "h2", className = "", children }: HeadingProps) {
  const heading = useRef<HTMLHeadingElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (!heading.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setSeen(true)
      observer.disconnect()
    }, { threshold: 1 })
    observer.observe(heading.current)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={heading} className={`flex items-center text-2xl font-bold text-white ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 30 26" width={24} height={21} className="mr-2 shrink-0 overflow-visible">
        {seen && (
          <path
            d={scribble(children)}
            pathLength={1}
            strokeWidth={1.25}
            strokeLinecap="round"
            className="fill-none stroke-purple-500 [stroke-dasharray:1] motion-safe:animate-draw"
          />
        )}
      </svg>
      {children}
    </Tag>
  )
}
