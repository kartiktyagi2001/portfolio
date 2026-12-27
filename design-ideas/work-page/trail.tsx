"use client"

import { useEffect, useRef, useState } from "react"
import { Heading, Man, moments, useActive } from "./shared"

// 1. he hops down a line as you read, like the nav rail
export function Trail() {
  const list = useRef<HTMLOListElement>(null)
  const active = useActive(list, 0.45)
  const [y, setY] = useState(0)

  useEffect(() => {
    const place = () => {
      const item = list.current?.querySelectorAll<HTMLElement>("[data-item]")[active]
      if (item) setY(item.offsetTop + 17)
    }
    place()
    window.addEventListener("resize", place)
    return () => window.removeEventListener("resize", place)
  }, [active])

  return (
    <>
      <Heading />
      <ol ref={list} className="relative isolate mt-20 pb-[30vh]">
        <span aria-hidden="true" className="absolute top-4 bottom-[30vh] left-3 w-px bg-gray-800" />
        <span
          aria-hidden="true"
          className="absolute top-4 left-3 w-px bg-gradient-to-b from-purple-500/0 to-purple-500 transition-[height] duration-500"
          style={{ height: Math.max(0, y - 16) }}
        />
        <span
          aria-hidden="true"
          className="absolute top-0 left-4 z-10 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateY(${y - 26}px)` }}
        >
          <span className="absolute top-1/2 left-1/2 -z-10 size-[26rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.16),transparent_65%)]" />
          <span key={active} className="man-hop block">
            <Man />
          </span>
        </span>
        {moments.map((m, i) => (
          <li key={m.title} data-item className="relative pb-16 pl-16 last:pb-0 sm:pl-20">
            <span
              aria-hidden="true"
              className={`absolute top-[17px] left-3 h-px transition-all duration-500 ${i === active ? "w-8 bg-purple-400" : "w-3 bg-gray-700"}`}
            />
            <h2 className={`text-2xl font-semibold tracking-tight text-balance transition-colors sm:text-3xl duration-500 ${i === active ? "text-white" : "text-gray-500"}`}>
              {m.title}
            </h2>
            <p className={`mt-2 max-w-lg text-pretty transition-colors duration-500 ${i === active ? "text-gray-300" : "text-gray-500"}`}>{m.body}</p>
          </li>
        ))}
      </ol>
    </>
  )
}
