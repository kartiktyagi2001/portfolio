"use client"

import { useEffect, useRef, useState } from "react"
import { HeadingMarker, useMarker } from "@/components/heading-markers"

type HeadingProps = { as?: "h1" | "h2"; className?: string; children: string }

// every section title on the site; the mark beside it is drawn once the title scrolls into view
export function Heading({ as: Tag = "h2", className = "", children }: HeadingProps) {
  const title = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const marker = useMarker()

  useEffect(() => {
    if (!title.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const { width, height } = entry.boundingClientRect
      setSize({ width, height })
      observer.disconnect()
    }, { threshold: 1 })
    observer.observe(title.current)
    return () => observer.disconnect()
  }, [marker])

  return (
    <Tag className={`flex items-center text-2xl font-bold text-white ${className}`}>
      <HeadingMarker key={marker} marker={marker} title={children} size={size}>
        <span ref={title}>{children}</span>
      </HeadingMarker>
    </Tag>
  )
}
