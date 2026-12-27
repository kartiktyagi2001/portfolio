import type { Metadata } from "next"
import { Trials } from "./trials"

export const metadata: Metadata = { title: "Work trials", robots: { index: false } }

export default function Page() {
  return <Trials />
}
