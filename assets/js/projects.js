/* Project data for the portfolio. Single source of truth for the cards on
   index.html and for project.html. Everything here was checked against the
   actual source code or a running instance — see docs/PROJECT_AUDIT.md.
   Do not add invented metrics, users or links. */
(function () {
  const P = (slug, file) => `public/projects/${slug}/${file}`;

  window.PROJECTS = [
    {
      id: "zilo-pa",
      name: "Zilo PA",
      tagline: "A WhatsApp personal assistant that answers like you and files the rest as tasks.",
      tag: "WhatsApp bot",
      status: "Completed",
      lead: true,
      cover: P("zilo-pa", "cover.webp"),
      logo: P("zilo-pa", "logo.webp"),
      card:
        "Replies to your contacts in your tone, in English or Pidgin, keeps per-contact memory, and turns requests into tracked tasks you manage from Telegram.",
      shortStack: "Node.js (Baileys), Groq + OpenRouter, Telegram Bot API, SQLite",
      stack: ["Node.js 20 (ESM)", "Baileys WhatsApp", "Telegram Bot API", "Groq", "OpenRouter", "SQLite", "better-sqlite3"],
      summary:
        "Zilo PA links to a WhatsApp number and acts as the owner's personal assistant. It answers routine messages in the owner's voice, remembers what each contact asked for, and when someone asks for something you need to do, it raises a task with a due date instead of letting the request scroll away.",
      problem:
        "A busy owner who runs everything over WhatsApp drowns in repetitive questions and forgets small commitments made in chats. Hiring a human assistant to read every message is expensive and leaks private conversations.",
      solution:
        "A self-hosted Node service that sits on the WhatsApp connection, answers with an LLM grounded in a per-contact history, and runs a task inbox with a review queue so ambiguous requests are confirmed before becoming work. A Telegram bot is the owner's control surface.",
      features: [
        "Replies in English or Pidgin and hands over to the owner when it should",
        "Per-contact memory and conversation history stored in SQLite",
        "Detects requests in chats and files them as tasks with priorities and deadlines",
        "Review queue for low-confidence requests, with save or ignore",
        "Telegram control panel: status, tasks, contacts, do-not-disturb, blocklist, broadcasts, health checks",
        "Provider failover between Groq and OpenRouter with a cooldown circuit breaker",
        "Do-not-disturb scheduling, connection watchdog and a durable inbound queue",
      ],
      technical: [
        "Provider manager normalises provider errors into classes and cools down a failing provider instead of retrying blindly, then fails over to the next one.",
        "Identity resolution unifies a contact's phone-number and LID identities so history does not split across WhatsApp identity formats.",
        "Inbound messages are written to a durable queue before processing, so a crash mid-reply does not lose a message.",
        "A task detector scores each message for whether it contains a request, and only high-confidence ones become tasks automatically.",
        "The Telegram dashboard is rendered from templates in the bot itself — no web server to host separately.",
      ],
      contribution:
        "Designed and built the whole system: the WhatsApp connection layer, the AI provider layer with failover, the memory model, the task and review pipeline, and the Telegram dashboard. Tested with an automated suite and live provider round-trips.",
      engineering: [
        "230 automated tests pass locally.",
        "Live Groq (gpt-oss-120b) and OpenRouter round-trips verified.",
        "Failure handling is explicit: provider cooldowns, reconnect control and health monitoring are first-class, not afterthoughts.",
      ],
      evidence: "Test run and a live provider round-trip, captured from the real project. Contacts are demo data with reserved example numbers.",
      shots: [
        { src: P("zilo-pa", "screenshots/telegram-panel.webp"), caption: "Telegram control panel: live status and the full command surface.", kind: "phone" },
        { src: P("zilo-pa", "screenshots/ai-roundtrip.webp"), wide: true, caption: "Real AI round-trip through Groq with the OpenRouter fallback configured, plus the 230-test run.", kind: "wide" },
        { src: P("zilo-pa", "screenshots/task-center.webp"), caption: "Task centre: priority counts, open tasks and their deadlines.", kind: "phone" },
        { src: P("zilo-pa", "screenshots/review-queue.webp"), caption: "Review queue: an ambiguous request is held for confirmation with its confidence score.", kind: "phone" },
      ],
      links: [],
    },

    {
      id: "ai-clipping-studio",
      name: "AI Clipping Studio",
      tagline: "Turns a long video into vertical, captioned clips on your own laptop.",
      tag: "Video tool",
      status: "Completed",
      cover: P("ai-clipping-studio", "cover.webp"),
      card:
        "Paste a video link, approve the estimated cost, and get 1080×1920 captioned clips rendered locally with FFmpeg. Speech-to-text and moment selection are the only cloud calls.",
      shortStack: "FastAPI, React + Vite, Tailwind, FFmpeg, yt-dlp, SQLite",
      stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "React 18", "Vite", "Tailwind CSS", "FFmpeg", "yt-dlp"],
      summary:
        "A local-first desktop-style web tool for turning long videos — talks, podcasts, streams — into short vertical clips with burned-in captions, the format short-form platforms expect. Everything heavy runs on the machine, including rendering.",
      problem:
        "Making clips by hand means scrubbing hours of footage, cutting, reframing to 9:16, writing captions and exporting — for each clip. Cloud editors charge per minute and upload private footage.",
      solution:
        "A single FastAPI process serves a React app and runs a job pipeline: download, probe, transcribe in chunks, pick the strongest moments, render with FFmpeg, then verify the output. The user approves an estimated cost before any paid AI call.",
      features: [
        "Cost-estimate gate before the paid speech-to-text and clip-selection steps",
        "Download with yt-dlp and inspect real duration and resolution with ffprobe",
        "Chunked transcription so long videos do not blow a single request",
        "AI moment selection with a score, reason and transcript excerpt per clip",
        "FFmpeg render to 1080×1920 with burned-in captions and a QC check on the result",
        "Project, clip and export dashboards, usage log and provider settings",
        "Runs on a 4 GB laptop: one worker, one FFmpeg thread, no GPU, no Docker",
      ],
      technical: [
        "Local-only server bound to 127.0.0.1, with SSRF guards on anything it fetches and no shell interpolation of user input.",
        "Jobs run through a small job manager with statuses, so a long render does not block the UI.",
        "Export verification checks the finished file rather than trusting the render command.",
      ],
      contribution:
        "Built the backend pipeline, the database schema, the React interface and the local run scripts end to end, with a 150-test pytest suite.",
      engineering: [
        "A real rendered clip exists in the studio's export history (1080×1920 MP4).",
        "Designed explicitly for weak hardware, since it was developed on a Celeron with 4 GB RAM.",
      ],
      evidence:
        "Captured from the running studio with its real local database. The export shown is an actual MP4 rendered by the pipeline (1080×1920). The interface reports job outcomes truthfully, including a job interrupted by an application restart — nothing is hidden.",
      shots: [
        { src: P("ai-clipping-studio", "dashboard.webp"), wide: true, caption: "Studio dashboard: projects, detected moments, completed exports and measured AI spend.", kind: "wide" },
        { src: P("ai-clipping-studio", "exports.webp"), wide: true, caption: "Export studio showing a finished 1080×1920 clip with its duration, size and download action.", kind: "wide" },
        { src: P("ai-clipping-studio", "new-project.webp"), caption: "New project form with clip count, duration limits, aspect ratio and caption presets.", kind: "wide" },
        { src: P("ai-clipping-studio", "usage.webp"), caption: "Usage log: what each transcription and selection step cost.", kind: "wide" },
        { src: P("ai-clipping-studio", "providers.webp"), caption: "Provider settings for the speech-to-text and clip-selection service.", kind: "wide" },
      ],
      links: [],
    },

    {
      id: "lumen",
      name: "Lumen",
      tagline: "A browser-agent extension that does the clicking, and shows its work.",
      tag: "Browser extension",
      status: "Completed",
      cover: P("lumen", "cover.webp"),
      logo: P("lumen", "logo.webp"),
      card:
        "A Chrome side-panel agent that reads the page you are on, carries out a task step by step, and streams each step back so you can see what it did. Bring your own model.",
      shortStack: "Chrome MV3, service worker, offscreen worker, OpenAI-compatible APIs",
      stack: ["Chrome Extension MV3", "JavaScript", "Service worker", "Offscreen document", "Web Worker", "OpenAI-compatible APIs"],
      summary:
        "Lumen is a Chrome extension that opens in the side panel. You describe a task such as extracting every pricing plan on a page, and it plans, acts on the page and reports the result with the steps it took. It talks to any OpenAI-compatible endpoint.",
      problem:
        "Browser agents are opaque: they click things and hand back an answer with no record of what they touched, and they usually require an account with one vendor.",
      solution:
        "A side-panel agent with a visible step log, an explicit permission model, and a provider-agnostic connection screen so the user's own key and base URL are used. Long-running work runs off the UI thread so the panel stays responsive.",
      features: [
        "Side panel interface with a step log that expands to show each action",
        "Works with any OpenAI-compatible endpoint, including a local one",
        "Permission and injection controls for what the agent may touch",
        "Settings for provider, appearance, behaviour, shortcuts and data",
        "Runs without a build step: load the folder as an unpacked extension",
      ],
      technical: [
        "MV3 architecture: side panel UI talks to a service worker, which drives an offscreen document and a Web Worker for long model calls so the worker is not killed mid-task.",
        "Plain HTTP endpoints are only accepted for localhost and private addresses; credentials embedded in URLs are rejected.",
        "The API key is stored in the extension's own storage and only sent to the configured base URL.",
      ],
      contribution:
        "Built the extension architecture, the side-panel UI, the agent loop and the settings and permission surfaces.",
      engineering: [
        "148 automated tests pass.",
        "The UI is rendered and captured from the real extension pages in a headless browser.",
      ],
      evidence:
        "Captured from the extension's actual side panel and options pages with a local demo model, so nothing private is shown.",
      shots: [
        { src: P("lumen", "screenshots/sidepanel.webp"), caption: "Side panel: a task runs with its steps visible, then reports the result.", kind: "phone" },
        { src: P("lumen", "screenshots/options.webp"), caption: "Connection settings: provider, endpoint mode, key handling and model.", kind: "wide" },
        { src: P("lumen", "screenshots/permissions.webp"), caption: "Permission controls for what the agent may do on a page.", kind: "wide" },
      ],
      links: [],
    },

    {
      id: "examgenzhub",
      name: "ExamGenZHub",
      tagline: "Computer-based exams for a whole school from one offline laptop.",
      tag: "School platform",
      status: "Completed",
      cover: P("examgenzhub", "cover.webp"),
      card:
        "One laptop runs the server; students join from phones and laptops on the school's Wi-Fi. Staff import papers from Word, assign them to classes, run the exam and release results.",
      shortStack: "FastAPI, SQLite, React, python-docx",
      stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "React", "React Router", "Lucide", "python-docx"],
      summary:
        "An offline-first exam system for schools with unreliable or no internet. A single FastAPI process serves both the API and the built React app, stores everything in one SQLite file, and gives staff an admin console and students a simple exam screen.",
      problem:
        "Schools that want computer-based tests usually need internet, a hosted database and per-device installs. In practice the network drops mid-exam and results are lost.",
      solution:
        "One executable-ish bundle on the invigilator's laptop serves the LAN. Papers are imported from DOCX, assigned to classes, and attempts are saved as students answer so a dropped device does not lose work.",
      features: [
        "Admin console: dashboard, students, classes, exams, live sessions, results, retakes, backups and settings",
        "DOCX import with a review step before a paper goes live",
        "Exam assignment to specific classes",
        "Student side in the browser with autosaved answers",
        "Results withheld from students until the school releases them",
        "Covers show correct answers only to staff",
      ],
      technical: [
        "One server serves the API and the compiled SPA, so students need no install and no internet.",
        "Server status page lists the exact LAN address students should open.",
      ],
      contribution:
        "Built the backend, the database model, the DOCX import pipeline and the full React admin and student interfaces.",
      engineering: [
        "Seeded demo school: 48 students, 3 classes, 57 active exams.",
        "Built for a 4 GB laptop and a phone-only student device base.",
      ],
      evidence:
        "Captured from the running server against its seeded demo database (Demo School).",
      shots: [
        { src: P("examgenzhub", "admin-dashboard.webp"), caption: "Examination control centre: active exams, students online and school setup.", kind: "wide" },
        { src: P("examgenzhub", "admin-exams.webp"), caption: "Exam library with status filters and assign and archive actions.", kind: "wide" },
        { src: P("examgenzhub", "admin-students.webp"), caption: "Student records per class.", kind: "wide" },
        { src: P("examgenzhub", "admin-import.webp"), caption: "Importing a paper from Word, with review before publishing.", kind: "wide" },
        { src: P("examgenzhub", "landing.webp"), caption: "Server home page: connection status and the address students open on their devices.", kind: "wide" },
      ],
      links: [],
    },

    {
      id: "nadiai",
      name: "NadiAI",
      tagline: "A Naira-billed AI gateway with one key for many models.",
      tag: "AI platform",
      status: "In development",
      cover: P("nadiai", "cover.webp"),
      card:
        "A prepaid wallet in Naira in front of frontier and private models, exposed as one OpenAI-compatible API. Every request is metered down to the token and settled against the wallet.",
      shortStack: "Next.js 16, React 19, Prisma, SQLite/Postgres, Paystack",
      stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "SQLite / PostgreSQL", "Tailwind CSS", "Paystack"],
      summary:
        "NadiAI is a gateway that lets developers in Nigeria pay for frontier AI models in Naira through one API key, instead of juggling foreign cards and multiple upstream accounts. It shows the exact cost of every message.",
      problem:
        "Getting access to frontier models usually means a foreign-currency card, several vendor accounts and per-vendor keys. Small Nigerian developers are priced out by friction before cost.",
      solution:
        "One wallet, one key. Developers top up in Naira, create keys and call an OpenAI-compatible endpoint. The platform holds the upstream key, applies a margin, and settles each request against the wallet with exact integer money math.",
      features: [
        "Prepaid Naira wallet with a top-up flow and transaction history",
        "OpenAI-compatible chat completions endpoint with streaming",
        "Playground that shows model choice and the Naira cost per message",
        "API key management and usage logs",
        "Model catalogue with in and out prices per model",
        "Admin console for pricing, upstream health and deposits",
        "Billing that never lets the wallet go negative",
      ],
      technical: [
        "Money is stored as integer nano-USD so rounding never drifts.",
        "The upstream key stays on the server; prompt and response bodies are not stored.",
        "Sessions are httpOnly cookies; keys are shown with a clear secret-handling model.",
      ],
      contribution:
        "Built the app: schema, wallet ledger, auth, gateway, playground and admin console, with tests for money and settlement.",
      engineering: [
        "Exact per-token billing tested with unit tests for the money and settlement paths.",
        "Clearly labelled demo environment — the balance and developer shown are seeded demo data.",
      ],
      evidence:
        "Captured from the running app in its demo environment, which is labelled as such in the interface. The model catalogue shown is the app's demo catalogue.",
      shots: [
        { src: P("nadiai", "dashboard.webp"), caption: "Developer dashboard: Naira wallet, spend and API keys.", kind: "wide" },
        { src: P("nadiai", "playground.webp"), wide: true, caption: "Playground: choose a model and see its Naira in and out pricing.", kind: "wide" },
        { src: P("nadiai", "api-keys.webp"), caption: "API key management.", kind: "wide" },
        { src: P("nadiai", "billing.webp"), caption: "Billing and top-up.", kind: "wide" },
        { src: P("nadiai", "models.webp"), caption: "Model catalogue and pricing.", kind: "wide" },
        { src: P("nadiai", "cover.webp"), caption: "Landing page: the Naira-first positioning and API example.", kind: "wide" },
      ],
      links: [],
    },

    {
      id: "shadow-walker",
      name: "Shadow Walker (PWA rebuild)",
      tagline: "Turning a single-file browser game into an installable, offline-first PWA.",
      tag: "Game engineering",
      status: "Completed",
      cover: P("shadow-walker", "gameplay.webp"),
      card:
        "A maintainable rebuild of an existing browser platformer: 3D low-poly presentation, real offline play and a 37-check automated verification harness that runs the game in headless Chrome.",
      shortStack: "Zero-dependency build, Canvas 2D, WebGL, service worker, Playwright",
      stack: ["JavaScript", "Canvas 2D", "WebGL", "Service worker", "Node build script", "Playwright / CDP"],
      summary:
        "The original game at alonedev-lmp.github.io/Shadow-Walker is a single-file browser platformer. This project rebuilds it as a structured, installable progressive web app with an offline cache and a low-poly 3D presentation — and a verification harness that actually plays it.",
      problem:
        "A single-file game is hard to maintain, does not install, and breaks offline. Worse, there is no automated way to know whether a change broke the game.",
      solution:
        "Split the source into modules and inline them into a hashed build, render the scene in 3D, register a service worker for offline play, and verify the whole thing by driving a real headless browser through the game.",
      features: [
        "Installs as a PWA and plays offline after the first load",
        "3D low-poly scene with a 2D fallback",
        "Touch controls on mobile with a landscape orientation guard",
        "Shop and skins, sectors and menu flow",
        "Automated verification of menu, gameplay, win, fail, shop, offline reload and mobile",
      ],
      technical: [
        "Zero runtime dependencies: a Node build script produces the deployable bundle.",
        "The verification harness uses the Chrome DevTools Protocol to check service-worker control and confirm an offline reload makes no unexpected network calls.",
      ],
      contribution:
        "Built the rebuild: modular project structure, the 3D renderer and PWA packaging, and the 37-check verification harness.",
      engineering: [
        "37/37 end-to-end checks pass, including offline reload and a mobile-landscape run.",
        "The game design itself is credited to the original author; the engineering here is the rebuild, the PWA layer and the test harness.",
      ],
      evidence: "Screenshots are generated by the project's own verification run in headless Chrome.",
      shots: [
        { src: P("shadow-walker", "menu.webp"), caption: "Title screen with sectors, shop and settings.", kind: "wide" },
        { src: P("shadow-walker", "gameplay.webp"), caption: "Gameplay with the 3D low-poly scene, exposure and dash meters.", kind: "wide" },
        { src: P("shadow-walker", "mobile.webp"), caption: "Mobile landscape run with touch controls.", kind: "wide" },
      ],
      links: [
        { label: "Original game", href: "https://alonedev-lmp.github.io/Shadow-Walker/", external: true },
      ],
    },
  ];

  // Smaller builds kept for breadth; not expanded into case studies.
  window.SECONDARY_PROJECTS = [
    { name: "Channel replicator", tag: "Automation", blurb: "Copies new posts from a source Telegram channel to a destination channel where permissions allow, with a pause, filters, stats and health panel." },
    { name: "Face Attendance Pro", tag: "Computer vision", blurb: "Recognises a person on a webcam and logs attendance with a timestamp." },
    { name: "Prime Healthcare & NaijaRoots", tag: "Web design", blurb: "Two responsive landing pages built with Next.js, React and Tailwind. Prime Healthcare is a redesign exercise and is not affiliated with the company." },
    { name: "Zilo Music", tag: "Android", blurb: "An offline Android music player with on-device scanning and a local library cache." },
    { name: "HouseFinder NG", tag: "Desktop app", blurb: "Collects Nigerian property listings, filters by budget and location and scores how legitimate each one looks." },
    { name: "AI chatbot for schools", tag: "AI platform", blurb: "Teachers upload lesson notes and set a tutor persona; answers vary per student so copied answers are easy to spot." },
    { name: "Capital Nights: Abuja", tag: "Multiplayer", blurb: "A multiplayer game built on Colyseus, Express and Phaser with a React client." },
  ];
})();
