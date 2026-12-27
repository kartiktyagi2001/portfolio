"use client"

import { useEffect, useRef } from "react"

type Character = "man" | "keycap" | "arc"

// Pick who lives on the nav rail: uncomment one line, comment out the others.
const character: Character = "man"
// const character: Character = "keycap"
// const character: Character = "arc"

const SIZE = 44 // canvas size in px
const GROUND = 42 // y of the feet inside the canvas
const ROW = 36 // height of one nav item, matches xl:h-9 in navbar.tsx
const LINE = (ROW - 1) / 2 // y of the 1px line inside a nav item
const HOP_MS = 520
const HOP_HEIGHT = 12
const IDLE_MS = 4000

type Frame = {
  g: CanvasRenderingContext2D
  now: number
  progress: number // 0 to 1 while hopping, 1 when standing
  sinceLanding: number // ms
  idle: boolean
  hops: number
  letter: string // shortcut key of the current section
}

// ---------- pixel art: each letter below is one 2x2px square ----------

export const PALETTE: Record<string, string> = {
  t: "#c084fc", // light purple
  v: "#7c3aed", // hoodie
  q: "#e5e7eb", // white: headphones, shoes
  k: "#6b4a35", // hair
  s: "#e3a977", // skin
  e: "#1f2937", // eyes
  n: "#64748b", // trousers
}

export const MAN_FACE = [
  "..qqqqqq..",
  ".qkkkkkkq.",
  ".qkkkkkkq.",
  "tksssssskt",
  "tssessesst",
  "tsssssssst",
  "..ssssss..",
]
const MAN_FACE_EYES_SHUT = [
  ...MAN_FACE.slice(0, 4),
  "tsssssssst",
  "tseesseest",
  "..ssssss..",
]
export const MAN_BODY = [
  "..vvvvvv..",
  ".vvvvvvvv.",
  ".svvvvvvs.",
  "..nnnnnn..",
]
export const MAN_LEGS = [
  "..nn..nn..",
  "..qq..qq..",
]
export const MAN_LEGS_HOPPING = [
  ".nn..nn...",
  ".qq...qq..",
]

const ARC_ZERO = [
  ".tttt.",
  "tttttt",
  "tt..tt",
  "tt..tt",
  "tt..tt",
  "tt..tt",
  "tttttt",
  ".tttt.",
]
const ARC_ONE = [
  "..ttt.",
  ".tttt.",
  "ttttt.",
  "..ttt.",
  "..ttt.",
  "..ttt.",
  "tttttt",
  "tttttt",
]
const ARC_ZERO_HEADPHONES = [
  ".qqqqqq.",
  "qq....qq",
  "q......q",
  "q......q",
  "q......q",
  "q......q",
]
const ARC_ONE_HEADPHONES = [
  "...qqqq.",
  "......q.",
  "......qq",
  "......qq",
  "......qq",
]

export const NOTE = [".tt", ".t.", "tt."]

function drawPixels(g: CanvasRenderingContext2D, rows: string[], left: number, top: number) {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const color = PALETTE[row[x]]
      if (!color) continue
      g.fillStyle = color
      g.fillRect((left + x) * 2, (top + y) * 2, 2, 2)
    }
  })
}

// head nod, in 2px squares
const nod = (now: number) => (now % 700 < 300 ? 0.5 : 0)

function drawNotes(g: CanvasRenderingContext2D, now: number) {
  for (const [offset, left] of [[0, 18], [1100, 1]]) {
    const life = ((now + offset) % 2200) / 2200
    g.globalAlpha = Math.sin(life * Math.PI)
    drawPixels(g, NOTE, left, 9 - life * 7)
  }
  g.globalAlpha = 1
}

// ---------- the characters ----------

function drawMan({ g, now, progress, idle }: Frame) {
  const hopping = progress < 1
  const eyesShut = idle || now % 3100 < 130
  drawPixels(g, MAN_BODY, 6, 15)
  drawPixels(g, hopping ? MAN_LEGS_HOPPING : MAN_LEGS, 6, 19)
  drawPixels(g, eyesShut ? MAN_FACE_EYES_SHUT : MAN_FACE, 6, 8 + (hopping ? 0 : nod(now)))
  if (idle) drawNotes(g, now)
}

function drawKeycap({ g, now, progress, sinceLanding, idle, letter }: Frame) {
  const hopping = progress < 1
  const pressed = !hopping && (sinceLanding < 160 || (idle && now % 1800 < 140))
  const push = pressed ? 3 : 0

  g.fillStyle = "#c084fc"
  g.fillRect(15, hopping ? 37 : 39, 3, hopping ? 4 : 3)
  g.fillRect(26, hopping ? 37 : 39, 3, hopping ? 4 : 3)

  g.fillStyle = "#6b21a8"
  g.beginPath()
  g.roundRect(9, 17 + push, 26, 22 - push, 5)
  g.fill()

  g.fillStyle = "#c084fc"
  g.beginPath()
  g.roundRect(11, 16 + push, 22, 17, 4)
  g.fill()

  g.fillStyle = "#2e1065"
  g.font = "bold 13px ui-monospace, Consolas, monospace"
  g.textAlign = "center"
  g.textBaseline = "middle"
  g.fillText(letter, SIZE / 2, 25 + push)
}

