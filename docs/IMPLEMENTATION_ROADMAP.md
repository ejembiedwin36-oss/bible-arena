# Bible Arena — Implementation Roadmap (IRM)

**Version:** 1.1  
**Status:** Living implementation plan

Bible Arena is built in phases so the foundation remains understandable and maintainable as features are added.

## Development order

`Foundation → User Experience → Bible Core → Study → Personal Features → AI → Audio/Voice → Multilingual Expansion → Advanced Features`

## Phase 1 — Project foundation

Set up the React/TypeScript frontend, Supabase connection, database foundation, project structure, environment configuration, security boundaries, and deployment structure.

**Deliverable:** working application shell and reliable development foundation.

## Phase 2 — UI system and navigation

Create typography, layout, reusable components, responsive navigation, and main page structure for Home, Bible, Explore, Devotion, Bible Arena, Notes, Bookmarks, AI, Progress, Profile, and Settings.

**Deliverable:** coherent desktop/mobile application experience.

## Phase 3 — Bible reader foundation

Build the book/chapter/verse experience, language selector, Bible-version selector, and Supabase catalogue integration. Keep language and Bible version as separate concepts.

**Deliverable:** working Bible-reading architecture using only content Bible Arena is permitted to distribute.

## Phase 4 — Bible study features

Build book guides, verse study, related Scripture, topic exploration, and verified-content boundaries.

**Deliverable:** Bible learning and study experience.

## Phase 5 — Personal user features

Build authentication, notes, bookmarks, highlights, profile, privacy controls, and user preferences.

**Deliverable:** personal Bible workspace.

## Phase 6 — Devotion and progress

Build daily devotion, history, completion tracking, reflection, reading/study progress, streaks, statistics, and reading plans.

**Deliverable:** structured daily engagement and progress experience.

## Phase 7 — Bible Arena learning

Build questions, categories, difficulty levels, scoring, achievements, and later leaderboard/multiplayer foundations.

**Deliverable:** interactive Bible-learning experience.

## Phase 8 — AI Bible assistant

Add Scripture-grounded explanation, question answering, topic discovery, and study assistance. Verified Scripture must remain separate from generated explanation.

**Deliverable:** useful AI assistance without presenting generated wording as Scripture.

## Phase 9 — Audio and local-language voice

Build Scripture audio architecture and local-language voice interaction. Idoma is the first ASR priority.

Current Idoma ASR path:

`Browser microphone → Bible Arena frontend → secure server-side proxy → Runpod Serverless → OmniASR → transcript → Bible Arena`

Current implementation work includes microphone recording, frontend ASR service code, OmniASR inference code, a Runpod handler, and Docker deployment files.

Remaining work includes completing the Runpod endpoint, implementing the protected web-app proxy, end-to-end testing, and measuring real Idoma accuracy.

## Phase 10 — Multilingual content expansion

Expand legitimately licensed Scripture/content support across Idoma, Igbo, Yoruba, Hausa, Tiv, Igala, Efik/Calabar/Cross River coverage, and future languages.

**Important:** a language catalogue entry is not equivalent to licensed Bible content.

## Phase 11 — Production hardening

Add stronger automated tests, monitoring, error handling, accessibility checks, performance work, deployment documentation, secret management, database policy review, and recovery procedures.

## Phase 12 — Advanced features

Potential future work includes offline experiences, community/sharing, multiplayer Bible Arena, richer audio, additional language technology, and sustainable product/business features compatible with content licences.

## Current priority — 2026-12-30

The English-edition import milestone has advanced: KJV, WEB, ASV, BSB, and YLT are present in the live production catalogue, active, and marked rights-verified. The immediate owner-directed priority is now to stabilize and complete the red-letter Reader work before moving to unrelated feature expansion.

1. **Active Reader gate repair — code and CI complete on PR #19:** the production `/bible` route uses `BibleReader` in `src/App.tsx`, not the separate `BibleReaderPanel`. The active component now uses the shared corpus registry to enable KJV, WEB, ASV, BSB, and YLT. The latest PR head passed both CI workflows: 29 test files, 477 tests, API type-check, full TypeScript check, and production build. PR #19 remains unmerged pending owner review and visual acceptance.
2. **Reader visual verification:** after an approved production release, confirm the red-letter styling is visible in the actual active Reader for KJV, WEB, ASV, BSB, and YLT in light and dark themes. The missing stylesheet import was corrected on 2026-12-02, but the latest visual result must be checked in the running application.
3. **Red-letter semantic expansion:** continue reviewing Jesus' direct speech beyond the current 423 selected verses per edition in John. Work chapter/book by chapter/book, compare every annotation to its own edition's source text, and add exact regression tests. Do not describe the current set as a complete annotation of John or the whole Bible.
4. **Documentation synchronization:** keep README, this roadmap, the PRD, project log, and beginner guide aligned with verified implementation and deployment evidence.
5. **Additional English editions:** preserve the five existing editions. Obtain written app-distribution permissions for Amplified, TPT, and Good News before importing full text; source availability alone is not permission.
6. **Production hardening:** continue read-only schema, RLS, function, index, and access-policy review. Obtain explicit owner approval before any production database/security change.
7. **Idoma:** continue legitimate access/licensing work for the complete Idoma Bible text. Keep the ASR integration ready, but do not deploy paid GPU hosting without explicit approval. Real accuracy requires genuine, representative Idoma recordings.
8. **Broader roadmap:** continue book guides, reading plans/progress, expanded challenge content, AI Bible assistance, and authorized Scripture audio after the immediate Reader verification/annotation milestone.

### Current release blockers

- Visual acceptance is still required in the running preview for KJV, WEB, ASV, BSB, and YLT in both light and dark themes; automated tests cannot replace this browser check.
- PR #19 has passing CI and a READY Vercel preview, but remains unmerged. Production release requires owner approval.
- Red-letter coverage remains a selected set, not a complete Bible-wide annotation.
- Amplified, TPT, Good News, and Idoma text remain dependent on confirmed rights and source validation.

### Verified PR #19 status — 2026-12-30

- PR #19 (`fix/active-reader-red-letter-five-editions` → `main`) remains open and has no submitted reviews or inline review threads at the latest check.
- Latest branch commit: `59ceb3c80bc37164f926ce6d75e1ddc0fa9f0eb7` (documentation-only follow-up).
- CI and Reader verification passed on the preceding code-bearing commit; the latest docs-only commit has a successful Vercel preview at `https://bible-arena-gbbfamxil-edwin-ejembi.vercel.app`.
- This preview is not production. The production deployment and Supabase database have not been modified by this PR.
- The CI audit report identified 12 affected package entries (5 moderate, 5 high, 2 critical): critical `vitest`/`tinypool`; high `@vercel/node`, `@fastify/busboy`, `path-to-regexp`, `tar`, and `undici`; moderate `@vercel/static-config`, `@vitest/mocker`, `ajv`, `glob`, and `minimatch`. Direct-package remediation requires major-version compatibility work. No automatic or force upgrade has been run.
- The Vite build still reports a main-chunk size warning of approximately 562 kB; performance optimization remains separate from this bug fix.

### Completion rule

Do not mark a roadmap item complete based only on code being committed. Record the exact evidence: tests, type checks, build, content/source audit, and deployment status as applicable.
