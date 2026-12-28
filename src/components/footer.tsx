import { ArcUnderline } from "@/components/arc-underline"
import { links } from "@/components/links"
import { NowPlaying } from "@/components/now-playing"
import { SeatedMan } from "@/components/pixel-man"

const contact = links.filter(({ title }) => ["linkedin", "github", "resume"].includes(title))

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-gray-700 pt-6 text-sm xl:mt-16 xl:flex xl:items-baseline xl:justify-between">
      {/* below xl only, like the song and the links: on wider screens he's on the nav rail */}
      <div className="absolute right-2 bottom-full -mb-2 xl:hidden">
        <SeatedMan />
      </div>

      <div className="flex items-start justify-between gap-6">
        <p className="shrink-0 text-base text-white">
          That&apos;s everything. <br className="sm:hidden" />
          Your turn,{" "}
          <a
            href="mailto:kartiktyagi1201@outlook.com"
            className="tap whitespace-nowrap text-purple-400 transition-colors duration-200 hover:text-purple-300"
          >
            let&apos;s talk
            <ArcUnderline />
          </a>
        </p>
        <NowPlaying />
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-4 sm:mt-4 xl:mt-0">
        <div className="flex gap-3.5 sm:gap-5 xl:hidden">
          {contact.map(({ title, href }) => (
            <a key={title} href={href} className="tap text-gray-400 duration-200 hover:text-purple-500">
              {title}
            </a>
          ))}
        </div>
        <p className="text-xs whitespace-nowrap text-gray-500">
          &copy; {new Date().getFullYear()} Kartik Tyagi
        </p>
      </div>
    </footer>
  )
}
