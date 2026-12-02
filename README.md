# Bible Arena

Bible Arena is a multilingual Bible reading, study, devotional, learning, audio, and AI-assisted Scripture web application. The project is designed to make Scripture easier to read, study, search, listen to, and interact with across English and local languages.

**Idoma is the first major local-language priority.** Written local-language Scripture and voice/audio are core product requirements rather than optional extras.

> **Current status (2026-12-02):** Bible Arena is under active development. The live production catalogue contains five active, rights-verified English editions: KJV (31,102 verses), WEB (31,098), ASV (31,086), BSB (31,086), and YLT (31,102), for 154,474 verse rows in total. The active Reader supports version selection and translation-specific local corpora for the five editions. Red-letter annotation work currently covers 423 selected verses per edition in John (2,115 edition/verse entries); this is not yet a complete annotation of every spoken word of Jesus, and semantic review is still ongoing. Reader styling has a dedicated stylesheet import for the red-letter spans. The latest fully green GitHub verification recorded in the project log passed 471 tests, API type-check, full TypeScript checking, and production build on commit `419fe8d`; later red-letter corrections have not yet received a fresh full run. Vercel currently reports an account build-rate-limit failure, so deployment of the newest changes is not confirmed. Several local languages are configured in the catalogue, but catalogue entries do not prove that licensed Bible texts are available. The complete authorized Idoma Bible text has not been imported, and paid GPU hosting for Idoma ASR remains postponed. The active application includes Bible Reader, Verse Study, Topic Study, bookmarks, verse-linked personal notes, Daily Devotion, and the starter Bible Arena Challenge.

## Documentation

- [Product Requirements Document](docs/PRODUCT_REQUIREMENTS.md) — what Bible Arena is building and why.
- [Implementation Roadmap](docs/IMPLEMENTATION_ROADMAP.md) — phased development plan and current priorities.
- [Beginner Project Guide](docs/BIBLE_ARENA_BEGINNER_PROJECT_GUIDE.md) — build story, challenges, lessons, important files, errors/fixes, and beginner-friendly explanations.
- [Project Activity Log](docs/PROJECT_LOG.md) — chronological record of implementation, decisions, challenges, tests, and handovers.
- [Reusable English Version Import Guide](docs/REUSABLE_ENGLISH_VERSION_IMPORT.md) — offline preparation and validation workflow for new English editions.
- [English Version Integration Notes](docs/ENGLISH_VERSION_IMPORT_IMPLEMENTATION_NOTES.md) — verified Reader data path and import requirements.
- [English Version Rights Review](docs/ENGLISH_BIBLE_VERSION_RIGHTS_REVIEW.md) — source and redistribution-rights review for planned editions.
- [English Edition Master Register](docs/ENGLISH_VERSION_MASTER_REGISTER.md) — one deduplicated list of existing and requested English editions.
- [Agent Instructions](AGENTS.md) — required workflow, safety rules, and documentation duties for AI coding agents.

## Core goals

- Read Scripture with book/chapter/verse navigation.
- Support multiple Bible languages and translations without confusing the two concepts.
- Provide study tools, topics, devotionals, notes, bookmarks, challenges, and progress tracking.
- Keep verified Scripture clearly separate from AI-generated explanation.
- Support local-language text and voice/audio, beginning with Idoma.
- Grow through a modular architecture rather than rebuilding the application for each new feature.

## Technology

- **Frontend:** React 19 + TypeScript
- **Build tool:** Vite 7
- **Routing:** React Router
- **Database/backend services:** Supabase / PostgreSQL
- **Tests:** Vitest
- **Source control:** GitHub
- **Web deployment:** Vercel
- **Idoma ASR baseline:** Meta OmniASR
- **ASR deployment integration:** Runpod Serverless code retained as a hosting option; live paid deployment is postponed
- **Audio normalization:** FFmpeg / libsndfile

## Project structure

```text
bible-arena/
├── api/
│   └── voice/idoma/
│       ├── transcribe.ts        # Secure Vercel proxy to Runpod
│       └── transcribe.test.ts   # Proxy/API tests
├── src/
│   ├── components/              # Reusable UI components
│   ├── data/                    # Verified starter challenge content
│   ├── features/                # Study, devotion, topic, and challenge features
│   └── services/                # Browser/application service logic
├── ml/
│   └── idoma-asr/
│       └── service/
│           ├── app.py           # OmniASR loading/audio/transcription logic
│           ├── handler.py       # Runpod Serverless worker entry point
│           ├── requirements.txt # Python dependencies
│           ├── Dockerfile       # Service-local container recipe
│           └── test_app.py      # ASR service tests
├── docs/                        # Product, roadmap, and learning documentation
├── Dockerfile                   # Root Runpod deployment container recipe
├── package.json                 # Frontend dependencies and commands
├── tsconfig.api.json            # Strict type-checking for server API source
├── vercel.json                  # Vercel routing configuration
└── README.md                    # Repository front door
```

