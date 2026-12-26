import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { projectItems } from "@/components/items"

export const metadata: Metadata = {
  title: "Side quests | Kartik Tyagi",
  description: "Every side project, how it started and what I learned.",
}

function ProjectLink({ href, label, project }: { href: string; label: string; project: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project}, ${label}`}
      className="inline-flex items-center gap-1 text-gray-400 transition-colors duration-200 hover:text-purple-400"
    >
      {label}
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  )
}

export default function Projects() {
  return (
    <main>
      <Link
        href="/#projects"
        className="text-sm text-gray-400 transition-colors duration-200 hover:text-purple-400"
      >
        ← back
      </Link>

      <h1 className="mt-12 flex items-center text-2xl font-bold text-white">
        <span className="mr-2 text-purple-500">*</span> Side quests
      </h1>

      <div className="mt-10 space-y-14">
        {projectItems.map((project) => (
          <article key={project.title}>
            <h2 className="mb-2 text-xl font-semibold text-white">{project.title}</h2>
            <div className="space-y-3 text-gray-300">
              <p>{project.story}</p>
              <p>
                <span className="text-gray-400">Learned:</span> {project.learned}
              </p>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech} className="rounded border border-gray-700 px-2 py-0.5 text-xs text-gray-400">
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-5 text-sm">
              {project.href !== project.github && (
                <ProjectLink href={project.href} label="live" project={project.title} />
              )}
              <ProjectLink href={project.github} label="github" project={project.title} />
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
