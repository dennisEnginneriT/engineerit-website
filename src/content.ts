/**
 * All site copy lives here so it can be reviewed and edited in one place.
 *
 * REVIEW BEFORE PUBLISHING: everything except the launch section copy, the
 * client list and the logo lockup lines (tagline, established, location) is
 * new placeholder copy written for the redesign. Check services, process,
 * principles, tech stacks and the contact address against reality.
 */

export const site = {
  name: "EngineeriT",
  domain: "engineerit.tech",
  /** PLACEHOLDER — confirm this mailbox exists (or replace it) before going live. */
  email: "hello@engineerit.tech",
  /** Same launch moment as the original countdown (local time). */
  launchDate: "2027-01-01T00:00:00",
  /** From the logo lockup ("Estd. 2022") and the original footer. */
  since: 2022,
  /** From the logo lockup ("Located in Sofia"). */
  location: "Sofia",
  /** The logo lockup's caption lines, as written on the master. */
  tagline: ["Data solutions", "Data engineering", "for everyone"],
};

export type SectionId =
  | "top"
  | "manifesto"
  | "services"
  | "process"
  | "clients"
  | "launch"
  | "contact";

export const sections: ReadonlyArray<{ id: SectionId; label: string; note: string }> = [
  { id: "top", label: "Intro", note: "hello there" },
  { id: "manifesto", label: "Manifesto", note: "what we believe" },
  { id: "services", label: "Services", note: "what we build" },
  { id: "process", label: "Process", note: "how it gets done" },
  { id: "clients", label: "Clients", note: "who we've helped" },
  { id: "launch", label: "Launch", note: "t-minus…" },
  { id: "contact", label: "Contact", note: "say hello" },
];

export const ticker = [
  "Data platforms",
  "Pipelines",
  "Cloud & DevOps",
  "Analytics engineering",
  "AI & machine learning",
  "Software & product",
];

export const principles = [
  "Boring tech, on purpose.",
  "If it isn't monitored, it isn't finished.",
  "Docs are a feature.",
  "Leave it better than we found it.",
];

export type DoodleName =
  | "database"
  | "pipes"
  | "cloud"
  | "chart"
  | "network"
  | "code"
  | "magnifier"
  | "pencil"
  | "gear"
  | "plane"
  | "pulse";

export type Service = {
  title: string;
  tagline: string;
  body: string;
  deliverables: string[];
  stack: string[];
  note: string;
  doodle: DoodleName;
};

export const services: Service[] = [
  {
    title: "Data platforms",
    tagline: "Warehouses, lakehouses and everything in between.",
    body: "Modern cloud data platforms designed around how your teams actually work — from ingestion to the dashboard, with governance and cost control built in from day one.",
    deliverables: [
      "Platform architecture & roadmaps",
      "Warehouse & lakehouse builds",
      "Legacy migrations",
      "Governance, access & cost control",
    ],
    stack: ["Snowflake", "Databricks", "BigQuery", "PostgreSQL"],
    note: "our happy place",
    doodle: "database",
  },
  {
    title: "Pipelines & integration",
    tagline: "Data that turns up on time, every time.",
    body: "Batch and streaming pipelines that are tested, observable and pleasantly boring to operate. We connect the APIs, databases and SaaS tools your business relies on.",
    deliverables: [
      "ELT / ETL pipelines",
      "Real-time streaming",
      "API & SaaS integrations",
      "Orchestration & alerting",
    ],
    stack: ["Airflow", "dbt", "Kafka", "Python"],
    note: "fewer 3am alerts",
    doodle: "pipes",
  },
  {
    title: "Cloud & DevOps",
    tagline: "Infrastructure as code. Secure by default.",
    body: "Cloud foundations that scale without surprise invoices. Everything versioned, automated and reproducible — environments are built, not hand-crafted.",
    deliverables: [
      "Cloud architecture",
      "Infrastructure as code",
      "CI/CD pipelines",
      "Security & cost optimisation",
    ],
    stack: ["AWS", "Azure", "GCP", "Terraform", "Kubernetes"],
    note: "automate the boring bits",
    doodle: "cloud",
  },
  {
    title: "Analytics engineering",
    tagline: "One version of the truth. Finally.",
    body: "Clean, tested and documented data models and metrics that turn raw tables into answers your whole organisation can trust.",
    deliverables: [
      "Data modelling",
      "Metrics & semantic layers",
      "Data quality testing",
      "BI & dashboards",
    ],
    stack: ["dbt", "SQL", "Looker", "Power BI"],
    note: "spreadsheet therapy",
    doodle: "chart",
  },
  {
    title: "AI & machine learning",
    tagline: "From notebook to production, minus the hype.",
    body: "Practical machine learning and LLM features built on solid data foundations — deployed, monitored and actually used by real people.",
    deliverables: [
      "ML pipelines & MLOps",
      "LLM & retrieval apps",
      "Forecasting & recommendations",
      "Model monitoring",
    ],
    stack: ["Python", "PyTorch", "scikit-learn", "MLflow"],
    note: "useful, not magic",
    doodle: "network",
  },
  {
    title: "Software & product",
    tagline: "Web apps, APIs and platforms that scale.",
    body: "Full-stack product engineering, from first prototype to high-traffic production — the same rigour we bring to data, pointed at your users.",
    deliverables: [
      "Web & mobile apps",
      "APIs & back-end services",
      "High-traffic platforms",
      "Technical audits",
    ],
    stack: ["TypeScript", "React", "Node.js", "Python"],
    note: "pixels and plumbing",
    doodle: "code",
  },
];

