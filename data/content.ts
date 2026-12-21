export const currentEmployment = {
  company: "Kreative Media AI Labs",
  role: "Software Development Engineer I (SDE-1)",
  period: "Sep 2026–Present",
  location: "Bengaluru, Remote",
};

export const profile = {
  name: "Trishit Bhowmik",
  first: "Trishit",
  role: currentEmployment.role,
  focus: "backend systems, full-stack applications, and AI-powered workflows",
  resume: "/resume",
  resumePdf: "/Trishit_Bhowmik.pdf",
  bio: [
    "I enjoy turning messy ideas into reliable products. Most of my projects start with a question like “how does a judge run code safely?” and end with a working system I can point at.",
    "Off the keyboard I lift, ride motorbikes, dive under the sea, and collect stories worth telling.",
  ],
  location: "Kolkata, India",
  email: "trishit456@gmail.com",
  avatar: "/ProfileImage.png",
  socials: {
    github: "https://github.com/trishit78",
    linkedin: "https://www.linkedin.com/in/trishit-bhowmik/",
    x: "https://x.com/localhost400",
  },
};

export const sections = [
  { id: "work", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "stack", title: "Tech Stack" },
  { id: "about", title: "About" },
  { id: "contact", title: "Contact" },
] as const;

export type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  logo: string;
  summary: string;
  stack: string[];
  link?: string;
};

export const experiences: Experience[] = [
  {
    company: currentEmployment.company,
    role: currentEmployment.role,
    period: currentEmployment.period,
    current: true,
    logo: "/kreatrai.avif",
    summary:
      "Shipping AI product features across the stack, from model integrations and background jobs to the interface people use.",
    stack: ["Model integrations", "Background jobs", "Full-stack development"],
  },
  {
    company: "Roamio",
    role: "Frontend development intern",
    period: "Jul 2024 to Oct 2024",
    logo: "/roamioworld_logo.jpg",
    summary:
      "Built and deployed the core web platform with React, Tailwind CSS and Redux. Integrated the Gemini API for AI trip features and Razorpay for payments.",
    stack: ["React", "Tailwind CSS", "Redux", "Gemini API", "Razorpay"],
    link: "https://drive.google.com/drive/folders/1238LzrJGauB9LqwWhJ0JVJcc5H0EbKn0?usp=sharing",
  },
];

export type FlowStep = { label: string; note: string; parallel?: boolean };
export type Tone = "yellow" | "blue" | "green" | "pink" | "lavender" | "orange";
export type Motif = "queue" | "pair" | "flight" | "ride" | "workflow" | "storage" | "api";
export type Cover = { src: string; tone: Tone; motif: Motif };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  headline: string;
  summary: string;
  points: string[];
  stack: string[];
  flow: FlowStep[];
  stores: string[];
  cover?: Cover;
  repo?: string;
  live?: string;
};

