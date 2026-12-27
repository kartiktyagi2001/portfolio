"use client"

import { useEffect, useState } from "react"
import { RailCharacter } from "@/components/rail-character"

// id matches the section in page.tsx; label is only what's shown
const sections = [
  { id: "home", key: "h", label: "hello" },
  { id: "work", key: "w", label: "work" },
  { id: "projects", key: "s", label: "side quests" },
  { id: "blogs", key: "r", label: "rambles" },
  { id: "ideas", key: "b", label: "brewing" },
]

export function Navbar() {
  const [active, setActive] = useState("home")

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (
        event.ctrlKey || event.metaKey || event.altKey ||
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) return

      const section = sections.find(({ key }) => key === event.key.toLowerCase())
      if (section) {
        document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" })
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [])

  useEffect(() => {
    const updateActive = () => {
      const { scrollHeight } = document.documentElement
      const atBottom =
        window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2

      // the last section may be too short to ever reach the line, so the page end counts as it
      let current = sections[atBottom ? sections.length - 1 : 0].id
      if (!atBottom) {
        const line = window.innerHeight / 3
        for (const { id } of sections) {
          const top = document.getElementById(id)?.getBoundingClientRect().top
          if (top !== undefined && top <= line) current = id
        }
      }
      setActive(current)
    }

    updateActive()
    window.addEventListener("scroll", updateActive, { passive: true })
    window.addEventListener("resize", updateActive)
    return () => {
      window.removeEventListener("scroll", updateActive)
      window.removeEventListener("resize", updateActive)
    }
  }, [])

  const activeIndex = sections.findIndex(({ id }) => id === active)

  return (
    <nav
      aria-label="Sections"
      className="text-sm max-xl:sticky max-xl:top-0 max-xl:z-20 max-xl:-mt-3 max-xl:mb-9 max-xl:bg-(--background) max-xl:after:pointer-events-none max-xl:after:absolute max-xl:after:inset-x-0 max-xl:after:top-full max-xl:after:h-5 max-xl:after:bg-linear-to-b max-xl:after:from-(--background) max-xl:after:to-transparent xl:fixed xl:top-1/2 xl:left-10 xl:-translate-y-1/2"
    >
      <ul className="flex max-sm:justify-between sm:gap-x-5 xl:flex-col xl:gap-0">
        {sections.map(({ id, key, label }) => {
          const isActive = active === id
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                aria-keyshortcuts={key}
                className={`group flex items-center whitespace-nowrap transition-colors duration-200 hover:text-purple-400 max-xl:py-3 xl:h-9 ${
                  isActive ? "text-white" : "text-gray-500"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mr-3 hidden h-px w-7 origin-left transition duration-300 ease-out motion-reduce:transition-none xl:block ${
                    isActive ? "bg-purple-400" : "scale-x-50 bg-gray-600 group-hover:scale-x-100"
                  }`}
                />
                <span aria-hidden="true" className="hidden w-7 xl:inline-block">[{key}]</span>
                {label}
              </a>
            </li>
          )
        })}
      </ul>
      <RailCharacter index={activeIndex} letter={sections[activeIndex].key} />
    </nav>
  )
}
