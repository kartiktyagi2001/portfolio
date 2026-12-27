import Link from "next/link"
import { ArcUnderline } from "@/components/arc-underline"

const links = [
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
      <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
        <span className="text-accent mr-2">
          <span className="text-purple-500">*</span>
        </span>{" "}
        Links
      </h2>
      <div className="flex flex-wrap gap-4 text-sm">
        {links.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            className="relative text-gray-400 duration-200 hover:text-purple-500"
          >
            {link.title}
            {link.title === "a must read" && <ArcUnderline />}
          </Link>
        ))}
      </div>
    </section>
  )
}
