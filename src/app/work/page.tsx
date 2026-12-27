import type { Metadata } from "next"
import { BackLink } from "@/components/back-link"
import { experienceItems } from "@/components/items"
import { WorkLetter } from "@/components/work-letter"
import { WorkThread } from "@/components/work-thread"

export const metadata: Metadata = {
  title: "Work | Kartik Tyagi",
  description: "What I've built at work, and what came of it.",
}

export default function Work() {
  return (
    <main>
      <BackLink href="/#work" />

      <h1 className="mt-12 flex items-center text-2xl font-bold text-white xl:mt-0">
        <span className="mr-2 text-purple-500">*</span> Work
      </h1>

      {experienceItems.map((company) => (
        <section key={company.title} className="mt-3">
          <p className="text-gray-400">{company.intro}</p>
          <div className="hidden laptop:block">
            <WorkLetter letter={company.letter} moments={company.moments} />
          </div>
          <div className="laptop:hidden">
            <WorkThread moments={company.moments} />
          </div>
        </section>
      ))}
    </main>
  )
}
