export type Moment = { id: string; title: string; body: string }

// one entry per company, newest first: home shows the summary, /work shows the letter and the moments
export const experienceItems = [
  {
    title: "Schnell Technocraft",
    role: "Software Engineer · Oct 2025 – Present",
    description: "Leading end-to-end development across a government digitization, a hospitality and an agentic finance software.",
    href: "https://schnelltechnocraft.com/",
    intro: "A generalist at Schnell Technocraft, since October 2025.",
    // laptops: a letter. [words](id) underlines the words and shows the moment with that id
    letter: [
      "I start with a problem and take it [from scratch to production](lead), then stick around to look after it. My first one here began as an empty folder, and ended up [taking government records off paper](paper).",
      "Then I [taught a tool to need AI less](learns), which is a funny thing to be proud of these days. It does [in 12 minutes](faster) what used to take it 40, and the [tiny server](server) it lives on is still standing.",
      "Along the way I [helped a few cafes plan tomorrow](cafes), and learned plenty from [someone trying to break my login](security). Right now I'm [teaching agents to read email](agents), so nobody has to upload a thing.",
      "Emerging Star in 2025. Emerging Star in 2026. Any day now >ᴗ<",
    ],
    // phones and tablets: every moment along a line. The first one is open by default in the letter
    moments: [
      {
        id: "lead",
        title: "From scratch to production",
        body: "First engineer on one tool, only engineer on another. Requirements, backend, frontend, CI/CD and cloud, start to finish.",
      },
      {
        id: "paper",
        title: "Took government records off paper",
        body: "An OCR pipeline, fed from the app or straight from office scanners. It knows which is which, and retries failed jobs on its own.",
      },
      {
        id: "learns",
        title: "Taught a tool to need AI less",
        body: "It fingerprints a scanned document, builds a template and checks it against the LLM until the two agree. After that, it reads that kind on its own.",
      },
      {
        id: "faster",
        title: "Cut a 40-minute job to 12",
        body: "My first version took 40 minutes for 220 documents, long files and blurry scans included. Now it's 12 at most, because the LLM only sees the parts that need it, and only occasionally. By hand, it's 8+ hours on a good day.",
      },
      {
        id: "server",
        title: "Kept a tiny server standing",
        body: "Big uploads used to knock it over. Now there's a job queue and rate limiting, and everyone waits their turn, some VIPs are allowed to break queue tho, iykyk ;)",
      },
      {
        id: "cafes",
        title: "Helped cafes plan tomorrow",
        body: "A forecasting engine that decides how much to bake from weather, holidays, events and past sales. A shopping list that gets someone to the store before the milk runs out. Plus the mobile web app and the backend behind it all.",
      },
      {
        id: "security",
        title: "Let someone try to break it",
        body: "Azure AD sign-in and role-based access, put through a penetration test. I fixed what it found, and I build with it in mind now.",
      },
      {
        id: "agents",
        title: "Teaching agents to read email",
        body: "What I'm building now. Documents arrive by email, and an agent works out who sent them, what they are and where they belong.",
      },
      {
        id: "award",
        title: "Emerging Star, twice",
        body: "2025 and 2026. Any day now.",
      },
    ],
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

// what's playing in the footer man's headphones, one picked at random per page load;
// weight 3 comes up three times as often as the rest
export const songs: { title: string; artist: string; weight?: number }[] = [
  { title: "Closer", artist: "The Chainsmokers", weight: 4 },
  { title: "Perfect", artist: "One Direction", weight: 2 },
  { title: "Pandora", artist: "Wisp" },
  { title: "All We Know", artist: "The Chainsmokers" },
  { title: "Night Changes", artist: "One Direction" },
  { title: "Maruti", artist: "Dhanda Nyoliwala" },
  { title: "Aathma Raama", artist: "Brodha V" },
  { title: "Sunflower", artist: "Post Malone, Swae Lee" },
  { title: "Theme of Parshuram", artist: "Armonian" },
  { title: "Raghupati Raghava Rajaram", artist: "Armonian" },
  { title: "Jhoom", artist: "Ali Zafar" },
  { title: "Slap bass with neon strings", artist: "Charles Berthoud" },
]
