# Bible Arena — Product Requirements Document (PRD)

**Version:** 1.1  
**Status:** Living product definition  
**Product:** Bible Arena  
**Type:** Multilingual Bible reading, study, devotional, audio, learning, and AI-assisted Scripture platform

## 1. Product vision

Bible Arena is a multilingual Bible application designed to help people read, understand, study, listen to, search, and engage with Scripture. Local-language access is a core requirement, not an optional add-on. Idoma is the first major local-language priority.

The intended journey is:

`READ → UNDERSTAND → STUDY → LISTEN → SEARCH → ASK → REFLECT → GROW`

## 2. Problems to solve

Bible Arena addresses several problems:

- difficult passages can be hard for new readers to understand;
- Bible reading, study tools, devotionals, notes, audio, search, challenges, and AI assistance are often split across products;
- many users need Scripture experiences in languages they understand best;
- local languages such as Idoma have less digital speech support than major world languages;
- AI explanation must never be confused with actual Scripture;
- Bible text and audio require legitimate licensing and content rights.

## 3. Target users

Bible Arena is intended for beginner Bible readers, Bible students, church members, multilingual users, and people who want a structured Bible-learning experience.

Planned language coverage includes English, Idoma, Igbo, Yoruba, Hausa, Tiv, Igala, Efik/Calabar/Cross River coverage, and future languages.

## 4. Core product principles

### Scripture first

Bible text must remain clearly separated from AI explanations, study notes, commentary, and generated content.

### Accuracy first

The system must not invent Bible verses or references or present uncertain information as certain.

### Language accessibility

Local-language written Scripture and local-language voice/audio are core parts of the product. Showing a language name in a selector is not enough; actual authorized content and tested language support are required.

### Simple experience

The interface should be calm, clear, mobile-friendly, and approachable for both experienced and beginner users.

### Scalable architecture

Bible data, languages, users, AI, audio, devotionals, notes, bookmarks, challenges, and progress should remain modular so the product can grow without a full rebuild.

## 5. Main features

### Home dashboard

Welcome content, today's Scripture, devotion, continue-reading state, progress, quick actions, bookmarks, notes, streaks, and recommendations.

### Bible reader

Book/chapter/verse navigation, Bible version and language selection, readable verse display, font controls, dark mode, highlighting, bookmarks, notes, sharing, and Scripture audio where authorized.

### Bible version and language system

A Bible language and a Bible translation/version are different concepts. One language can have multiple translations. The data model and UI must preserve that distinction.

### Bible book guide

Book background, authorship/traditional authorship, historical context, audience, purpose, themes, summary, key chapters/verses, and related books.

### Verse study

Verified Scripture text plus clearly separated explanation, context, key words, speaker/audience information, historical setting, main message, application, related Scripture, topics, and AI assistance.

### Topic explorer

Allow users to search by themes and meaning and discover relevant topics, verified Scriptures, and studies.

### Daily devotion

Title, Scripture, message, explanation, reflection, prayer, related verses, audio where appropriate, completion tracking, saving, and history.

### Personal notes, bookmarks, and highlights

Private notes connected to Scripture/study content, saved verses/chapters/topics/devotions, and user-controlled highlight categories.

### Audio Bible and local-language voice

Support authorized human audio and appropriate text-to-speech, with playback controls. Local-language voice interaction is part of the Bible Arena mission. Idoma speech recognition is the first deployment target.

### AI Bible assistant

Support text and voice questions, Scripture explanation, topic discovery, and study assistance. AI-generated explanation must be visually and logically separated from verified Scripture text.

### Bible Arena challenges

Quizzes, challenges, scores, achievements, levels, and future leaderboards/multiplayer experiences.

### Progress and reading plans

Reading/study/devotion/challenge history, streaks, chapters/books completed, study time, scores, and structured reading plans.

### Prayer journal, profile, and settings

Private prayer tracking, user preferences, language/version choices, progress, privacy, theme, font, audio, and notification settings.

## 6. Technical requirements

- Responsive React/TypeScript frontend.
- Supabase/PostgreSQL-backed application data.
- Secure authentication and user-data access controls.
- Modular service architecture for Bible data, AI, audio, and future integrations.
- Environment variables for secrets; no private API keys in browser source.
- Server-side proxying for protected third-party services.
- GPU-backed speech inference can run separately from the normal web frontend.

## 7. Idoma requirements

The target Idoma experience should eventually allow a user to:

- read legitimately licensed Idoma Scripture;
- speak naturally in Idoma;
- receive an accurately measured transcription;
- use that transcription in Bible-related interactions;
- listen to authorized Idoma Scripture audio where rights permit.

The current external ASR baseline is Meta OmniASR. Its real Bible Arena Idoma accuracy must be benchmarked with genuine Idoma speech before production-quality claims are made.

## 8. Content and licensing requirements

Bible Arena must not scrape copyrighted Bible translations or audio merely because they are publicly viewable. API access, redistribution rights, audio rights, and ML-training rights are separate questions and must be handled explicitly.

## 9. Security requirements

- Protect user data and private notes.
- Protect API keys and cloud credentials.
- Use database access controls such as Supabase RLS where appropriate.
- Never expose Runpod or other private service keys in frontend code.
- Give third-party integrations only the permissions they require.

## 10. Product truth rule