export const steps: Array<{ title: string; body: string; note: string; doodle: DoodleName }> = [
  {
    title: "Dig in",
    body: "We map your data, systems and goals before touching a line of code.",
    note: "lots of questions",
    doodle: "magnifier",
  },
  {
    title: "Sketch",
    body: "Architecture on paper first: options, trade-offs and a plan you can actually read.",
    note: "a bit like this site",
    doodle: "pencil",
  },
  {
    title: "Build",
    body: "Small, tested increments, so you see real progress early and often.",
    note: "no big-bang reveals",
    doodle: "gear",
  },
  {
    title: "Ship",
    body: "Automated deployments, monitoring and documentation as standard — not as extras.",
    note: "boring launches = good launches",
    doodle: "plane",
  },
  {
    title: "Run & improve",
    body: "We stick around to support, optimise and hand over to your team with confidence.",
    note: "we don't ghost",
    doodle: "pulse",
  },
];

export type Client = { name: string; logo: string; href: string; w: number; h: number };

/** Unchanged from the original /clients page; w/h are the logo files' pixel sizes. */
export const clients: Client[] = [
  { name: "Coinz.us", logo: "/logos/coinz-us.png", href: "https://coinz.us", w: 600, h: 225 },
  { name: "VegasBuilder", logo: "/logos/vegasbuilder.png", href: "https://vegasbuilder.com", w: 397, h: 131 },
  { name: "Joya.us", logo: "/logos/joya-us.png", href: "https://play.google.com/store/apps/details?id=com.prismplay.geotap&pcampaignid=web_share", w: 383, h: 147 },
  { name: "Daruma.us", logo: "/logos/daruma-us.png", href: "https://darumacasino.us", w: 407, h: 213 },
  { name: "SlotHub", logo: "/logos/slothub.png", href: "https://www.slotshub13.com/", w: 441, h: 196 },
  { name: "LuckySlots.us", logo: "/logos/luckyslots-us.png", href: "https://luckyslots.us", w: 396, h: 131 },
  { name: "TheBrn.ai", logo: "/logos/thebrn-ai.png", href: "https://thebrn.ai/", w: 713, h: 166 },
  { name: "fm:systems", logo: "/logos/fmsystems.png", href: "https://fmsystems.com/", w: 291, h: 110 },
  { name: "Rifiniti", logo: "/logos/rifiniti.png", href: "https://fmsystems.com/", w: 401, h: 160 },
  { name: "Infinite Lambda", logo: "/logos/infinite-lambda.png", href: "https://infinitelambda.com/", w: 525, h: 242 },
  { name: "RSK", logo: "/logos/rsk.png", href: "https://rskgroup.com/", w: 217, h: 92 },
  { name: "Volkswagen", logo: "/logos/volkswagen.png", href: "https://www.vw.com/en.html", w: 423, h: 413 },
  { name: "Adastra", logo: "/logos/adastra.png", href: "https://adastracorp.com/", w: 239, h: 81 },
  { name: "Estafet", logo: "/logos/estafet.png", href: "https://estafet.com/", w: 754, h: 351 },
  { name: "Elsevier", logo: "/logos/elsevier.png", href: "https://www.elsevier.com/", w: 440, h: 340 },
];
