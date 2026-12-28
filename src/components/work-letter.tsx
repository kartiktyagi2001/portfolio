"use client"

import { useId, useState } from "react"
import type { Moment } from "@/components/items"
import { PixelMan } from "@/components/pixel-man"

// a short letter; the pixel man explains whichever underlined words you point at
export function WorkLetter({ letter, moments }: { letter: string[]; moments: Moment[] }) {
  const [active, setActive] = useState(moments[0].id)
  const noteId = useId()

  const phrase = (words: string, id: string) => {
    const isActive = id === active
    const show = () => setActive(id)
    return (
      <button
        key={id}
        type="button"
        aria-describedby={noteId}
        onMouseEnter={show}
        onFocus={show}
        onClick={show}
        className={`relative inline-block scroll-mb-44 cursor-pointer whitespace-nowrap transition-colors duration-200 ${isActive ? "text-purple-300" : "text-white"}`}
      >
        {words}
        <span
          aria-hidden="true"
          className={`absolute inset-x-1 bottom-[0.22em] h-1 rounded-t-[50%_100%] transition-colors duration-200 ${isActive ? "border-t-2 border-purple-400" : "border-t border-purple-500/70"}`}
        />
      </button>
    )
  }

  // "text [words](id) text" splits into text, words, id, text...
  const render = (paragraph: string) => {
    const parts = paragraph.split(/\[(.+?)\]\((.+?)\)/)
    return parts.map((part, i) => (i % 3 === 0 ? part : i % 3 === 1 ? phrase(part, parts[i + 1]) : null))
  }

  return (
    <>
      <div className="mt-14 max-w-3xl space-y-9 text-[1.6rem] leading-[1.8] tracking-tight text-pretty text-gray-400 short:mt-10 short:space-y-7 short:text-[1.35rem] short:leading-[1.8]">
        {letter.map((paragraph) => (
          <p key={paragraph}>{render(paragraph)}</p>
        ))}
      </div>
      {/* stays in view, the letter fades out underneath it */}
      <div className="sticky bottom-0 mt-12 flex min-h-32 items-center gap-5 bg-(--background) py-5 before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-12 before:bg-linear-to-t before:from-(--background) before:to-transparent short:min-h-28 short:py-4">
        <span key={active} className="shrink-0 motion-safe:animate-hop">
          <PixelMan pixel={3} />
        </span>
        <p id={noteId} aria-live="polite" className="max-w-xl text-gray-300">
          <span key={active} className="block text-pretty motion-safe:animate-note">
            {moments.find((moment) => moment.id === active)?.body}
          </span>
        </p>
      </div>
    </>
  )
}
