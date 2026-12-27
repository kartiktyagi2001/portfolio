import { Header } from "@/components/header";
import { blogItems, experienceItems, FEATURED_PROJECTS, ideas, projectItems } from "@/components/items";
import { Links } from "@/components/links";
import { List } from "@/components/list";
import { Navbar } from "@/components/navbar";
import { TechStack } from "@/components/stack";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home">
          <Header />
          <Links />
          <TechStack />
        </section>

        <section id="work" className="mt-16">
          <List
            title="Work"
            items={experienceItems}
            more={{ label: "My contributions and impact →", href: "/work", underline: true }}
          />
        </section>

        <section id="projects" className="mt-16">
          <List
            title="Side quests"
            items={projectItems.slice(0, FEATURED_PROJECTS)}
            more={{
              label: `+ ${projectItems.length - FEATURED_PROJECTS} smaller quests`,
              href: "/projects",
            }}
          />
        </section>

        <section id="blogs" className="mt-16">
          <List title="Rambles" items={blogItems} />
        </section>

        <section id="ideas" className="mt-16">
          <List
            title="Brewing"
            about="This section highlights concepts I'm currently thinking through or prototyping."
            items={ideas}
          />
        </section>
      </main>

      <footer className="flex justify-center text-sm items-center p-0.5 bg-[#0c0c0c] rounded-md mt-8">
        &copy; {new Date().getFullYear()} | Crafted by Kartik Tyagi
      </footer>
    </>
  )
}