export const featured: Project[] = [
  {
    slug: "algoquest",
    cover: { src: "/ink/queue.svg", tone: "yellow", motif: "queue" },
    name: "AlgoQuest",
    kind: "Code execution platform",
    headline: "The API accepts submissions while a separate worker judges them.",
    summary:
      "A coding practice platform with a Monaco editor, an asynchronous judge for Python and C++, and a Redis-backed leaderboard.",
    points: [
      "The submission API saves attempts in MongoDB and queues evaluation with BullMQ",
      "The worker runs each test case in a separate Docker container with execution limits",
      "Fully accepted submissions add 10 points to a Redis sorted set",
    ],
    stack: ["Next.js", "TypeScript", "Express", "Monaco", "MongoDB", "BullMQ", "Redis", "Dockerode"],
    flow: [
      { label: "Submission API", note: "201 Created" },
      { label: "BullMQ queue", note: "evaluate-submission" },
      { label: "Evaluator worker", note: "runs test cases" },
      { label: "Docker sandbox", note: "one per test case" },
      { label: "Verdict", note: "persisted for polling" },
    ],
    stores: ["MongoDB", "Redis ZSET"],
    repo: "https://github.com/trishit78/algoquest",
  },
  {
    slug: "codepair",
    cover: { src: "/ink/pair.svg", tone: "lavender", motif: "pair" },
    name: "Code Together",
    kind: "Realtime collaboration",
    headline: "One shared editor, with separate channels for room events and video.",
    summary:
      "A pair programming room with a shared Monaco editor, LiveKit calls, and tools to generate challenges, run code, and review solutions.",
    points: [
      "Yjs CRDT sync over WebSockets with a Monaco editor",
      "Face to face video rooms powered by LiveKit",
      "OpenAI generates challenges and reviews solutions, while Judge0 runs code",
    ],
    stack: ["Next.js 16", "Express", "Yjs", "Monaco", "LiveKit", "MongoDB", "Judge0", "OpenAI"],
    flow: [
      { label: "Monaco editor", note: "local edit" },
      { label: "Yjs document", note: "shared text" },
      { label: "Yjs WebSocket", note: "syncs updates" },
      { label: "Peer editor", note: "renders changes" },
      { label: "LiveKit room", note: "video and audio", parallel: true },
    ],
    stores: ["MongoDB", "In-memory room state"],
    repo: "https://github.com/trishit78/p2p-program",
    live: "https://pair-code-fe.vercel.app",
  },
  {
    slug: "skybroker",
    cover: { src: "/ink/flight.svg", tone: "pink", motif: "flight" },
    name: "SkyBroker",
    kind: "Microservices booking",
    headline: "Inventory, reservations, and email run in separate services.",
    summary:
      "A flight search and reservation demo with seat inventory, simulated checkout, background confirmation email, and Prometheus metrics.",
    points: [
      "The booking service requests seat changes from the flights service",
      "A BullMQ worker sends confirmation email from a Redis-backed queue",
      "The flights and booking services expose Prometheus metrics",
    ],
    stack: ["Next.js 16", "Express", "Prisma", "BullMQ", "Prometheus", "Grafana"],
    flow: [
      { label: "API gateway", note: "booking request" },
      { label: "Booking service", note: "creates reservation" },
      { label: "Flights service", note: "updates inventory" },
      { label: "Demo checkout", note: "marks BOOKED" },
      { label: "BullMQ worker", note: "sends confirmation" },
    ],
    stores: ["MySQL via Prisma", "Redis"],
    repo: "https://github.com/trishit78/flights",
  },
  {
    slug: "rideflow",
    cover: { src: "/ink/ride.svg", tone: "green", motif: "ride" },
    name: "Ride matching",
    kind: "Realtime geo matching",
    headline: "Notifies nearby drivers and assigns the first to accept.",
    summary:
      "A ride-hailing app that estimates fares, looks up drivers within 5 km of pickup, and sends ride offers and acceptance updates over Socket.IO.",
    points: [
      "An Express endpoint geocodes driver locations and indexes them in Redis",
      "Socket.IO sends offers directly to registered driver sockets",
      "MongoDB assigns one driver through a conditional booking update",
    ],
    stack: ["React 19", "Vite", "Express", "Redis GEO", "Socket.IO", "MongoDB", "Google Maps API"],
    flow: [
      { label: "Ride API", note: "creates booking" },
      { label: "Redis GEO", note: "5 km radius" },
      { label: "Socket.IO", note: "offers nearby drivers" },
      { label: "MongoDB", note: "assigns first accept" },
      { label: "Rider app", note: "ride-confirmed" },
    ],
    stores: ["MongoDB bookings", "Redis GEO and socket IDs"],
    repo: "https://github.com/trishit78/uber",
  },
  {
    slug: "zaply",
    cover: { src: "/ink/workflow.svg", tone: "orange", motif: "workflow" },
    name: "Zaply",
    kind: "Workflow automation",
    headline: "Wire up AI pipelines by dragging boxes.",
    summary:
      "A visual automation builder in the spirit of n8n. Triggers, AI nodes and HTTP actions connect on a canvas and run as an event driven pipeline.",
    points: [
      "ReactFlow canvas with validated connections between nodes",
      "Webhook and schedule triggers start a run",
      "AI nodes for generation, extraction and analysis",
    ],
    stack: ["Next.js 16", "TypeScript", "ReactFlow", "Zustand", "OpenAI"],
    flow: [
      { label: "Webhook trigger", note: "POST /hook" },
      { label: "AI extractor", note: "gpt-4o" },
      { label: "Transform", note: "map fields" },
      { label: "HTTP request", note: "200 ok" },
      { label: "Run log", note: "4 nodes done" },
    ],
    stores: ["Workflow JSON", "Zustand"],
    repo: "https://github.com/trishit78/Zaply",
    live: "https://zaply-eight.vercel.app",
  },
  {
    slug: "lsmdb",
    cover: { src: "/lsmdb/cover.png", tone: "blue", motif: "storage" },
    name: "LSM DB",
    kind: "Key-value storage engine",
    headline: "Writes go to the log first, then flush from memory to disk.",
    summary:
      "A Go key-value store that uses a log-structured merge tree, with an interactive CLI, write-ahead log replay, and indexed tables on disk.",
    points: [
      "The write-ahead log syncs each record before the memtable changes",
      "A size threshold flushes sorted batches into an indexed level-zero file",
      "The engine checks compaction thresholds at flush time and on a timer",
    ],
    stack: ["Go", "LSM tree", "WAL", "SSTables"],
    flow: [
      { label: "CLI or Go API", note: "put or delete" },
      { label: "Write-ahead log", note: "append and sync" },
      { label: "Memtable", note: "buffers recent writes" },
      { label: "Level 0 SSTable", note: "flush at threshold" },
      { label: "Compaction", note: "checks level size" },
    ],
    stores: ["In-memory map", "wal.log", "level/<n>/data.sst"],
    repo: "https://github.com/trishit78/lsm-db",
  },
];

