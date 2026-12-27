import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ArcUnderline } from "@/components/arc-underline"

export type Item = {
  title: string
  href: string
  role?: string
  period?: string
  description?: string
}

type ListProps = {
  title: string
  items: Item[]
  about?: string
  more?: { label: string; href: string; underline?: boolean }
}

function ItemContent({ item }: { item: Item }) {
  return (
    <>
      <h3 className="text-xl font-semibold mb-1 text-white group-hover:text-purple-500 transition-colors duration-200">
        {item.title}
        {item.href && (
          <ArrowUpRight
            aria-hidden="true"
            className="ml-1 inline size-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-has-focus-visible:opacity-100"
          />
        )}
      </h3>
      {(item.role || item.period) && (
        <p className="text-sm text-gray-400 mb-2">
          {item.role} {item.period && `(${item.period})`}
        </p>
      )}
      {item.description && <p className="text-gray-300">{item.description}</p>}
    </>
  )
}

export function List({ title, items, about, more }: ListProps) {
  return (
    <section className="mb-16 animate-fade-in-up">
      <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
        <span className="text-purple-500 mr-2">*</span> {title}
      </h2>
      {about && <span className="text-gray-500">{about}</span>}
      <div className="space-y-8 mt-8">
        {items.map((item) => (
          <div key={item.title} className="group p-1 rounded-md">
            {item.href ? (
              <Link href={item.href} target="_blank" rel="noopener noreferrer">
                <ItemContent item={item} />
              </Link>
            ) : (
              <ItemContent item={item} />
            )}
          </div>
        ))}
      </div>
      {more && (
        <Link
          href={more.href}
          className="relative mt-8 ml-1 inline-block text-sm text-gray-400 transition-colors duration-200 hover:text-purple-400"
        >
          {more.label}
          {more.underline && <ArcUnderline />}
        </Link>
      )}
    </section>
  )
}
