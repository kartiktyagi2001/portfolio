"use client"

import { useState } from "react"
import { Heading, Man, moments } from "./shared"

// 3. only big headlines, open the one you're curious about
export function Headlines() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <Heading />
      <ol className="mt-14">
        {moments.map((m, i) => {
          const isOpen = open === i
          return (
            <li key={m.title}>
              <h2>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`moment-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className={`group relative cursor-pointer py-2 text-left text-2xl leading-tight font-semibold tracking-tight transition-colors duration-300 sm:text-5xl ${
                    isOpen ? "text-white" : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {m.title}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-1 bottom-0 h-1.5 origin-left rounded-t-[50%_100%] border-t-2 border-purple-500 transition-transform duration-500 ease-out ${isOpen ? "scale-x-100" : "scale-x-0"}`}
                  />
                </button>
              </h2>
              <div
                id={`moment-${i}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <div className="flex items-end gap-4 pt-6 pb-8">
                    <span key={`${isOpen}`} className={`shrink-0 self-start pt-1 ${isOpen ? "man-hop" : ""}`}>
                      <Man size={3} />
                    </span>
                    <p className="max-w-xl text-gray-300 sm:text-lg">{m.body}</p>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
