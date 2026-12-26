import Image from "next/image"
import { Bot, ScanText, type LucideIcon } from "lucide-react"

// give each tool either a logo from /public/logos or a lucide icon
const stack: { title: string; logo?: string; icon?: LucideIcon }[] = [
  { title: "Python", logo: "/logos/python.svg" },
  { title: "TypeScript", logo: "/logos/typescript.svg" },
  { title: "C++", logo: "/logos/cpp.svg" },
  { title: "FastAPI", logo: "/logos/fastapi.svg" },
  { title: "Node.js", logo: "/logos/nodejs.svg" },
  { title: "React", logo: "/logos/react.svg" },
  { title: "PostgreSQL", logo: "/logos/pgsql.svg" },
  { title: "Azure", logo: "/logos/azure.svg" },
  { title: "OCR & Document AI", icon: ScanText },
  { title: "AI agents", icon: Bot },
]

export function TechStack() {
  return (
    <section className="animate-fade-in-up mt-12">
      <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
        <span className="text-purple-500 mr-2">*</span> Tech Stack
      </h2>
      <ul className="flex flex-wrap gap-3 text-sm">
        {stack.map(({ title, logo, icon: Icon }) => (
          <li
            key={title}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-gray-700 text-gray-300 transition duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:text-purple-400 motion-reduce:hover:translate-y-0"
          >
            {logo && <Image src={logo} alt="" width={18} height={18} className="size-4.5 object-contain" />}
            {Icon && <Icon aria-hidden="true" className="size-4.5 text-purple-400" strokeWidth={1.75} />}
            {title}
          </li>
        ))}
      </ul>
    </section>
  )
}
