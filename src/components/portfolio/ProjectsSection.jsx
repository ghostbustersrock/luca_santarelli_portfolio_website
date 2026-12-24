import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "Wavo Life",
    category: "Full-Stack Web App",
    tagline: "Events discovery for Cyprus's nightlife scene, built part-time with two friends.",
    problem: "Finding what's on in Cyprus's nightlife scene means piecing together social media posts, promoter pages and general-purpose event aggregators — none of them structured or curated for clubs, raves and going-out events.",
    goal: "Build a structured, curated events discovery platform for Cyprus's nightlife scene that makes it quick and reliable to find what's on.",
    solution: "A React and TypeScript web app deployed as a static site on Cloudflare Pages, with Supabase handling event and user data and authentication (sign-up and password reset, with Brevo as the SMTP provider) and Cloudflare storage serving event images and media. Behind it, Python scrapers and an AI agent built by our data/AI engineer source and structure the event data. I own product, backend and frontend, and I'm building the backend that connects everything: a self-hosted PostgreSQL database, an API layer, and a login-protected internal web app for running the agent and analysing the data.",
    architecture: ["React + TypeScript (Frontend)", "Cloudflare Pages (Hosting)", "Supabase (Events, Users + Auth)", "Brevo (SMTP / Transactional Email)", "Cloudflare Storage (Event Media)", "Python Scrapers + AI Agent (Event Data Sourcing)", "PostgreSQL + API Layer (Self-Hosted, In Progress)", "Internal Analysis App (Login-Protected, In Progress)"],
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Cloudflare", "Python", "REST APIs"],
    challenges: "Embedding independently built scrapers and an AI agent into one coherent architecture — deciding where raw event data lives, how it's cleaned and structured before it reaches the app, and how it's exposed securely through APIs — while working remotely, part-time, in a three-person team, and scoping an MVP small enough to actually launch.",
    results: "Currently in development: the customer-facing app is hosted and the data backend is in progress, ahead of a closed launch to early users and a public release planned for early 2027.",
    improvements: [
      "Finish the self-hosted PostgreSQL pipeline so scraped events flow straight into the product",
      "Host the internal analysis app behind a proper login for the team",
      "Gather feedback from early users and define success metrics ahead of the public release",
    ],
    link: "https://wavo-life.com/",
    linkLabel: "wavo-life.com",
  },
  {
    title: "Maison Scanner",
    category: "Full-Stack Web App",
    tagline: "Aggregating UK property listings in one place.",
    problem: "Finding rental properties in London required manually checking multiple portals — OpenRent, OnTheMarket, RightRent and others — every day. No single tool aggregated them reliably.",
    goal: "Build a fast, reliable property search platform that aggregates listings across multiple UK portals with live results.",
    solution: "A full-stack application with a React frontend and FastAPI backend. The backend runs scheduled scrapers across multiple portals, updating saved and cached data on PostgreSQL and Redis. Properties are scraped using outcodes, with results streaming to the frontend in real time after a user's search.",
    architecture: ["React (Frontend)", "FastAPI (Backend API)", "Exposed APIs + Selenium + BeautifulSoup (Scrapers)", "SQLAlchemy + Alembic (ORM + Migrations)", "PostgreSQL (Storage)", "Redis (Caching)", "Docker (Containerisation)", "Personal Server (Deployment)"],
    tags: ["React", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "Alembic", "Redis", "Docker", "Google Maps API"],
    challenges: "Building reliable scrapers across portals that actively resist automated access — handling dynamic JavaScript rendering, rotating user agents, and maintaining uptime when target sites change their layouts.",
    results: "A fully deployed, working application at maison-scanner.com used to find rental properties across multiple London portals from a single search.",
    improvements: ["Email alerts for new matching listings", "Improve scraper resilience with proxy rotation", "Deduplicating properties listings", "Expand app to include properties to buy"],
    link: "https://maison-scanner.com",
    linkLabel: "maison-scanner.com",
  },
  {
    title: "Expenses Report",
    category: "Full-Stack Web App",
    tagline: "Tracking monthly personal expenses by category.",
    problem: "Tracking personal spending month-to-month usually means a spreadsheet — no quick breakdown of where money's going by category, no view of how spending trends over time, and no simple running log of what was added or removed.",
    goal: "Build a lightweight self-hosted app to log expenses by category each month, see an at-a-glance breakdown against income, and track spending trends over time.",
    solution: "A full-stack app with a FastAPI backend — SQLAlchemy models and Alembic migrations — storing categorised expense entries and a timestamped activity log in PostgreSQL, paired with a React (Vite) frontend using MUI X Charts for visualisation. Expenses are logged against 11 categories for the current month, with a running breakdown showing per-category share and an optional income field to see savings (or overspend) for the month.",
    architecture: ["React + Vite (Frontend)", "MUI X Charts (Visualization)", "FastAPI (Backend API)", "SQLAlchemy + Alembic (ORM + Migrations)", "PostgreSQL (Storage)"],
    tags: ["React", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "Alembic"],
    challenges: "Designing a data model and API that cleanly supports both adding and removing amounts against a running monthly total while keeping a fully auditable activity log of every change, and building trend charts that stay meaningful even in months with sparse data.",
    results: "A working self-hosted expense tracker used to log and review personal spending month over month, with category breakdowns and long-term trend charts.",
    improvements: [
      "Monthly targets shown as progress against the existing breakdown bars",
      "Auto-log Rent/Subscriptions each month with a one-click confirm",
      "Log expenses against a past date instead of only the current month",
      "Store income per month instead of resetting on every visit",
      "CSV/PDF export for taxes and personal record-keeping",
      "Add, rename or archive categories instead of the current hardcoded set",
    ],
    link: "https://github.com/ghostbustersrock/expenses_report",
    linkLabel: "GitHub",
  },
  {
    title: "AlliedOffsets ETL Platform",
    category: "Data Engineering",
    tagline: "Scraping 40+ carbon registries at scale.",
    problem: "Carbon market analysts needed up-to-date data from 40+ global registries — each with different structures, authentication, and anti-bot protections. Maintaining this manually was not sustainable.",
    goal: "Build a reliable, automated ETL platform that scrapes, transforms and loads carbon credit data into a central database daily.",
    solution: "A modular Python ETL framework where each registry has a dedicated scraper module. Jobs run on a schedule via AWS, with robust error handling, retry logic and alerting. Data is cleaned, normalised and loaded into PostgreSQL via SQLAlchemy ORM models.",
    architecture: ["Python (Core ETL)", "Exposed APIs + Selenium + BeautifulSoup (Scrapers)", "SQLAlchemy (ORM)", "PostgreSQL (Storage)", "AWS EC2", "Alerting + Monitoring"],
    tags: ["Python", "Requests", "Selenium", "SQLAlchemy", "PostgreSQL", "AWS", "ETL"],
    challenges: "Maintaining scrapers against constantly changing registry websites without breaking the production pipeline. Implementing graceful degradation so one failing scraper doesn't block the entire job.",
    results: "A production ETL system processing daily data from 40+ registries, feeding the core AlliedOffsets product used by analysts across the carbon markets industry.",
    improvements: ["Move to a more declarative scraper config format", "explore LLM-based extraction for unstructured document parsing"],
    link: null,
  },
  {
    title: "AlliedOffsets RavenAI — Internal AI Assistant",
    category: "AI Tooling",
    tagline: "Natural language queries over internal meetings and API data.",
    problem: "The analysts and sales team used Fathom to record and transcribe meetings, but extracting insights — like 'how many client calls did we have this week?' — required manual search. Additionally, our sales team did not have an efficient way to analyse key clients API usage data, without involving the tech team.",
    goal: "Build an AI-powered Slack bot that answers natural-language questions about meeting data, summarizes meetings, and outputs statistics and internal API usage data from clients.",
    solution: "A Claude-powered Slack bot backed by a custom MCP (Model Context Protocol) server. The MCP server exposes time-aware function tools that the model can call to retrieve accurate statistics — handling ambiguous queries like 'last week' or 'yesterday' intelligently.",
    architecture: ["Claude API (LLM)", "MCP Server (Custom)", "Fathom and AlliedOffsets APIs (Data source)", "Slack Bot API (Interface)", "Python (Backend)"],
    tags: ["Python", "Claude API", "MCP", "Slack"],
    challenges: "Making the model reliably interpret time-relative queries and call the right tools with the right parameters. Getting MCP tool definitions right so Claude calls them correctly without hallucinating results.",
    results: "An internal tool used by the AlliedOffsets team to query meeting and clients API usage data conversationally, saving hours of manual review per week.",
    improvements: ["Extend function tools to answer more complex queries", "Extend to other internal data sources", "Add memory across conversations"],
    link: null,
  },
  {
    title: "AlliedOffsets Fantasy Carbon League",
    category: "Full-Stack Web App",
    tagline: "A fantasy-sports-style trading game built on real carbon market data.",
    problem: "AlliedOffsets needed an engaging way to showcase its carbon market pricing data beyond dashboards and reports — something that let colleagues, clients and partners interact with real market data directly instead of just reading about it.",
    goal: "Build a fantasy-sports-style game where users build a virtual portfolio of real carbon credit projects and compliance allowances, trading against live prices from AlliedOffsets' own market database and competing against colleagues and other companies.",
    solution: "A monolithic FastAPI app built solo, end-to-end — server-rendered Jinja2 templates enhanced with vanilla JS for an SPA-like feel without a JS build step. Users start with $10,000 in virtual cash that decays weekly to encourage investing, buy and sell units of real carbon projects and compliance allowances (EU ETS, UK ETS, and more) against live prices, and are ranked individually and by organisation. Auth is fully delegated to AlliedOffsets' own login service via a shared JWT cookie, and prices refresh three times a week via sibling Prefect data pipelines.",
    architecture: ["FastAPI (Backend + Server-Rendered Frontend)", "Jinja2 + Vanilla JS (UI)", "SQLAlchemy + Alembic (ORM + Migrations)", "PostgreSQL (Storage)", "Plotly (Charts)", "Delegated Auth (JWT Cookie + AlliedOffsets Login API)", "Google Sheets API (Compliance Pricing)", "Docker + AWS ECS (Deployment)", "GitLab CI (CI/CD)"],
    tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Jinja2", "Alembic", "AWS", "Docker"],
    challenges: "Designing a time-decaying game economy — weekly cash decay with a floor — as a clean, unit-tested pure function; building a server-rendered app that still felt like an SPA through hand-rolled fetch-based JSON endpoints for autocomplete, live pricing and filterable tables; and integrating delegated authentication against a separate internal auth service with scope-based access control, all as the sole engineer across the entire stack.",
    results: "A fully deployed, production application live at fantasy-carbon.alliedoffsets.com and aofccc.com, used internally and by client-facing teams to gamify AlliedOffsets' carbon market data across full trading seasons.",
    improvements: [
      "Migrate the Jinja2 + vanilla JS templates to React",
      "Replace the Google Sheets pricing dependency with a database table",
      "Add responsive/mobile support",
      "Real-time portfolio/ranking updates via WebSockets, instead of polling"
    ],
    link: "https://alliedoffsets.com/fantasy-carbon-trading-league/",
    linkLabel: "fantasy-carbon.alliedoffsets.com",
  },
  {
    title: "iRecycle — BEng Final Year Project",
    category: "iOS Application",
    tagline: "Barcode scanning for intelligent recycling guidance.",
    problem: "Most people don't know how to recycle product packaging correctly — different materials, different councils, different rules. The information exists but isn't accessible at the point of disposal.",
    goal: "Build an iOS app that scans a product's barcode and returns clear, actionable recycling guidance for the product and its components.",
    solution: "A native iOS app built in Swift that uses the device camera to scan barcodes, looks up product information, and returns per-component recycling guidance. Designed to be fast, intuitive and work offline for previously scanned products.",
    architecture: ["Swift (iOS Native)", "AVFoundation (Camera/Barcode)", "Google Search API (Lookup)", "Core Data (Local cache)"],
    tags: ["Swift", "iOS", "AVFoundation", "Core Data"],
    challenges: "Handling the enormous variability in product barcode databases and building a UI that communicated complex recycling rules clearly enough for any user to act on immediately.",
    results: "A fully functional iOS application submitted as a first-class final-year project at Queen Mary University of London.",
    improvements: ["Expand the product database coverage", "Add community-sourced recycling tips", "Integrate local council recycling rules by postcode"],
    link: "https://github.com/ghostbustersrock/iRecycle",
    linkLabel: "GitHub",
  },
];

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.97 }}
        transition={{ duration: 0.25 }}
        className="bg-[#0d1117] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs font-mono text-blue uppercase tracking-widest mb-1">{project.category}</p>
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              <p className="text-[#8b95a1] mt-1">{project.tagline}</p>
            </div>
            <button onClick={onClose} className="text-[#8b95a1] hover:text-white ml-4 flex-none"><X size={20} /></button>
          </div>

          <div className="space-y-6">
            {[
              { label: "Problem", content: project.problem },
              { label: "Goal", content: project.goal },
              { label: "Solution", content: project.solution },
            ].map(({ label, content }) => (
              <div key={label}>
                <p className="text-xs font-mono text-[#8b95a1] uppercase mb-2">{label}</p>
                <p className="text-sm text-[#8b95a1] leading-relaxed">{content}</p>
              </div>
            ))}

            <div>
              <p className="text-xs font-mono text-[#8b95a1] uppercase mb-3">Architecture</p>
              <div className="flex flex-col gap-1.5">
                {project.architecture.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-[#8b95a1]">
                    <ChevronRight size={13} className="text-blue flex-none" />
                    {item}
                    {i < project.architecture.length - 1 && <div className="w-px h-3 bg-white/10 ml-1" />}
                  </div>
                ))}
              </div>
            </div>

            {[
              { label: "Challenges", content: project.challenges },
              { label: "Results", content: project.results },
              // { label: "What I'd Improve", content: project.improvements },
            ].map(({ label, content }) => (
              <div key={label}>
                <p className="text-xs font-mono text-[#8b95a1] uppercase mb-2">{label}</p>
                <p className="text-sm text-[#8b95a1] leading-relaxed">{content}</p>
              </div>
            ))}

             <div>
              <p className="text-xs font-mono text-[#8b95a1] uppercase mb-3">What I'd Improve</p>
              <div className="flex flex-col gap-1.5">
                {project.improvements.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-[#8b95a1]">
                    <ChevronRight size={13} className="text-blue flex-none" />
                    {item}
                    {i < project.improvements.length - 1 && <div className="w-px h-3 bg-white/10 ml-1" />}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-mono text-[#8b95a1] uppercase mb-3">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-md bg-blue/10 text-blue border border-blue/20">{tag}</span>
                ))}
              </div>
            </div>

            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-blue hover:underline">
                {project.linkLabel} <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <p className="text-xs font-mono text-blue uppercase tracking-widest mb-4">Work</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Featured Projects</h2>
          <p className="text-[#8b95a1] max-w-lg">Click any project for a full case study — problem, architecture, challenges and results.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl p-6 cursor-pointer hover:border-white/15 hover:-translate-y-1 transition-all duration-200 group"
              onClick={() => setSelected(project)}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-mono text-blue uppercase tracking-wide">{project.category}</span>
                <ArrowUpRight size={16} className="text-[#8b95a1] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-sm text-[#8b95a1] leading-relaxed mb-5">{project.tagline}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-[#8b95a1]">{tag}</span>
                ))}
                {/* {project.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-[#8b95a1]">{tag}</span>
                ))} */}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}