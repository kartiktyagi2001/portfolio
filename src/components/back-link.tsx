"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

// for detail pages: sits where the home nav is on wide screens, at the top of the page on smaller ones
export function BackLink({ href }: { href: string }) {
  const router = useRouter()

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === "Escape") router.push(href)
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [router, href])

  return (
    <Link
      href={href}
      aria-keyshortcuts="Escape"
      className="tap group inline-flex items-center text-sm text-gray-400 transition-colors duration-200 hover:text-purple-400 xl:fixed xl:top-1/2 xl:left-10 xl:h-9 xl:-translate-y-1/2"
    >
      <span aria-hidden="true" className="mr-1 xl:hidden">←</span>
      <span
        aria-hidden="true"
        className="mr-3 hidden h-px w-7 origin-left scale-x-50 bg-gray-600 transition duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none xl:block"
      />
      <span aria-hidden="true" className="mr-2.5 hidden xl:inline">[esc]</span>
      back
    </Link>
  )
}
