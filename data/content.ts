export const profile = {
  name: "Trishit Bhowmik",
  first: "Trishit",
  role: "Full stack engineer",
  location: "Kolkata, India",
  email: "trishit456@gmail.com",
  avatar: "/ProfileImage.png",
  socials: {
    github: "https://github.com/trishit78",
    linkedin: "https://www.linkedin.com/in/trishit-bhowmik/",
    x: "https://x.com/localhost400",
  },
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  logo: string;
  summary: string;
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
  },
  {
    company: "Roamio",
    role: "Frontend development intern",
    period: "Jul 2024 to Oct 2024",
    logo: "/roamioworld_logo.jpg",
    summary:
      "Built and deployed the core web platform with React, Tailwind CSS and Redux. Integrated the Gemini API for AI trip features and Razorpay for payments.",
    link: "https://drive.google.com/drive/folders/1238LzrJGauB9LqwWhJ0JVJcc5H0EbKn0?usp=sharing",
  },
];

export type FlowStep = { label: string; note: string };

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
  repo?: string;
  live?: string;
};

export const featured: Project[] = [
  {
    slug: "algoquest",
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
      { label: "submission api", note: "202 accepted" },
      { label: "bullmq queue", note: "evaluate" },
      { label: "evaluator worker", note: "pulls job" },
      { label: "docker sandbox", note: "--network none" },
      { label: "leaderboard", note: "zadd score" },
    ],
    stores: ["MongoDB", "Redis ZSET"],
    repo: "https://github.com/trishit78/algoquest",
  },
  {
    slug: "code-together",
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
      { label: "monaco editor", note: "local edit" },
      { label: "yjs document", note: "crdt update" },
      { label: "websocket server", note: "broadcast" },
      { label: "peer editor", note: "converges" },
      { label: "livekit room", note: "video + audio" },
    ],
    stores: ["MongoDB", "Y.Doc"],
    repo: "https://github.com/trishit78/p2p-program",
    live: "https://pair-code-fe.vercel.app",
  },
  {
    slug: "skybroker",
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
      { label: "api gateway", note: "jwt verified" },
      { label: "booking service", note: "seat hold" },
      { label: "payment", note: "idempotency key" },
      { label: "notification queue", note: "booking.confirmed" },
      { label: "metrics", note: "/metrics scraped" },
    ],
    stores: ["MySQL via Prisma", "Redis"],
    repo: "https://github.com/trishit78/flights",
  },
  {
    slug: "uber",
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
      { label: "driver app", note: "location ping" },
      { label: "socket gateway", note: "every few secs" },
      { label: "redis geo", note: "geoadd" },
      { label: "matcher", note: "georadius 3km" },
      { label: "rider app", note: "driver assigned" },
    ],
    stores: ["MongoDB", "Redis GEO"],
    repo: "https://github.com/trishit78/uber",
  },
  {
    slug: "zaply",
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
      { label: "webhook trigger", note: "POST /hook" },
      { label: "ai extractor", note: "gpt-4o" },
      { label: "transform", note: "map fields" },
      { label: "http request", note: "200 ok" },
      { label: "run log", note: "4 nodes done" },
    ],
    stores: ["Workflow JSON", "Zustand"],
    repo: "https://github.com/trishit78/Zaply",
    live: "https://zaply-eight.vercel.app",
  },
  {
    slug: "cex",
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
      { label: "order api", note: "limit buy" },
      { label: "redis queue", note: "lpush order" },
      { label: "matching engine", note: "book crossed" },
      { label: "pub/sub", note: "trade event" },
      { label: "ws + timescale", note: "fill + candle" },
    ],
    stores: ["TimescaleDB", "Redis"],
  },
];

export type SideProject = {
  name: string;
  blurb: string;
  tags: string[];
  repo?: string;
  live?: string;
};

export const workshop: SideProject[] = [
  {
    name: "API Box",
    blurb: "An API client with workspaces, collections and a Monaco request editor.",
    tags: ["Next.js 16", "Prisma"],
    repo: "https://github.com/trishit78/API-Box",
    live: "https://api-box-delta.vercel.app",
  },
  {
    name: "LSMDB",
    blurb: "A key value store in Go built on an LSM tree, with a WAL and level compaction.",
    tags: ["Go", "Storage"],
    repo: "https://github.com/trishit78/lsm-db",
  },
  {
    name: "RepoChat",
    blurb: "Connect a GitHub repo, get commit summaries and ask questions about the code.",
    tags: ["tRPC", "Embeddings"],
    repo: "https://github.com/trishit78/RepoChat",
  },
  {
    name: "Exness clone",
    blurb: "CFD trading with live Binance prices, leverage and automatic liquidation.",
    tags: ["Redis pub/sub", "TimescaleDB"],
  },
  {
    name: "Code Sandbox",
    blurb: "A cloud IDE that scaffolds React apps with a Docker backed terminal and live preview.",
    tags: ["Dockerode", "xterm.js"],
  },
  {
    name: "VoiceTone",
    blurb: "Record your voice and hear it read back in a chosen emotional tone.",
    tags: ["FastAPI", "Whisper"],
    repo: "https://github.com/trishit78/speech-to-speech",
  },
  {
    name: "CarePulse",
    blurb: "Telemedicine with a Telegram booking bot and in browser video consults.",
    tags: ["WebRTC", "Telegram"],
    repo: "https://github.com/trishit78/carepulse",
  },
  {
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
    group: "Data",
    items: ["PostgreSQL", "TimescaleDB", "MongoDB", "MySQL", "Redis"],
  },
  {
    group: "Infra",
    items: ["Docker", "Prometheus", "Grafana", "GitHub Actions", "Vercel"],
  },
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
