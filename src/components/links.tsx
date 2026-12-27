import Link from "next/link"
import { ArcUnderline } from "@/components/arc-underline"
import { Heading } from "@/components/heading"

export const links = [
  { title: "email", href: "mailto:kartiktyagi1201@outlook.com" },
  { title: "linkedin", href: "https://www.linkedin.com/in/arcbit" },
  { title: "github", href: "https://github.com/kartiktyagi2001" },
  { title: "x.com", href: "https://x.com/arcbitbit" },
  { title: "resume", href: "/resume.pdf" },
  { title: "a must read", href: "https://grugbrain.dev/"},
]

export function Links() {
  return (
    <section className="animate-fade-in-up">
      <Heading className="mb-6">Links</Heading>
      <div className="flex flex-wrap gap-4 text-sm max-sm:gap-x-3.5 max-sm:gap-y-5">
        {links.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            className="tap text-gray-400 duration-200 hover:text-purple-500"
          >
            {link.title}
            {link.title === "a must read" && <ArcUnderline />}
          </Link>
        ))}
      </div>
    </section>
  )
}