Documentation and UI must distinguish implemented infrastructure from real available content. For example, listing Idoma in the catalogue does not mean Idoma Scripture has been licensed/imported, and deploying an ASR model does not prove production accuracy until it has been tested.


## 11. Current implementation baseline (verified 2026-12-02)

This section records the current state of the product so that requirements are not mistaken for completed features.

### Available English Scripture editions

The live production catalogue currently contains five active English editions:

| Edition | Production verse rows |
|---|---:|
| King James Version (KJV) | 31,102 |
| World English Bible (WEB) | 31,098 |
| American Standard Version (ASV, 1901) | 31,086 |
| Berean Standard Bible (BSB) | 31,086 |
| Young's Literal Translation (YLT) | 31,102 |
| **Total** | **154,474** |

The production catalogue marks all five editions active and rights-verified. Edition-specific verse counts and reference keys can differ. The application must preserve each edition's own text and reference structure rather than assuming every translation has an identical verse set.

### Implemented application areas

The active application includes the Bible Reader, version selection, Verse Study, Topic Study, bookmarks, verse-linked personal notes, Daily Devotion, and the starter Bible Arena Challenge. These features have implementation and test coverage, but their completeness, production data availability, and deployment status must be assessed separately.

### Red-letter words of Jesus — current scope

The active Reader uses separate red-letter annotation corpora for KJV, WEB, ASV, BSB, and YLT. The current selected scope is 423 annotated verses per edition in the Gospel of John, representing 2,115 edition/verse entries.

Requirements for this feature:

1. Highlight only the words actually spoken by Jesus in the selected translation.
2. Match annotation source text exactly to the corresponding edition's verse text.
3. Use valid, non-empty, in-range, non-overlapping character spans.
4. Keep narrator text, speaker attributions, and other speakers' replies unhighlighted unless the words are explicitly part of Jesus' speech.
5. Preserve punctuation and quotation boundaries consistently with the selected translation.
6. Keep each translation's annotation data independent; never reuse offsets from one edition for another.
7. Provide regression tests for exact speech, excluded speech, source text, and span boundaries.
8. Verify the actual Reader styling in light and dark themes; data correctness alone does not prove the red colour is visible.

The current 423-verse-per-edition set has passed a read-only source-text and span-structure comparison against the corresponding production verse rows. This does not establish that every verse in John has been annotated or that all speaker boundaries have received a complete manual semantic review. Annotation expansion remains in progress.

### Verification and deployment truth

The latest fully green verification recorded in the project log passed 471 tests across 29 test files, API type-check, full TypeScript checking, and production build on commit `419fe8d`. Subsequent red-letter source/test corrections were made after that checkpoint and still require a fresh complete verification run. Vercel currently reports an account build-rate-limit failure; the newest changes must not be described as deployed until a successful deployment is confirmed.

### Idoma status

The Idoma ASR integration code and secure proxy path are prepared, but live paid GPU hosting has been postponed. No production-quality Idoma transcription accuracy claim may be made without end-to-end testing on consented, representative Idoma speech. The complete authorized Idoma Bible text has not yet been imported.

## 12. Acceptance and release discipline

A feature is not considered production-complete solely because its UI or integration code exists. Completion evidence should identify:

- the implemented user journey and active route;
- the authorized content/data source;
- automated test results and the exact commit tested;
- type-check/build results where applicable;
- production deployment status, checked independently from GitHub CI;
- known limitations and the next exact action.

The product owner must approve production database/schema/security changes, paid infrastructure, and production deployment actions before they are performed.


### Live red-letter check — 2026-12-02 follow-up

The product owner's browser check reports that the currently published Reader displays Jesus' words in red for KJV and WEB, but not for ASV, BSB, or YLT. A read-only inspection of the current GitHub source confirms that separate John annotation corpora and version-specific loaders exist for all five editions; John 3:16 source text and red spans are present for ASV, BSB, and YLT and match the live production verse wording. The Reader code also includes those three abbreviations in its supported-version list.

The current Vercel status check on the ASV/BSB red-letter code commit reports an account build-rate-limit failure, with the target directing the account owner to Vercel's build-rate-limit upgrade page. Therefore, the most likely explanation for the observed difference is that the published site is serving an older deployment that predates the ASV/BSB/YLT corpus support. This is a deployment diagnosis based on the source and status evidence; it is not yet proof of the exact deployed bundle contents.

**Release requirement:** publish the latest main-branch build once the Vercel build-rate limit permits it, then visually verify John 3:16 for KJV, WEB, ASV, BSB, and YLT in the actual deployed Reader, in both light and dark themes. Do not mark the feature complete based only on source files or automated tests. No production database changes are required for this issue.


### Active Reader five-edition gate — 2026-12-30

A review of the production route identified that `/bible` is rendered by `BibleReader` in `src/App.tsx`. The separate `src/components/BibleReaderPanel.tsx` is not the active route used for this page. The active component was still gating red-letter rendering to KJV and WEB even though the shared corpus registry already contains translation-specific loaders for KJV, WEB, ASV, BSB, and YLT. This explains the observed mismatch between the corpus files and the live Reader controls.

A focused review branch changes the active route to use the shared corpus registry and adds regression coverage for all five supported editions plus unsupported-edition behavior. Automated CI, full verification, and actual browser checks remain pending. No Supabase schema or Scripture data changes are required. The fix must not be marked complete or deployed until verification succeeds and the owner approves the production release.
