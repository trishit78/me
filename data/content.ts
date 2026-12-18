export const profile = {
  name: "Trishit Bhowmik",
  first: "Trishit",
  role: "Software Development Engineer",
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
    company: "Kreatr AI",
    role: "Full stack AI developer",
    period: "Mar 2026 to now",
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
export type Motif = "queue" | "pair" | "flight" | "ride" | "workflow" | "exchange" | "api";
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
    headline: "Runs untrusted code without trusting it.",
    summary:
      "A LeetCode style judge built as microservices. Every submission is queued, executed inside a throwaway Docker container and scored against hidden test cases.",
    points: [
      "Sandboxed runs with no network and capped memory per container",
      "BullMQ workers decouple the API from slow evaluations",
      "Live leaderboard backed by Redis sorted sets",
    ],
    stack: ["Next.js", "Node.js", "Dockerode", "BullMQ", "Redis", "MongoDB"],
    flow: [
      { label: "Submission API", note: "202 accepted" },
      { label: "BullMQ queue", note: "evaluate" },
      { label: "Evaluator worker", note: "pulls job" },
      { label: "Docker sandbox", note: "--network none" },
      { label: "Leaderboard", note: "zadd score" },
    ],
    stores: ["MongoDB", "Redis ZSET"],
    repo: "https://github.com/trishit78/algoquest",
  },
  {
    slug: "codepair",
    cover: { src: "/ink/pair.svg", tone: "lavender", motif: "pair" },
    name: "Code Together",
    kind: "Realtime collaboration",
    headline: "Two cursors, one document, zero merge conflicts.",
    summary:
      "A pair programming room for interviews and practice. The editor syncs through a CRDT, so both people can type at once and always converge on the same code.",
    points: [
      "Yjs CRDT sync over WebSockets with a Monaco editor",
      "Face to face video rooms powered by LiveKit",
      "AI generated challenges and code review inside the room",
    ],
    stack: ["Next.js 16", "Node.js", "Yjs", "LiveKit", "MongoDB", "Monaco"],
    flow: [
      { label: "Monaco editor", note: "local edit" },
      { label: "Yjs document", note: "crdt update" },
      { label: "WebSocket server", note: "broadcast" },
      { label: "Peer editor", note: "converges" },
      { label: "LiveKit room", note: "video + audio", parallel: true },
    ],
    stores: ["MongoDB", "Y.Doc"],
    repo: "https://github.com/trishit78/p2p-program",
    live: "https://pair-code-fe.vercel.app",
  },
  {
    slug: "skybroker",
    cover: { src: "/ink/flight.svg", tone: "pink", motif: "flight" },
    name: "SkyBroker",
    kind: "Microservices booking",
    headline: "Flight bookings that never charge twice.",
    summary:
      "Flight search and booking split across services behind an API gateway. Seat holds are transactional and payments are idempotent, so retries are always safe.",
    points: [
      "Idempotency keys on payment so a retried request is a no op",
      "Event driven notifications through BullMQ and Redis",
      "Prometheus metrics with Grafana dashboards per service",
    ],
    stack: ["Next.js 16", "Express", "Prisma", "BullMQ", "Prometheus", "Grafana"],
    flow: [
      { label: "API gateway", note: "jwt verified" },
      { label: "Booking service", note: "seat hold" },
      { label: "Payment", note: "idempotency key" },
      { label: "Notification queue", note: "booking.confirmed" },
      { label: "Metrics", note: "/metrics scraped", parallel: true },
    ],
    stores: ["MySQL via Prisma", "Redis"],
    repo: "https://github.com/trishit78/flights",
  },
  {
    slug: "rideflow",
    cover: { src: "/ink/ride.svg", tone: "green", motif: "ride" },
    name: "Ride matching",
    kind: "Realtime geo matching",
    headline: "Finds the nearest driver while everyone is moving.",
    summary:
      "A ride hailing backend and app. Driver locations stream in over sockets, get indexed geospatially, and ride requests fan out to drivers inside a radius.",
    points: [
      "Redis GEO index for nearby driver lookups",
      "Socket.io rooms for live ride state and tracking",
      "Fare estimates and routes from the Google Maps API",
    ],
    stack: ["React 19", "Express", "Redis GEO", "Socket.io", "MongoDB", "Maps API"],
    flow: [
      { label: "Driver app", note: "location ping" },
      { label: "Socket gateway", note: "every few secs" },
      { label: "Redis GEO", note: "geoadd" },
      { label: "Matcher", note: "georadius 3km" },
      { label: "Rider app", note: "driver assigned" },
    ],
    stores: ["MongoDB", "Redis GEO"],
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
    slug: "cex",
    cover: { src: "/ink/exchange.svg", tone: "blue", motif: "exchange" },
    name: "CEX Engine",
    kind: "Exchange infrastructure",
    headline: "An order book that matches in memory.",
    summary:
      "The core of a centralized exchange. Orders flow through a Redis queue into a single threaded matching engine, and fills stream out to clients and a time series store.",
    points: [
      "In memory order book with price time priority",
      "Redis queues and pub/sub between API, engine and sockets",
      "TimescaleDB pipeline for candles and trade history",
    ],
    stack: ["Node.js", "TypeScript", "Redis", "TimescaleDB", "WebSocket", "Docker"],
    flow: [
      { label: "Order API", note: "limit buy" },
      { label: "Redis queue", note: "lpush order" },
      { label: "Matching engine", note: "book crossed" },
      { label: "Pub/sub", note: "trade event" },
      { label: "WebSocket + Timescale", note: "fill + candle" },
    ],
    stores: ["TimescaleDB", "Redis"],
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
    slug: "lsmdb",
    name: "LSMDB",
    blurb: "A key value store in Go built on an LSM tree, with a WAL and level compaction.",
    tags: ["Go", "Storage"],
    repo: "https://github.com/trishit78/lsm-db",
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
