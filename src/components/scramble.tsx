"use client"
import { useEffect, useState } from "react"

const letters = "abcdefghijklmnopqrstuvwxyz"
const STEP_MS = 50
const STEPS_PER_LETTER = 3
const HOLD_MS = 100 // how long the first word stays readable

export function ScrambleText({ from, text }: { from: string; text: string }) {
  const [displayText, setDisplayText] = useState(from)

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const lastStep = text.length * STEPS_PER_LETTER
    let step = reducedMotion ? lastStep : 0

    const tick = () => {
      const locked = Math.floor(step / STEPS_PER_LETTER)
      setDisplayText(
        Array.from(text, (char, i) =>
          i < locked ? char : letters[Math.floor(Math.random() * letters.length)]
        ).join("")
      )
      if (step >= lastStep) clearInterval(interval)
      step++
    }

    let interval: ReturnType<typeof setInterval> | undefined
    const hold = setTimeout(() => {
      interval = setInterval(tick, STEP_MS)
    }, reducedMotion ? 0 : HOLD_MS)
    return () => {
      clearTimeout(hold)
      clearInterval(interval)
    }
  }, [text])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{displayText}</span>
    </>
  )
}
