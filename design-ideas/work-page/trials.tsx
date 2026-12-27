"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Headlines } from "./headlines"
import { Planet } from "./planet"
import { Trail } from "./trail"

const designs = [
  { name: "trail", Design: Trail },
  { name: "headlines", Design: Headlines },
  { name: "planet", Design: Planet },
]

const css = `
.man-nod { animation: man-nod 700ms steps(1) infinite }
@keyframes man-nod { 0%, 43% { transform: translateY(.5px) } 44%, 100% { transform: none } }
.man-step-a { animation: man-step 260ms steps(1) infinite }
.man-step-b { animation: man-step 260ms steps(1) infinite reverse }
@keyframes man-step { 0%, 49% { visibility: visible } 50%, 100% { visibility: hidden } }
.man-hop { animation: man-hop 500ms ease-in-out }
@keyframes man-hop { 50% { transform: translateY(-14px) } }
.fade-in { animation: fade-in 350ms ease-out }
@keyframes fade-in { from { opacity: 0; transform: translateX(-6px) } }
.stars { background-image: radial-gradient(1px 1px at 12% 18%, #fff9, #0000), radial-gradient(1px 1px at 82% 12%, #fff8, #0000), radial-gradient(1.5px 1.5px at 68% 52%, #c084fcaa, #0000), radial-gradient(1px 1px at 24% 58%, #fff6, #0000), radial-gradient(1px 1px at 91% 44%, #fff7, #0000), radial-gradient(1.5px 1.5px at 7% 42%, #c084fc88, #0000), radial-gradient(1px 1px at 44% 9%, #fff6, #0000), radial-gradient(1px 1px at 58% 66%, #fff5, #0000) }
@media (prefers-reduced-motion: reduce) { .man-nod, .man-step-a, .man-step-b, .man-hop, .fade-in { animation: none } .man-step-b { visibility: hidden } }
`

export function Trials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const fromHash = () => {
      const n = Number(window.location.hash.slice(1))
      if (n >= 1 && n <= designs.length) setIndex(n - 1)
    }
    const onKey = (event: KeyboardEvent) => {
      const n = Number(event.key)
      if (!event.ctrlKey && !event.metaKey && !event.altKey && n >= 1 && n <= designs.length) window.location.hash = `${n}`
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("hashchange", fromHash)
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [index])

  const { Design, name } = designs[index]
  return (
    <main>
      <style>{css}</style>
      <div className="relative z-20 mb-12 flex items-center justify-between text-sm">
        <Link href="/#work" className="text-gray-400 transition-colors duration-200 hover:text-purple-400">
          ← back
        </Link>
      </div>
      <nav aria-label="Designs" className="fixed top-4 right-4 z-30 flex items-center gap-1 rounded-full border border-gray-800 bg-(--background) px-3 py-1 text-sm">
        <span className="mr-1 text-gray-500">{name}</span>
        {designs.map((d, i) => (
          <a
            key={d.name}
            href={`#${i + 1}`}
            aria-label={d.name}
            aria-current={i === index ? "true" : undefined}
            className={`px-1.5 ${i === index ? "text-purple-400" : "text-gray-500 hover:text-white"}`}
          >
            {i + 1}
          </a>
        ))}
      </nav>
      <Design key={name} />
    </main>
  )
}
