// MediumMinds blog posts. Practical, general guidance; no client names, prices or statistics are claimed.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; text: string };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: CategoryId;
  date: string; // ISO yyyy-mm-dd
  readMinutes: number;
  /** Related service on /services/ (slug), shown as a call-to-action at the end of the post. */
  relatedService?: { slug: string; title: string };
  body: Block[];
}

export type CategoryId = "ai-automation" | "web-software" | "careers-skills";

export const CATEGORIES: { id: CategoryId; label: string; icon: string; blurb: string }[] = [
  { id: "ai-automation", label: "AI & Automation", icon: "fa-wand-magic-sparkles", blurb: "Using AI and automation safely in real businesses." },
  { id: "web-software", label: "Web & Software", icon: "fa-laptop-code", blurb: "Building, running and protecting digital products." },
  { id: "careers-skills", label: "Careers & Skills", icon: "fa-seedling", blurb: "Growing as a student and tech professional." },
];

export const POSTS: Post[] = [
  {
    slug: "generative-ai-at-work-five-safe-first-steps",
    title: "Generative AI at Work: Five Safe First Steps for Your Team",
    excerpt: "Start using AI assistants for real work without leaking data or trusting answers blindly — a practical starting plan for small teams.",
    category: "ai-automation",
    date: "2026-12-01",
    readMinutes: 5,
    relatedService: { slug: "ai-data-solutions", title: "AI & Data Solutions" },
    body: [
      { type: "p", text: "Most teams don't need a big AI strategy to get value from generative AI. They need a few clear rules and one or two well-chosen tasks. These five steps help you start quickly while keeping customer data and your reputation safe." },
      { type: "h2", text: "1. Pick boring, repetitive tasks first" },
      { type: "p", text: "Good first candidates are drafting emails, summarising long documents, turning meeting notes into action lists and writing first drafts of social posts. These tasks are easy to check, and a mistake costs little." },
      { type: "h2", text: "2. Write down what must never be pasted into AI tools" },
      { type: "p", text: "Agree on a short list everyone understands: passwords and API keys, customer ID numbers, bank details, private contracts and unreleased financial figures. If a task needs that data, it needs an approved, private setup rather than a public chatbot." },
      { type: "h2", text: "3. Keep a human responsible for every output" },
      { type: "p", text: "AI tools can sound confident and still be wrong. Make it a rule that whoever sends or publishes AI-assisted work has read and checked it, especially names, numbers, dates and anything legal or medical." },
      { type: "h2", text: "4. Save the prompts that work" },
      { type: "p", text: "When someone finds a prompt that produces good results, save it in a shared document with an example of the output. A small prompt library turns individual experiments into a repeatable team process." },
      { type: "h2", text: "5. Measure one thing" },
      { type: "p", text: "Choose a single, simple measure, such as time spent on weekly reports or how fast customer emails get a first reply. Check it after a month. If it improved, expand to the next task; if not, adjust or stop." },
      { type: "tip", text: "When AI needs to work with your own documents or customer data, consider a private setup — for example an assistant that only answers from your approved content and runs on infrastructure you control." },
    ],
  },
  {
    slug: "automate-customer-replies-without-losing-the-human-touch",
    title: "Automate Customer Replies Without Losing the Human Touch",
    excerpt: "Chatbots and auto-replies can answer the same ten questions all day. Here's how to automate the routine while keeping people for what matters.",
    category: "ai-automation",
    date: "2026-11-24",
    readMinutes: 4,
    relatedService: { slug: "software-development", title: "Software Development" },
    body: [
      { type: "p", text: "Look at your inbox, WhatsApp or website messages for a week and you'll usually find the same questions again and again: opening hours, prices of standard items, delivery areas, how to book. Automating those answers frees your team for the conversations that actually need a person." },
      { type: "h2", text: "Start with a list of real questions" },
      { type: "p", text: "Copy twenty to thirty real customer questions into a sheet and group them. The biggest groups are your automation candidates. Write one clear, approved answer for each group before choosing any tool." },
      { type: "h2", text: "Always offer a way to reach a person" },
      { type: "p", text: "Every automated reply should end with an easy next step: a phone number, a contact form or a \"talk to our team\" option. Customers accept automation when they never feel trapped by it." },
      { type: "h2", text: "Answer only from approved information" },
      { type: "p", text: "Whether you use simple saved replies or an AI assistant, it should answer only from information you have approved — your website, price list or policies — and say \"I don't know\" instead of guessing." },
      { type: "h2", text: "Review conversations every week" },
      { type: "ul", items: ["Which questions did the automation fail to answer?", "Where did customers ask for a human?", "Which answers are now out of date?"] },
      { type: "p", text: "Fix the top issue each week. Small, regular improvements matter more than a perfect launch." },
    ],
  },
  {
    slug: "website-or-mobile-app-which-should-your-business-build-first",
    title: "Website or Mobile App: Which Should Your Business Build First?",
    excerpt: "Both can grow your business, but they solve different problems. A simple way to decide where to invest first.",
    category: "web-software",
    date: "2026-11-17",
    readMinutes: 5,
    relatedService: { slug: "mobile-app-development", title: "Mobile App Development" },
    body: [
      { type: "p", text: "\"Should we build an app?\" is one of the most common questions small businesses ask. The honest answer depends on what your customers need to do and how often they come back." },
      { type: "h2", text: "Start with a website when…" },
      { type: "ul", items: ["People need to find you on Google and learn what you offer.", "Most visitors come once or occasionally (enquiries, bookings, catalogues).", "You want the fastest, lowest-maintenance way to be online.", "You need to share links on social media, WhatsApp and ads."] },
      { type: "h2", text: "Consider an app when…" },
      { type: "ul", items: ["Customers use your service often — daily or weekly.", "You need phone features such as notifications, camera, location or offline use.", "You already have loyal users asking for a faster, more personal experience."] },
      { type: "h2", text: "The middle path: a mobile-friendly web app" },
      { type: "p", text: "A well-built responsive website can feel close to an app: customers can log in, order, track and pay from their phone browser, and you maintain one product instead of three. Many businesses start here and add native apps once usage proves the need." },
      { type: "h2", text: "Questions to answer before you decide" },
      { type: "ol", items: ["What is the single most important action a customer should take?", "How often will a typical customer come back?", "Who will keep the content and features up to date?", "What will success look like after six months?"] },
      { type: "tip", text: "Whatever you choose, plan for updates. A product that isn't maintained loses trust faster than one that was never launched." },
    ],
  },
  {
    slug: "simple-backup-plan-for-small-businesses-3-2-1",
    title: "A Simple Backup Plan for Small Businesses: The 3-2-1 Rule",
    excerpt: "Hardware fails, phones get stolen and ransomware happens. A backup routine any small office can follow.",
    category: "web-software",
    date: "2026-11-10",
    readMinutes: 4,
    relatedService: { slug: "data-security-services", title: "Data Security Services" },
    body: [
      { type: "p", text: "Most businesses only think about backups after losing something important — accounts, customer records or years of photos and documents. The 3-2-1 rule is a simple, widely used way to make sure one failure never wipes you out." },
      { type: "h2", text: "What 3-2-1 means" },
      { type: "ul", items: ["3 copies of your important data (the original plus two backups).", "2 different types of storage, such as a computer and an external drive or a cloud service.", "1 copy kept off-site, so fire, theft or flooding at the office can't destroy everything."] },
      { type: "h2", text: "Decide what actually matters" },
      { type: "p", text: "List the data you could not work without: accounting files, customer and supplier records, contracts, your website files and database, and email. Back these up first and most often." },
      { type: "h2", text: "Automate it" },
      { type: "p", text: "Backups that depend on someone remembering will eventually be forgotten. Schedule them to run automatically, daily for data that changes often and weekly for the rest." },
      { type: "h2", text: "Test a restore" },
      { type: "p", text: "A backup you have never restored is only a hope. Every few months, restore a few files to a different folder and check that they open correctly." },
      { type: "tip", text: "Keep at least one backup that ransomware can't reach — for example an offline drive, or cloud storage with version history that can't be overwritten." },
    ],
  },
  {
    slug: "student-to-developer-portfolio-that-gets-internship-calls",
    title: "From Student to Developer: A Portfolio That Gets Internship Calls",
    excerpt: "Certificates help, but projects get interviews. How to build a small portfolio that shows what you can really do.",
    category: "careers-skills",
    date: "2026-11-03",
    readMinutes: 5,
    relatedService: { slug: "launching-space", title: "Launching Space" },
    body: [
      { type: "p", text: "Recruiters and team leads look at many CVs with the same courses and certificates. What makes them call you is evidence that you can build something that works. A focused portfolio does that better than a long list of skills." },
      { type: "h2", text: "Build three projects, not thirty" },
      { type: "p", text: "Pick three projects that solve a real problem, ideally for someone you know: a booking page for a local business, an inventory tracker for a shop, or a small tool that automates a task at your university. Finished and useful beats big and abandoned." },
      { type: "h2", text: "Show your thinking" },
      { type: "p", text: "For each project, write a short README: the problem, who it is for, the main features, what you would improve next, and how to run it. This shows you can communicate — a skill every team needs." },
      { type: "h2", text: "Make it easy to check" },
      { type: "ul", items: ["Put the code on GitHub with clear commit messages.", "Deploy a live demo when possible and link it at the top.", "Add two or three screenshots.", "Keep your profile photo, bio and contact details professional and up to date."] },
      { type: "h2", text: "Learn in public" },
      { type: "p", text: "Share short posts about what you are learning and building. It builds your network and gives interviewers more to talk to you about." },
      { type: "tip", text: "Internship programmes value consistency. A steady record of small, finished work often says more than one impressive project." },
    ],
  },
  {
    slug: "high-demand-tech-skills-where-to-start",
    title: "High-Demand Tech Skills: How to Choose Where to Start",
    excerpt: "Web development, data, cloud, cybersecurity or AI? A practical way to choose a path and stick with it.",
    category: "careers-skills",
    date: "2026-10-27",
    readMinutes: 4,
    relatedService: { slug: "high-tech-trainings", title: "High Tech Trainings" },
    body: [
      { type: "p", text: "There are more tech courses than anyone could finish, and jumping between them is the most common reason learners stall. Choosing a direction — even a temporary one — matters more than choosing the perfect one." },
      { type: "h2", text: "Match the path to what you enjoy" },
      { type: "ul", items: ["Web & mobile development — you like building things people can see and use.", "Data & AI — you enjoy finding patterns, numbers and experiments.", "Cloud & DevOps — you like systems, automation and keeping things running.", "Cybersecurity — you enjoy puzzles, rules and thinking like an attacker.", "Digital marketing — you like people, content and measuring growth."] },
      { type: "h2", text: "Commit to 90 days" },
      { type: "p", text: "Give one path three months. Learn the basics in the first month, build a small project in the second, and improve it and share it in the third. At the end you'll know whether to go deeper or switch — with a project to show either way." },
      { type: "h2", text: "Learn the foundations that transfer" },
      { type: "p", text: "Whatever you choose, a few skills pay off everywhere: using Git, writing clearly, basic networking and security habits, and breaking big problems into small steps." },
      { type: "h2", text: "Find people to learn with" },
      { type: "p", text: "Mentors, study groups and structured training programmes keep you accountable and give you feedback that self-study can't." },
    ],
  },
];

export const postHref = (slug: string) => `/blog/${slug}/`;

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const postsByDate = () => [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
