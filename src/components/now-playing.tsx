"use client"

import { useEffect, useState } from "react"
import { songs } from "@/components/items"

// each song is in here as many times as its weight
const playlist = songs.flatMap((song) => Array<typeof song>(song.weight ?? 1).fill(song))

// a random song from the playlist each time the page loads
export function NowPlaying() {
  const [song, setSong] = useState(songs[0])

  useEffect(() => {
    setSong(playlist[Math.floor(Math.random() * playlist.length)])
  }, [])

  return (
    <p className="max-w-[45%] text-right text-balance text-gray-400 xl:hidden">
      <span className="sr-only">Listening to </span>
      <span aria-hidden="true" className="mr-1.5 text-purple-400">♪</span>
      {song.title}
      <span className="block text-xs leading-5 text-gray-500">{song.artist}</span>
    </p>
  )
}