The exact repository contains additional files beyond this overview. The structure above highlights the files most important to understanding the current application and Idoma voice work.

## Prerequisites

For normal frontend development, install Node.js with npm and Git. For local Idoma ASR development, also install Python 3.11, FFmpeg, and system audio support compatible with `libsndfile`.

A Supabase project is required for database-backed application features. GPU infrastructure is only needed when running the speech model in a suitable inference environment.

## Install and run the frontend

```bash
git clone https://github.com/ejembiedwin36-oss/bible-arena.git
cd bible-arena
npm install
npm run dev
```

Vite will print the local address to open in your browser.

## Available frontend commands

```bash
npm run dev            # Start development server
npm run build          # Create a production frontend build
npm run preview        # Preview the production build locally
npm test               # Run Vitest once
npm run test:watch     # Run Vitest in watch mode
npm run typecheck:api  # Strictly type-check server-side API source
```

GitHub CI also checks Python script syntax, server-side API TypeScript, the web/API tests, and the production application build.

## Environment variables

Bible Arena uses external services such as Supabase and, if the retained Runpod deployment path is activated later, a protected Runpod ASR endpoint. Keep private credentials in environment variables or deployment-platform secret storage.

**Never commit real API keys, passwords, access tokens, payment information, or service-role secrets to GitHub.**

The Idoma ASR browser service calls Bible Arena's same-origin route:

```text
/api/voice/idoma/transcribe
```

The Vercel server function at `api/voice/idoma/transcribe.ts` owns the Runpod authentication. It requires these server-side environment variables only when a real Runpod endpoint is deployed:

```text
IDOMA_ASR_RUNPOD_ENDPOINT_ID
RUNPOD_API_KEY
```

A Runpod API key must never be placed in React/browser code or in a public repository.

## Idoma speech-recognition service

The implemented speech path is designed as:

```text
User microphone
  → Bible Arena recorder
  → /api/voice/idoma/transcribe
  → protected Vercel server-side proxy
  → Runpod Serverless worker
  → OmniASR
  → transcript
  → Bible Arena
```

Important files include `src/components/IdomaVoiceInput.tsx`, `src/services/idomaRecorder.ts`, `src/services/idomaAsr.ts`, `api/voice/idoma/transcribe.ts`, `api/voice/idoma/transcribe.test.ts`, `ml/idoma-asr/service/app.py`, and `ml/idoma-asr/service/handler.py`.

The browser/server proxy currently limits an audio request to **4 MB**. The recording UI targets short speech clips with a 30-second recording limit. The external Idoma code used by standards/integrations is `idu`; do not confuse it with the project's earlier internal `id` code, because ISO `id` normally refers to Indonesian.

## Run the ASR service locally

```bash
cd ml/idoma-asr/service
python -m pip install -r requirements.txt
```

The deployment handler is intended for Runpod Serverless. Model downloads can be large, and local inference requirements depend on the machine. Do not assume a normal laptop will provide the same performance as a GPU worker.

## Docker / Runpod deployment

The root `Dockerfile` exists because Runpod's GitHub deployment flow expects an easily discoverable container recipe. It installs the required audio libraries and Python packages, copies `app.py` and `handler.py`, and starts the Runpod worker handler.

The Runpod endpoint is **not currently live**. Deployment was stopped before adding credit or a payment method because GPU execution is paid. No production Runpod endpoint was activated and the project did not incur Runpod charges. A Hugging Face Spaces compute route was also investigated, but the required Gradio/Docker path shown during setup required a paid plan. Voice/audio remains a core Bible Arena requirement; only hosting is postponed.

## Bible study integration

Bible Arena now has a connected study journey built around exact verse IDs:

- Bible Reader → exact Verse Study.
- Verse Study → surrounding chapter context.
- Verse Study ↔ verified Topic Study mappings and related Scriptures.
- Verse Study ↔ bookmarks.
- Verse Study ↔ verse-linked personal notes, including loading, updating, and deleting a saved reflection.
- Bookmarks and verse-linked Notes → exact Verse Study or wider chapter context.

This establishes a coherent navigation/data foundation while the project continues to verify and consolidate its Bible data model.

## Daily Devotion

The active `/devotion` route now renders the Daily Devotion feature rather than a placeholder. It is designed to load the devotion for the user's local date, display its linked Scripture, reflection question and prayer, and let a signed-in user mark the devotion complete.

The feature deliberately does **not** invent a devotion or placeholder Scripture when verified content is unavailable. Database/provider details are not exposed as raw user-facing errors.

Schema clarification (read-only production check, 2026-12-02): the live database contains `devotions`, `devotion_scriptures`, and `devotion_completions`; it does not contain a table named `daily_devotions`. The feature's exact query/provider mapping and availability of published, verified devotion records still need to be checked against these live table names. No speculative schema change was made. Until that mapping and content are confirmed, the page may correctly show its safe unavailable/not-published fallback.

