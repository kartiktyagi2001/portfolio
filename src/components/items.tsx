export const experienceItems = [
  {
    title: "Software Engineer",
    role: "Schnell Technocraft · Jan 2026 – Present",
    description: "Full-stack engineer (backend-heavy) leading development on a platform digitizing government records via third-party OCR integration.",
    href: "",
  },
  {
    title: "Graduate Engineer Trainee",
    role: "Schnell Technocraft · Oct – Dec 2025",
    description: "Led backend development for the same OCR-based government document digitization platform.",
    href: "",
  },
]

// the home page shows the first FEATURED_PROJECTS, /projects shows all of them
export const FEATURED_PROJECTS = 4

export const projectItems = [
  {
    title: "Samik",
    role: "ongoing project",
    description: "An integration layer that combines multiple APIs into one endpoint with a single normalized response.",
    href: "https://samik.kartik.pro",
    github: "https://github.com/kartiktyagi2001/samik",
    story: "This started in September 2025 as Data Forge. I wanted to call a bunch of APIs together and get one tidy response, instead of five different opinions on what JSON should look like. You put your APIs in a group and run it, and Samik merges what comes back and tells you how each one did. It's still ongoing, with caching and rate limiting next.",
    learned: "One API failing shouldn't take the rest down with it.",
    tech: ["TypeScript", "Next.js", "Express", "PostgreSQL", "Prisma", "Tailwind CSS"],
  },
  {
    title: "Hadron Electronics Portfolio",
    description: "A website showcasing their products and services.",
    href: "https://hadron.kartik.pro",
    github: "https://github.com/kartiktyagi2001/hadron",
    story: "A website for Hadron Electronics, who make battery management systems. It covers their products, their story and how to reach them, with a few animated circuits, because it's an electronics company. It's live on their own domain.",
    learned: "A small catalogue doesn't need a database. Theirs fits in one JSON file, and updating a product is a small edit.",
    tech: ["TypeScript", "React", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "idk",
    description: "A stateless password manager that derives your passwords from a master key and never stores them.",
    href: "https://idk.kartik.pro",
    github: "https://github.com/kartiktyagi2001/IDKPass",
    story: "Password managers remember your passwords. I wanted to see if one could work without remembering anything. You give idk a site name and a master key, and it works out the same password every time, right in your browser. It's an experiment in keeping no data at all. Ask it what your passwords are and the name is the answer.",
    learned: "Same input, same password is a neat trick, until you need to change just one of them.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    title: "ArcAuth",
    description: "A shared login service for my projects, with Google and GitHub sign-in.",
    href: "https://github.com/kartiktyagi2001/ArcAuth",
    github: "https://github.com/kartiktyagi2001/ArcAuth",
    story: "I had more than one project that needed a login, and didn't want to write it again each time. ArcAuth handles signing in with Google or GitHub, then hands the app a token of its own. I built it with Samik in mind, with room to plug in other apps later.",
    learned: "OAuth is mostly redirects, and every one of them has to match exactly.",
    tech: ["TypeScript", "Next.js", "Express", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "Podium",
    description: "An open-source publishing platform for writing and reading stories.",
    href: "https://podium.kartik.pro",
    github: "https://github.com/kartiktyagi2001/Podium",
    story: "I wanted a quiet place to write about what I was learning, without the clutter of most publishing sites, so I built one. You write in markdown, publish, and people read without distractions. It's open source, and a couple of other people have sent in features like markdown support and notifications.",
    learned: "Sharing the same Zod schemas between frontend and backend saves a lot of arguing with yourself.",
    tech: ["TypeScript", "React", "Hono", "PostgreSQL", "Prisma", "Tailwind CSS"],
  },
  {
    title: "CSV 2 JSON",
    description: "A client-side converter that turns CSV into JSON.",
    href: "https://csv2json.kartik.pro",
    github: "https://github.com/kartiktyagi2001/CSV-2-JSON",
    story: "The smallest quest here. Paste or upload a CSV and get JSON, or go the other way. It all happens in the browser, so your file doesn't go anywhere.",
    learned: "CSV looks like the easiest format in the world, right up to the first quoted comma.",
    tech: ["TypeScript", "React", "Tailwind CSS"],
  },
  {
    title: "Thinky AI",
    description: "An AI companion app for quick answers.",
    href: "https://thinkyai.vercel.app",
    github: "https://github.com/kartiktyagi2001/thinky",
    story: "An AI companion with three moods: a stoic philosopher, a senior developer and a caring friend. It started on OpenAI and moved to Gemini early on. I took it from nothing to a working MVP in about a week in July 2025.",
    learned: "Calling the model is the easy part. Most of the work is everything around it.",
    tech: ["TypeScript", "React", "Hono", "PostgreSQL", "Prisma", "Tailwind CSS"],
  },
]

export const blogItems = [
  {
    title: "Embracing Minimalism in Web Development",
    href: "https://podium.kartik.pro/blog/9ebe19aa-d27d-4f7d-aa8f-9abe36fadb82",
  },
  {
    title: "The Day I Gave Career Advice to a Pigeon",
    href: "https://podium.kartik.pro/blog/6c71bedd-005a-42ea-918f-835623e6bbba",
  },
  {
    title: "Why Zod Is My Favourite Validation Library",
    href: "https://podium.kartik.pro/blog/f1b74c1d-b0b2-4b45-9cf9-5d7d0a31bc59",
  },
]

export const ideas = [
  {
    title: "A Web Monitoring Tool",
    description: "A comprehensive web monitoring tool that tracks uptime, TTFB, and performance metrics ensuring reliability.",
    href: "",
  },
  {
    title: "Readme and Git Commit Writer",
    description: "A tool that automatically writes your commits and creates your README.md file by analyzing your codebase and changes applied to it.",
    href: "",
  },
  {
    title: "An Agentic Job Application System",
    description: "An agentic system that parses uploaded resumes to extract skills, experience and project depth, discovers matching jobs across major boards, and pre-fills tailored applications and cover letters, leaving the final submission to the user for review.",
    href: "",
  },
  {
    title: "An AI Assistant",
    description: "Assistant that integrates with Google Calendar, Keep, and Gmail to manage schedules, notes, and emails.",
    href: "",
  },
]