export type SideProject = {
  slug: string;
  cover?: Cover;
  name: string;
  blurb: string;
  tags: string[];
  repo?: string;
  live?: string;
};

export const workshop: SideProject[] = [
  {
    slug: "api-box",
    cover: { src: "/ink/api.svg", tone: "blue", motif: "api" },
    name: "API Box",
    blurb: "An API client with workspaces, collections and a Monaco request editor.",
    tags: ["Next.js 16", "Prisma"],
    repo: "https://github.com/trishit78/API-Box",
    live: "https://api-box-delta.vercel.app",
  },
  {
    slug: "repochat",
    name: "RepoChat",
    blurb: "Connect a GitHub repo, get commit summaries and ask questions about the code.",
    tags: ["tRPC", "Embeddings"],
    repo: "https://github.com/trishit78/RepoChat",
  },
  {
    slug: "exness",
    name: "Exness clone",
    blurb: "CFD trading with live Binance prices, leverage and automatic liquidation.",
    tags: ["Redis pub/sub", "TimescaleDB"],
  },
  {
    slug: "code-sandbox",
    name: "Code Sandbox",
    blurb: "A cloud IDE that scaffolds React apps with a Docker backed terminal and live preview.",
    tags: ["Dockerode", "xterm.js"],
  },
  {
    slug: "voicetone",
    name: "VoiceTone",
    blurb: "Record your voice and hear it read back in a chosen emotional tone.",
    tags: ["FastAPI", "Whisper"],
    repo: "https://github.com/trishit78/speech-to-speech",
  },
  {
    slug: "carepulse",
    name: "CarePulse",
    blurb: "Telemedicine with a Telegram booking bot and in browser video consults.",
    tags: ["WebRTC", "Telegram"],
    repo: "https://github.com/trishit78/carepulse",
  },
  {
    slug: "monitoring",
    name: "Monitoring",
    blurb: "A Prometheus and Grafana setup for watching Node services in production.",
    tags: ["Prometheus", "Grafana"],
    repo: "https://github.com/trishit78/monitoring",
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Go", "C++", "Python"] },
  {
    group: "Backend",
    items: ["Node.js", "Express", "BullMQ", "Socket.io", "WebSockets", "Prisma", "tRPC"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "TimescaleDB", "MongoDB", "MySQL", "Redis"],
  },
  {
    group: "Infrastructure",
    items: ["Docker", "Prometheus", "Grafana"],
  },
  { group: "Cloud", items: ["Vercel", "AWS"] },
  { group: "Developer tools", items: ["GitHub Actions"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Zustand", "ReactFlow"],
  },
];

export const recognition = [
  {
    title: "Intercollege hackathon",
    detail: "Won two tracks in a single event.",
  },
  {
    title: "HackSquad",
    detail: "Ranked 62nd in the open source contribution challenge.",
  },
  {
    title: "21 merged pull requests",
    detail: "Contributions to repositories maintained by other people.",
    link: "https://github.com/pulls?q=author%3Atrishit78+is%3Apr+is%3Amerged",
  },
  {
    title: "Student Chapter CSE",
    detail: "Tech team member who maintained the chapter website for events.",
  },
];

export const education = [
  {
    school: "Academy of Technology",
    degree: "B.Tech in Computer Science",
    period: "2022 to 2026",
    grade: "CGPA 7.5",
  },
  {
    school: "Uttarpara Govt. High School",
    degree: "Higher Secondary",
    period: "2019 to 2021",
    grade: "85.4%",
  },
  {
    school: "Patha Bhavan Dankuni",
    degree: "Secondary",
    period: "2006 to 2019",
    grade: "87.14%",
  },
];

export type PortfolioProject = Pick<Project, "slug" | "name" | "kind" | "summary" | "stack" | "cover" | "repo" | "live"> &
  Partial<Pick<Project, "headline" | "points" | "flow" | "stores">>;

export const projects: PortfolioProject[] = [
  ...featured,
  ...workshop.map(({ blurb, tags, ...project }) => ({
    ...project,
    kind: "Workshop",
    summary: blurb,
    stack: tags,
  })),
];