function drawArc({ g, now, progress, idle, hops }: Frame) {
  const hopping = progress < 1
  const isZero = (progress < 0.5 ? hops - 1 : hops) % 2 === 0
  const bob = hopping ? 0 : nod(now)
  const eyesShut = idle || now % 2900 < 120

  g.save()
  if (hopping) {
    // squash sideways so the digit looks like it flips over
    g.translate(SIZE / 2, 0)
    g.scale(Math.max(0.08, Math.abs(Math.cos(progress * Math.PI))), 1)
    g.translate(-SIZE / 2, 0)
  }
  drawPixels(g, isZero ? ARC_ZERO : ARC_ONE, 8, 11 + bob)
  drawPixels(g, isZero ? ARC_ZERO_HEADPHONES : ARC_ONE_HEADPHONES, 7, 10 + bob)
  g.fillStyle = isZero ? "#fff" : "#1e0836"
  for (const x of isZero ? [20, 22.6] : [21, 23.7]) {
    const y = (isZero ? 28 : 26) + bob * 2
    g.fillRect(x, eyesShut ? y + 2 : y, 1.4, eyesShut ? 1 : isZero ? 4 : 3)
  }
  g.restore()

  if (!hopping) {
    g.fillStyle = "#c084fc"
    g.fillRect(18, 38, 2, 4)
    g.fillRect(24, 38, 2, 4)
  }
  if (idle) drawNotes(g, now)
}

const DRAW: Record<Character, (frame: Frame) => void> = {
  man: drawMan,
  keycap: drawKeycap,
  arc: drawArc,
}

const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2)

export function RailCharacter({ index, letter }: { index: number; letter: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const redrawRef = useRef<() => void>(() => {})
  const motion = useRef({
    fromRow: index,
    toRow: index,
    row: index,
    lift: 0,
    fromLift: 0,
    fromLetter: letter,
    toLetter: letter,
    startedAt: -Infinity,
    hops: 0,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    const g = canvas?.getContext("2d")
    if (!canvas || !g) return

    // whole-number scale keeps gaps from showing between the pixel squares
    const scale = Math.max(2, Math.ceil(window.devicePixelRatio))
    canvas.width = canvas.height = SIZE * scale
    g.scale(scale, scale)

    const railVisible = window.matchMedia("(min-width: 80rem)") // Tailwind's xl
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let lastActivity = performance.now()
    let frameId = 0

    const draw = (time: number) => {
      const m = motion.current
      const still = reducedMotion.matches
      const elapsed = time - m.startedAt
      const progress = still ? 1 : Math.min(1, Math.max(0, elapsed / HOP_MS))

      m.row = m.fromRow + (m.toRow - m.fromRow) * easeInOut(progress)
      m.lift = Math.sin(progress * Math.PI) * HOP_HEIGHT + m.fromLift * (1 - progress)
      canvas.style.transform = `translateY(${m.row * ROW + LINE - GROUND - m.lift}px)`

      g.clearRect(0, 0, SIZE, SIZE)
      DRAW[character]({
        g,
        now: still ? 500 : time, // a moment with eyes open and head up
        progress,
        sinceLanding: still ? Infinity : elapsed - HOP_MS,
        idle: !still && progress === 1 && time - lastActivity > IDLE_MS,
        hops: m.hops,
        letter: progress < 0.5 ? m.fromLetter : m.toLetter,
      })
    }

    const loop = (time: number) => {
      draw(time)
      frameId = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(frameId)
      if (!railVisible.matches) return
      if (reducedMotion.matches) draw(performance.now())
      else frameId = requestAnimationFrame(loop)
    }

    const wake = () => {
      lastActivity = performance.now()
    }

    redrawRef.current = () => {
      if (reducedMotion.matches) draw(performance.now())
    }
    start()
    window.addEventListener("scroll", wake, { passive: true })
    railVisible.addEventListener("change", start)
    reducedMotion.addEventListener("change", start)
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener("scroll", wake)
      railVisible.removeEventListener("change", start)
      reducedMotion.removeEventListener("change", start)
    }
  }, [])

  useEffect(() => {
    const m = motion.current
    if (m.toRow === index) return
    // start from wherever it is now, so a new hop mid-air doesn't jump
    m.fromRow = m.row
    m.fromLift = m.lift
    m.fromLetter = m.toLetter
    m.toRow = index
    m.toLetter = letter
    m.startedAt = performance.now()
    m.hops++
    redrawRef.current()
  }, [index, letter])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-character={character}
      className="pointer-events-none absolute top-0 -left-2 hidden size-11 xl:block"
    />
  )
}