## Bible Arena Challenge

The active `/arena` route now renders the starter Bible Arena Challenge rather than a placeholder. The starter challenge uses separated question data, multiple-choice answers, score/feedback, Scripture references, chapter navigation, result display, and restart behavior.

Automated checks protect basic challenge-data integrity, including ensuring that a correct answer is present among the choices and that Scripture navigation targets are defined.

## Bible content and licensing

Bible Arena does not treat publicly viewable Bible text/audio as automatically reusable content. Translation/API access, redistribution rights, audio rights, and machine-learning training rights may differ.

**Current production Scripture catalogue (read-only check, 2026-12-02):** five active, rights-verified English editions are present in `bible_versions` and `bible_verses`: KJV (31,102), WEB (31,098), ASV (31,086), BSB (31,086), and YLT (31,102), totalling 154,474 verse rows. Edition-specific verse counts differ; do not force all editions into an identical verse-key set. The five catalogue entries are marked active and rights-verified in the live database. That database flag is a project record and does not replace retaining source/licensing evidence.

The Idoma Common Language Bible (`Ubáyíbu kú Idɔma / IFBCL`) has been identified as a target written resource, but the complete authorized text has not yet been loaded into Bible Arena. Do not add scraped copyrighted verses as placeholders.

## Red-letter words of Jesus

The active Reader has translation-specific red-letter corpora for KJV, WEB, ASV, BSB, and YLT. The current selected annotation set contains 423 verses per edition (2,115 edition/verse entries), focused on the Gospel of John. The spans are source-aligned against the corresponding production verse text and are designed to leave speaker attributions, narration, and other speakers' replies black. The stylesheet import needed to apply the red-letter styling in the active Reader was corrected on 2026-12-02. This is a substantial but incomplete annotation set: do not claim that every Jesus quotation in John or the whole Bible is finished. Continue semantic review and expand book by book, with exact-text and span-boundary regression tests.

## Testing and deployment

Run the web/API test suite with `npm test` and strict server-side API type-checking with `npm run typecheck:api`.

The Idoma proxy tests cover request/configuration guards and mocked provider success/failure behavior. Passing mocked integration tests does **not** prove real Idoma transcription accuracy; genuine Idoma recordings are required for that measurement.

The Daily Devotion and starter Bible Arena Challenge routes are part of the active application. Historical deployment success does not establish that the newest red-letter changes are deployed. As of 2026-12-02, the latest Vercel status reports an account build-rate-limit failure; the newest deployment is therefore unconfirmed.

## Security rules

- Never put private cloud/API credentials in browser source.
- Never commit `.env` secrets.
- Keep Runpod credentials server-side if that deployment path is activated.
- Reject unsuitable/oversized requests before spending GPU resources where possible.
- Apply Supabase access controls/RLS where appropriate.
- Keep private notes and user data protected.
- Give third-party integrations only the permissions they need.
- Do not copy or train on copyrighted Bible/audio resources without the required rights.

## Current development priorities

1. Run fresh verification against the latest red-letter code/data corrections: `npm test`, `npm run typecheck:api`, `npx tsc --noEmit`, and `npm run build`. The latest fully green recorded run (471 tests) predates the latest corrections; do not report those checks as currently passing until rerun.
2. Verify the red-letter rendering in the actual `/bible` Reader for all five editions, including light and dark themes.
3. Continue semantic review and annotation expansion beyond the current 423 selected John verses per edition. Preserve exact translation wording and keep narration/other speakers black.
4. Keep the five existing English editions working. Pursue written app-distribution permissions for Amplified, TPT, and Good News Translation; do not import their complete texts until rights are secured.
5. Keep README, PRD, roadmap, project log, and beginner guide synchronized with verified implementation status.
6. Continue the read-only Supabase schema/security review. Investigate advisories before proposing any production RLS, grants, function, index, or schema changes; obtain owner approval before making production changes.
7. Continue legitimate licensing/content-access work for written Idoma Scripture and audio. The complete authorized Idoma Bible text is not yet loaded.
8. Keep the Idoma voice/OmniASR integration ready while evaluating a suitable hosting path; do not activate paid GPU infrastructure without explicit approval. When hosting is approved, test with genuine Idoma speech and measure real accuracy.
9. Expand Bible Arena challenge content, reading plans, book guides, AI assistance, and audio features without presenting planned work as complete.

## Contributing / development discipline

Keep changes small and understandable. Before merging important work, run relevant tests, avoid committing secrets, document new environment requirements, update the beginner guide after meaningful decisions/errors/lessons, and update this README when setup/run/deployment instructions change.

## Project status disclaimer

Bible Arena is an active development project. Features described as goals are not automatically implemented or production-ready. Repository documentation should always distinguish planned work, implemented infrastructure, deployed services, licensed content, and tested functionality.
