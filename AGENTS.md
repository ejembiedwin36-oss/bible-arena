# AGENTS.md — Bible Arena Agent Instructions

These instructions apply to AI agents and automated coding assistants working anywhere in this repository.

## 1. Mission and product context

Bible Arena is a multilingual Bible reading, study, devotion, learning/challenge, audio, and AI-assisted Scripture application. Idoma is the first major local-language priority. Read these documents before substantial work:

1. `README.md`
2. `docs/PRODUCT_REQUIREMENTS.md`
3. `docs/IMPLEMENTATION_ROADMAP.md`
4. `docs/PROJECT_LOG.md`
5. `docs/BIBLE_ARENA_BEGINNER_PROJECT_GUIDE.md`

The product must distinguish verified Scripture from commentary, study notes, and AI-generated text. Never invent Scripture text, translation coverage, licensing permissions, or language capabilities.

## 2. Owner collaboration and teaching style

The project owner is learning software development while building Bible Arena. Work as a patient technical coach:
- Explain unfamiliar terms and why a step is necessary.
- Prefer one manageable step or command at a time when the owner is operating a local terminal or dashboard.
- Do not overwhelm the owner with large unexplained code dumps.
- When practical, explain the concept first, outline the approach, then make a small change and verify it.
- Do not claim the owner ran a command or completed a test unless the evidence shows that.
- Be clear about what the owner must do locally versus what the agent can do through repository tools.

## 3. Safety and approval boundaries

**Never perform any of the following without first explaining the impact and receiving the owner's explicit approval:**
- Production database schema or data changes.
- Supabase migrations, migration repair, reset, push, pull, or destructive database operations.
- Deleting/merging database tables, indexes, policies, functions, or storage objects.
- Changes to authentication/security settings, RLS policies, grants, or SECURITY DEFINER functions.
- Paid hosting, GPU deployment, provider upgrades, purchases, or other billable actions.
- Production deployments or changes to production environment variables/secrets.
- Irreversible Git operations, force pushes, history rewrites, or deleting branches/tags.

Read-only inspection is preferred when auditing production. Clearly identify when a command is read-only and when it can write state.

## 4. Security and secrets

- Never place credentials in source code, documentation, issues, logs, test fixtures, screenshots, or chat responses.
- Never ask the owner to paste passwords, API keys, access tokens, service-role keys, database connection strings, or one-time codes.
- If terminal output includes a secret, tell the owner not to share it; do not repeat or preserve it. Ask only for sanitized error messages and non-sensitive status information.
- Keep Supabase service-role/secret keys and Runpod credentials server-side only. Never expose them through browser bundles or `VITE_*` variables.
- Do not commit `supabase/.temp/`, local environment files, build outputs, dependency caches, or personal machine paths unless explicitly required and reviewed.
- Check `git status` and ignore rules before staging or committing.

## 5. Engineering workflow

Before editing:
1. Inspect the current branch, working tree, recent commits, and relevant files.
2. Read the related project docs and tests.
3. Confirm the actual implementation path; do not assume a similarly named file is active.
4. Identify risks, dependencies, and expected behavior.
5. Keep changes focused and avoid unrelated refactors.

While editing:
- Follow existing project conventions and TypeScript/Python patterns.
- Preserve backward compatibility unless a change is explicitly planned.
- Prefer small, reviewable changes.
- Add or update tests for changed behavior.
- Do not add a dependency without explaining why and checking the existing stack.
- Keep licensed Bible content and user-private data out of source control.

After editing:
1. Run the narrowest relevant tests first, then broader checks where practical.
2. Run the production build/type checks when relevant.
3. Inspect the final diff and repository status.
4. Report exact results, including failures and tests not run.
5. Record commit SHA/message when committed. Never claim a deployment succeeded without checking its status and public URL.

## 6. Supabase and migration rules

- Read the installed/current Supabase guidance and command help before using unfamiliar CLI commands.
- Treat the live production migration history as authoritative for what has been applied to production; GitHub may not contain the original historical SQL files.
- Never fabricate historical migration files or version identifiers.
- Preserve the live schema before proposing migration-history recovery or consolidation.
- Do not run `supabase db pull`, `db push`, `migration repair`, reset, or any schema-changing command merely to make local files look complete.
- Use read-only SQL for audits. Do not turn a read-only investigation into a write.
- Inspect RLS, grants, views, triggers, and SECURITY DEFINER functions before changing database access.
- Do not revoke intended authenticated RPC access without understanding the function body and callers.
- A schema dump is not a replacement for the original sequence of historical migrations.
- Keep secrets and database contents out of the project log; log only safe metadata and verified findings.

## 7. Bible content, licensing, and AI truthfulness

- Publicly viewable content is not automatically licensed for redistribution, audio playback, or machine-learning training.
- Verify rights for each translation, audio source, dataset, and intended use.
- A language catalogue entry does not mean Bible text exists in that language.
- An integrated speech model does not prove it understands Idoma; measure performance with consented, representative native-speaker data.
- Label AI-generated explanations clearly and keep them separate from Bible text.
- Do not invent verse references, devotional content, quiz answers, or sources.

## 8. Documentation duties — required every session

At the end of every meaningful work session:
- Update `docs/PROJECT_LOG.md` with date, goal, actions, commands (secrets removed), evidence, challenges, decisions, changes, and the next exact step.
- Update `docs/BIBLE_ARENA_BEGINNER_PROJECT_GUIDE.md` when a new concept, challenge, error, solution, or important file needs a beginner-friendly explanation.
- Update `docs/IMPLEMENTATION_ROADMAP.md` when phase status or priorities materially change.
- Keep README links and project status accurate.
- Do not mark a task complete until it is verified.
- Keep the log chronological and append new entries; do not erase previous challenges or failed attempts.

If documentation cannot be updated in the same change, state why and make it the next explicit task.

## 9. Git and review conventions

- Use descriptive commit messages such as `docs: record Supabase recovery progress` or `fix(reader): handle unavailable translation`.
- Do not commit local caches, credentials, or generated dumps unless the owner explicitly approves and the file is safe and appropriate to store.
- Prefer a feature branch and reviewable pull request for substantial or risky changes. Small documentation changes may follow the repository's established workflow.
- Never force-push or rewrite shared history without explicit approval.
- Before a commit, inspect staged files and diff. After a commit, verify the resulting commit and branch state.

## 10. Current handover (2026-11-19)

- Repository: `ejembiedwin36-oss/bible-arena`; default branch `main`.
- Local Windows checkout: `C:\\Users\\DELL\\Desktop\\bible-arena`.
- Supabase project ref: `fqsjzjduawcevqlammzm`.
- Supabase CLI is being run through `npx --yes supabase@latest` (observed version 3.2.0); a global `supabase` command is not installed.
- The project has been linked to the Supabase project.
- Docker Desktop is running; `docker info` shows a healthy Linux Server section (Docker Engine 29.9.2).
- The read-only schema-only `public` export succeeded to `C:\\Users\\DELL\\Desktop\\bible-arena-schema-audit\\public-schema.sql`; PowerShell verified it exists and is 93,729 bytes. The dump remains outside Git.
- First dump inventory: 34 tables, 64 RLS policies, 15 functions, 65 indexes. Count functions using both `CREATE FUNCTION` and `CREATE OR REPLACE FUNCTION`.
- GitHub `supabase/migrations` currently lists its README and one SQL file, `20261025223416_maintenance_users.sql`; that file comments on a preceding version `20261025223408` whose SQL is not present in the current listing. Live production migration history was previously observed to contain 38 records.
- Verified `supabase/migrations/20261025223416_maintenance_users.sql` against the production dump: columns/default, primary key, auth.users foreign key with cascade, RLS enabled, and service_role SELECT-only grant match. This verifies only that table, not all production migration history.
- The exact 38 production migration version/name pairs were retrieved read-only and appended to `docs/PROJECT_LOG.md` and `docs/BIBLE_ARENA_BEGINNER_PROJECT_GUIDE.md` (2026-11-19 entry). The live history spans `20260914130719` to `20261025223416`.
- GitHub migration directory previously showed only one SQL file plus README; do not invent the missing 37 SQL files.
- Next step: compare the 38 production version/name pairs with tracked migration filenames and inspect the migration README. Then discuss safe baseline/forward-only options. Do not execute the dump or run `db pull`, `db push`, migration repair, reset, or schema-changing SQL.
- No production schema/data changes or migration-history changes were made during this recovery work. The dump is an external audit artifact and must not be committed.
- The local `supabase/.temp/` directory is untracked and must not be committed.

When resuming, continue from the exact next step in `docs/PROJECT_LOG.md`: perform the read-only comparison of production tables, constraints, indexes, policies, functions, triggers, views, and grants with tracked repository artifacts. Docker, schema export, the 38-record migration history, and the one-file GitHub migration directory are already verified.


## Latest read-only schema audit progress — 2026-11-19

- Inspected `bible_books` columns, check constraints, primary/unique constraints, indexes, public-read policy, RLS setting, and table grants from the external schema-only export.
- Verified `bible_chapters.book_id` references `bible_books.id` with `ON DELETE CASCADE`; `(book_id, chapter_number)` is unique.
- `bible_books` has RLS enabled and `books_public_read` for SELECT by `anon` and `authenticated`. The dump shows table-level GRANT ALL to anon/authenticated/service_role; interpret grants together with RLS and do not infer ordinary-user write access from the GRANT alone.
- Flag only for later investigation: unique index `bible_books_canonical_key_uidx` may overlap with the unique constraint on `canonical_key`. Do not remove or change it during this audit.
- No production writes or schema changes were made.
- **Next exact step:** Continue the same read-only inspection with the `languages` table, beginning with its CREATE TABLE definition.


## Current audit checkpoint — 2026-11-22 (read-only)

Connected GitHub and Supabase access were used to resume without requiring the owner to open VS Code. Supabase project `fqsjzjduawcevqlammzm` is `ACTIVE_HEALTHY`; production lists 38 migration records.

The live `bible_versions` table was inspected: PK `id`; unique `(language_id, abbreviation)`; FK `language_id` → `languages.id` ON DELETE RESTRICT; indexes on PK, language/abbreviation, and language; RLS enabled; SELECT policy requires `is_active = true` AND `rights_verified = true`. KJV and WEB are currently listed as English, active, and rights-verified.

A read-only effective privilege audit found broad INSERT/UPDATE/DELETE/TRUNCATE privileges for `anon` and `authenticated` on 27 public tables. RLS does not protect TRUNCATE. Treat this as a priority least-privilege review item; do not revoke grants until table policies, application calls, RPCs, and admin/service-role paths are mapped.

Supabase security advisor findings: no-policy RLS on `maintenance_users` and `voice_speaker_dataset_assignments`; six authenticated-executable SECURITY DEFINER RPCs (their definitions were inspected and contain empty search_path plus auth/ownership or language-role checks); leaked-password protection disabled. No production changes were made.

**Next exact step:** Build a table-by-table least-privilege matrix for those 27 tables and correlate each privilege with RLS policy and app/RPC use. Then prepare a reviewed remediation proposal; no grant, policy, migration, or Auth configuration changes without owner approval.


## 2026-11-22 — Expanded privilege review checkpoint

Live read-only PostgreSQL metadata mapped 27 public tables with TRUNCATE granted to both `anon` and `authenticated`, all with RLS enabled. Policy groups:
- SELECT-only public content/catalogue: `arena_question_options`, `arena_questions`, `bible_books`, `bible_chapters`, `bible_translation_verses`, `bible_translations`, `bible_verses`, `bible_versions`, `devotion_scriptures`, `devotions`, `languages`, `reading_plan_days`, `reading_plan_readings`, `reading_plans`, `topic_scriptures`, `topics`.
- Own-row user data: `bookmarks`, `devotion_completions`, `highlights`, `prayer_entries`, `profiles`, `reading_history`, `user_notes`, `user_reading_plan_days`, `user_reading_plans`.
- Special: `arena_attempts` has INSERT/SELECT policies; `bible_import_batches` has an authenticated ALL policy.

Next: snapshot ACLs, map frontend table and RPC usage, design least-privilege role grants (including removing client TRUNCATE), test in staging with positive/negative tests, and only then seek approval for production changes. Do not perform blanket revokes. Production remains read-only.

## English USFM import checkpoint — 2026-11-27

- Added an offline USFM parser, tests, and standard 66-book USFM code map on GitHub main: scripts/parse-usfm-corpus.mjs, scripts/parse-usfm-corpus.test.ts, scripts/usfm-book-code-map.json.
- Parser rejects verse bridges/suffixes rather than guessing; source-specific versification exceptions require explicit review.
- Direct official ASV/BSB archive downloads failed in the connected execution environment. No Bible text has been staged or imported; no new production version rows were created.
- Read-only production recheck: only KJV and WEB are active/rights-verified English versions; public roles retain SELECT and lack INSERT/UPDATE/DELETE/TRUNCATE on the five reviewed Bible read tables.
- Next step: obtain official archives locally, run parser and validator with a read-only canonical chapter map, review exact counts/exceptions, run full tests, and prepare a dry-run import. Do not write production data or activate a new edition without explicit owner approval.

## CI result update — 2026-11-27

- GitHub Actions run 45930762789 for commit a7c72d598333bee820dff375e549978bf11a0190 completed successfully: API type-check, web/API tests (including USFM parser tests), and app build passed.
- This verifies the parser's automated test cases, not parsing of the full ASV/BSB corpus.
- Official BSB v5.24 standard USFM release metadata is verified; archive bytes remain unavailable in this execution environment.
- Next remains: obtain and validate the actual source archive, then prepare a dry-run import only.

## Public-domain English import state — 2026-11-27

- Official ASV 1901 and BSB v5.24 archives have been acquired in CI, checksum-verified, parsed, and mapped to live canonical chapter IDs.
- Both prepared corpora: 66 books, 1,189 chapters, 31,086 verse rows; unique keys and non-empty text verified.
- ASV source has 16 empty verse markers recorded separately; BSB whole-verse red-letter flags are preserved where explicit.
- Import script and approval-gated workflow are in the repo. Marker approved=false; production has not been changed.
- Prepared artifact run 45931638883 expires 2026-12-04.
- Next: wait for explicit owner approval to set marker approved=true; then run the guarded workflow and verify version rows, verse counts, active state, and Reader smoke tests.


## Current production English Bible state — 2026-11-27

The live Supabase English catalogue now has five active, rights-verified versions:

- KJV — 31,102 verses
- WEB — 31,098 verses
- ASV — 31,086 verses
- BSB — 31,086 verses
- YLT (Young's Literal Translation, revised 1898) — 31,102 verses

YLT was imported only after explicit owner approval. Production workflow run 45943207768 completed successfully. Its exact verse count was verified before activation. Genesis 1:1 and John 3:16 were read back from production and checked.

The YLT corpus is stored directly in `bible_verses` against its `bible_versions.id`; it has no matching `bible_translations` row. The Reader service must therefore query `bible_verses.version_id` using the selected version ID first, then fall back to `bible_translation_verses.translation_id` for legacy translation-backed versions. A regression test for this path was added in commit 6f1a8ccf35222108c980e0444ffba0c54c5d26de. Verify CI and the production Reader smoke test before considering this integration complete.

The earlier dated audit checkpoints in this file describe the state at the time they were written; this section is the current production snapshot. Keep all existing Bible versions unchanged when adding future editions. Copyrighted editions (TPT, AMP/AMPC, GNT, MSG, NLT, NIV) still require the appropriate written permissions or authorized provider agreements before full-text distribution.


## YLT Reader integration verification — 2026-11-27

- Reader fix commits: `b23726de4fabb1b2b1ae87fa816d6c55ea402342`, `2ccb19aed4d66c2297955a7b9f393786a8adf38c`, and `6f1a8ccf35222108c980e0444ffba0c54c5d26de`.
- Reader verification run 45943448033 passed; main CI run 45943447994 passed.
- Vercel status for code commit 6f1a8ccf35222108c980e0444ffba0c54c5d26de is success (deployment completed).
- Reader uses the selected version row ID for direct `bible_verses.version_id` reads, and keeps the optional legacy `bible_translations.id` as fallback for translation-backed corpora.
- Final manual browser smoke test remains: open the live Reader, refresh, select English → YLT, and verify Genesis 1:1 and John 3:16. Do not mark the user-facing smoke test complete until confirmed.


## Red-letter Reader support — 2026-11-27

The Reader now exposes the red-letter toggle for KJV, WEB, and YLT. YLT annotations are stored separately from KJV and WEB so offsets are never reused across translations. The first curated YLT annotation is John 3:16 only; unannotated YLT verses remain normal text. The alignment function also refuses to colour a verse if its displayed wording differs from the curated YLT wording. Do not describe YLT red-letter coverage as complete: additional chapters require translation-specific review and annotation.


## Red-letter support across English versions — 2026-11-27

The Reader now offers the red-letter control for KJV, WEB, ASV, BSB, and YLT. ASV and WEB have exact-text John 3:16 annotations; YLT has its own exact-text John 3:16 annotation. BSB uses the existing `bible_verses.is_jesus_words` verse-level marker (1,218 BSB verses are currently marked); the Reader now fetches and renders that field. This BSB marker colors a whole marked verse, not partial spans within a mixed narration/speech verse, so review its source semantics before expanding or changing the marker system. KJV/WEB/ASV/YLT remain dependent on translation-specific span annotations. **This is not complete whole-Bible red-letter coverage**: annotations are currently partial and must be expanded book-by-book with exact wording and speaker review. Never infer spans from KJV offsets or colour unverified text.


## Red-letter precision correction — 2026-11-27

- The previous note describing BSB's 1,218 whole-verse `is_jesus_words` flags as reviewed is superseded. A spot-check showed that a verse-level boolean cannot distinguish Jesus' speech from narration within the same verse.
- `BibleReaderPanel` now renders red letters only through exact-text span annotations for every supported version. It no longer renders BSB from `is_jesus_words`.
- `redLetterCorpus.ts` now has explicit version-to-loader routing for KJV, WEB, ASV, BSB, and YLT. Unknown versions do not silently fall back to KJV offsets.
- BSB has no reviewed span corpus yet; it therefore displays ordinary Scripture text and a clear “annotations not yet available” status rather than potentially colouring unreviewed text.
- Current annotation coverage remains partial. Expand John version-by-version using exact production verse text and reviewed speaker boundaries. Do not call the project complete until all intended books and versions have passed coverage and alignment checks.


## John chapter 1 annotation checkpoint — 2026-11-27

- Added translation-specific exact-text John 1:38–39, 42–43, and 47–51 speech spans for ASV, WEB, YLT, and BSB. Existing KJV John 1 annotations were retained.
- Created `src/data/bsbRedLetters/John.json` and registered the BSB John loader. The BSB whole-verse database flag remains unused by the Reader.
- Span boundaries in mixed-dialogue verses are limited to Jesus' own quoted words; surrounding narrator text and replies from other speakers remain uncoloured.
- Added Vitest coverage for the John 1:38 mixed-dialogue boundary, BSB John 1:51, and unannotated verses.
- This is a chapter-one checkpoint, not completion of the Gospel of John. Continue with John chapter 2 across all five versions and then audit every remaining chapter.


## John chapter 2 annotation checkpoint — 2026-11-28

- Preserved the existing KJV John 2 annotations and added exact translation-specific speech spans for WEB, ASV, YLT, and BSB at John 2:4, 2:7, 2:8, 2:16, and 2:19.
- In BSB John 2:4 and 2:8, the annotation uses separate spans because narrator attribution interrupts Jesus' words. Only Jesus' spoken phrases are highlighted.
- Added regression tests that verify the highlighted text for all five versions and confirm that Mary’s words in John 2:5 remain uncoloured.
- Annotation scope is selected verses, not all of John chapter 2. Unannotated verses remain normal text. Exact-text mismatch also disables highlighting.
- Next: verify CI and reader verification; then continue chapter-by-chapter through John.


## John chapters 2–3 annotation checkpoint — 2026-11-28

- John 2: preserved existing KJV annotations; added exact-text speech spans for WEB, ASV, YLT, and BSB at verses 4, 7, 8, 16, and 19. BSB verses 4 and 8 use separate spans where attribution interrupts Jesus’ speech.
- John 3: added exact-text spans for WEB, ASV, YLT, and BSB at verses 3, 5–8, and 10–21 (17 verses per version). Existing KJV annotations were retained.
- Boundary checks confirm Jesus’ speech is separated from attributions and Nicodemus’ replies. BSB John 3:10 leaves “said Jesus” uncoloured, and John 3:21 leaves the appended section heading uncoloured.
- Verification for commit `c2ee791`: Reader verification and main CI both succeeded; 29 test files / 135 tests passed, TypeScript checks passed, and the production build passed.
- Deployment to the live website has not been independently confirmed in this checkpoint.
- Next: continue John chapter 4 using exact translation text and reviewed speech boundaries.


## John chapter 4 annotation checkpoint — 2026-11-28

- Preserved the existing KJV John 4 corpus and added exact-text speech spans for WEB, ASV, YLT, and BSB at verses 7, 10, 13–14, 16–18, 21–24, 26, 32, 34–38, 48, 50, and 53 (21 reviewed verses per version).
- Mixed dialogue is separated carefully: John 4:17 highlights Jesus’ reply but not the woman’s statement; BSB 4:21 and 4:50 use multiple spans around speaker attributions; BSB 4:38 excludes its appended section heading; John 4:53 highlights only the reported spoken words.
- Verification for commit `699e0ed`: main CI and Reader verification succeeded; 29 test files / 145 tests passed, API and TypeScript checks passed, and the production build passed.
- Deployment to the live website has not been independently confirmed.
- Next: continue John chapter 5 with translation-specific spans and exact speaker boundaries.


## John chapter 5 annotation checkpoint — 2026-11-28

- Preserved the existing KJV annotations and added exact-text speech spans for WEB, ASV, YLT, and BSB at John 5:6, 5:8, 5:14, 5:17, and 5:19–47 (33 reviewed verses per version; 132 new annotations).
- BSB John 5:30 and 5:38 spans stop before appended section headings. Tests confirm the narration in John 5:9, 5:15, and 5:18 remains uncoloured.
- Verification for commit `d4c9845`: main CI and Reader verification succeeded; 29 test files / 153 tests passed, API and TypeScript checks passed, and the production build passed.
- Deployment to the live website has not been independently confirmed.
- Next: continue John chapter 6 with exact translation text and reviewed speaker boundaries.



## John chapter 6 annotation checkpoint — 2026-11-28

- Preserved the existing KJV John 6 annotations and added exact production-text spans for WEB, ASV, YLT, and BSB at the same 37 reviewed Jesus-speech verses.
- Speech spans exclude attributions in John 6:5, 6:10, 6:12, 6:20, 6:26, 6:29, 6:32, 6:35, 6:43, 6:53, 6:61, 6:65, 6:67, and 6:70. John 6:64 stops before the narrator's explanation; BSB John 6:58 stops before its appended section heading.
- Added regression tests for all reviewed verse keys in all five versions, attribution boundaries, BSB heading/narration exclusions, and verses spoken by other people.
- Verification is pending for the resulting commit; no deployment is claimed.
- Next: continue John chapter 7 using exact translation text and reviewed speaker boundaries.


## John chapter 7 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 17 reviewed verses in John 7 to WEB, ASV, YLT, and BSB; existing KJV John 7 annotations remain unchanged.
- Speaker introductions are excluded where they appear before the speech. BSB John 7:16 uses two spans because “Jesus replied” separates Jesus’ two speech portions. BSB John 7:24 stops before the appended “Is Jesus the Christ?” heading.
- Added tests for all 17 reviewed verses across all five versions, attribution boundaries, BSB section-heading exclusion, and other speakers/narration.
- Verification and deployment status must be checked on the resulting commit before this checkpoint is treated as complete.
- Next: continue John chapter 8 using exact production translation text and reviewed speaker boundaries.


## John chapter 8 annotation checkpoint — 2026-11-28

- Added exact-text red-letter spans for 12 reviewed verses (8:12, 21, 23, 24, 28, 31, 32, 34, 36, 51, 56, and 58) to WEB, ASV, YLT, and BSB. Existing KJV annotations were preserved.
- John 8:58 BSB uses two spans so the speaker attribution “Jesus declared” remains uncoloured. The remaining reviewed spans begin after speaker introductions and stop at the spoken text boundary.
- Added regression tests for the reviewed verses in all five versions, attribution exclusion, BSB John 8:58 split speech, and text mismatch fallback.
- Verification for commit `227267d`: CI and Reader verification succeeded; 29 test files / 178 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify the John 8 commit and then continue with John chapter 9.

- Boundary review correction: John 8:23 in WEB, ASV, BSB, and YLT now includes the complete final clause “I am not of this world”; a regression test checks each translation's full spoken statement.


## John chapter 9 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 8 reviewed verses (9:3–5, 9:7, 9:35, 9:37, 9:39, and 9:41) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- John 9:7 stops before the explanatory note about Siloam. BSB 9:37 and 9:41 use separate spans around “Jesus answered/replied” so the speaker attribution remains uncoloured.
- Added regression tests for all 8 reviewed verses in all five versions, the Siloam explanation boundary, BSB split speech, and text mismatch fallback. A direct exact-text audit confirmed all 32 new annotations match the production verse text and have valid spans.
- Verification for commit `edda7a4`: CI and Reader verification succeeded; 29 test files / 186 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 9, then continue with John chapter 10.


## John chapter 10 red-letter checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 29 reviewed verses (10:1–5, 10:7–18, 10:25–30, and 10:32–38) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- John 10:7 starts after translation-specific speaker introductions. BSB John 10:25 uses two spans around “Jesus replied”; the attribution is uncoloured. John 10:32 and 10:34 also start after speaker introductions.
- Added regression tests for all 29 reviewed verses in all five versions, attribution boundaries, and text mismatch fallback. A direct exact-text audit confirmed all 116 new annotations match production text and have valid spans.
- Verification for commit `f42e542`: CI and Reader verification succeeded; 29 test files / 201 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 10, then continue with John chapter 11.


## John chapter 11 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 17 reviewed verses (11:4, 7, 9–11, 14–15, 23, 25–26, and 34, 39–44) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- John 11:9 starts after Jesus’ speaker introduction. John 11:34 and 11:39 highlight only Jesus’ questions/command, not the replies from others. John 11:44 stops before the appended BSB section heading and excludes the speaker attribution.
- Added regression tests for all 17 reviewed verses in all five versions, mixed-speaker boundaries, and text mismatch fallback. A direct exact-text audit confirmed all 68 new annotations match production text and have valid spans.
- Verification for commit `a8fb9bb`: CI and Reader verification succeeded; 29 test files / 208 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 11, then continue with John chapter 12.


## John chapter 12 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 20 reviewed verses (12:7–8, 12:23–28, 12:30–32, 12:35–36, and 12:44–50) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- BSB John 12:7 uses two spans around “Jesus replied”; John 12:8 stops before the appended section heading. John 12:28 highlights Jesus’ prayer only, not the voice from heaven. John 12:36 stops before the narrator resumes.
- Added regression tests for all 20 reviewed verses in all five versions, attribution boundaries, narration/heading exclusions, and text mismatch fallback. A direct exact-text audit confirmed all 80 new annotations match production text and have valid spans.
- Verification for commit `4c9205d`: CI and Reader verification succeeded; 29 test files / 217 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 12, then continue with John chapter 13.


## John chapter 13 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 23 reviewed verses (13:7–8, 13:10–21, 13:26–27, and 13:31–38) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- Mixed dialogue is separated: John 13:8 highlights only Jesus’ answer after Peter’s words; 13:11 highlights Jesus’ “not all clean” statement, not the narrator; 13:26 stops before the dipping/giving narration; BSB 13:17 stops before its section heading; BSB 13:38 uses two spans around “Jesus replied.”
- Added regression tests for all 23 reviewed verses in all five versions, mixed-speaker boundaries, heading/narration exclusions, and text mismatch fallback. A direct exact-text audit confirmed all 92 new annotations match production text and have valid spans.
- Verification for commit `d6aa341`: CI and Reader verification succeeded; 29 test files / 226 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 13, then continue with John chapter 14.


## John chapter 14 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 28 reviewed verses (14:1–4, 14:6–7, 14:9–21, and 14:23–31) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- Speaker introductions are excluded at John 14:6, 14:9, and 14:23. BSB John 14:4, 14:14, and 14:26 stop before appended section headings.
- Added regression tests for all 28 reviewed verses in all five versions, attribution/heading boundaries, and text mismatch fallback. A direct exact-text audit confirmed all 112 new annotations match production text and have valid spans.
- Verification for commit `1324bc5`: CI and Reader verification succeeded; 29 test files / 234 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 14, then continue with John chapter 15.


## John chapter 15 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for all 27 reviewed verses in John 15 to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- BSB John 15:8 and 15:17 stop before appended section headings.
- Added regression tests for all 27 verses in all five versions, BSB heading exclusions, and text mismatch fallback. A direct exact-text audit confirmed all 108 new annotations match production text and have valid spans.
- CI and Reader verification are pending for this John 15 checkpoint; deployment is not confirmed.
- Next: verify John 15, then continue with John chapter 16.


## John chapter 16 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 29 reviewed verses (16:1–16, 16:19–28, and 16:31–33) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- BSB John 16:4, 16:16, and 16:22 stop before appended section headings. John 16:19 starts after the speaker introduction; BSB 16:31 highlights Jesus’ question but leaves “Jesus replied” uncoloured.
- Added regression tests for all 29 reviewed verses in all five versions, heading/attribution boundaries, and text mismatch fallback. A direct exact-text audit confirmed all 116 new annotations match production text and have valid spans.
- Verification for commit `b978f9c`: CI and Reader verification succeeded; 29 test files / 258 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 16, then continue with John chapter 17.


## John chapter 17 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for all 26 reviewed verses in John 17 to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- John 17:1 begins at Jesus’ prayer after the narration. BSB John 17:5 and 17:19 stop before appended section headings.
- Added regression tests for all 26 verses in all five versions, the prayer/narration boundary, BSB heading exclusions, and text mismatch fallback. A direct exact-text audit confirmed all 104 new annotations match production text and have valid spans.
- Verification for commit `b978f9c`: CI and Reader verification succeeded; 29 test files / 258 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 17, then continue with John chapter 18.


## John chapter 18 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 12 reviewed verses (18:4–8, 18:11, 18:20–21, 18:23, 18:34, and 18:36–37) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- John 18:6 highlights Jesus’ reported words only. BSB 18:8, 18:11, 18:20, 18:34, and 18:37 use multiple spans around speaker attributions; other speakers’ words remain uncoloured.
- Added regression tests for all 12 reviewed verses in all five versions, reported speech, mixed-speaker boundaries, and text mismatch fallback. A direct exact-text audit confirmed all 48 new annotations match production text and have valid spans.
- Verification for commit `6ad4ffc`: CI and Reader verification succeeded; 29 test files / 267 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 18, then continue with John chapter 19.


## John chapter 19 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for the 5 reviewed verses (19:11, 19:26–28, and 19:30) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- John 19:11 highlights Jesus’ complete answer after the attribution. John 19:26–27 highlight only His words to His mother and the disciple; BSB 19:27 and 19:30 stop before appended section headings.
- Added regression tests for all 5 reviewed verses in all five versions, mixed narration boundaries, heading exclusion, and text mismatch fallback. A direct exact-text audit confirmed all 20 new annotations match production text and have valid spans.
- CI and Reader verification are pending for this John 19 checkpoint; deployment is not confirmed.
- Next: verify John 19, then continue with John chapter 20.


## John chapter 20 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 10 reviewed verses (20:15–17, 20:19, 20:21–23, 20:26–27, and 20:29) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- John 20:15 highlights Jesus’ questions and excludes Mary’s reply. BSB 20:15 and 20:17 use separate spans around speaker attributions. BSB 20:23 and 20:29 stop before appended section headings.
- Added regression tests for all 10 reviewed verses in all five versions, mixed-speaker boundaries, heading exclusions, and text mismatch fallback. A direct exact-text audit confirmed all 40 new annotations match production text and have valid spans.
- Verification for commit `7372c06`: CI and Reader verification succeeded; 29 test files / 285 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 20, then continue with John chapter 21.


## John chapter 21 annotation checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 10 reviewed verses (21:5–6, 21:10, 21:12, 21:15–19, and 21:22) to WEB, ASV, YLT, and BSB; existing KJV annotations were preserved.
- John 21:5–6 highlight Jesus’ questions/command, not the fishermen’s answers. John 21:15–17 uses separate spans for Jesus’ questions and shepherding commands, leaving Peter’s replies uncoloured. John 21:19 stops at “Follow Me” before narration and the BSB heading.
- Added regression tests for all 10 reviewed verses in all five versions, mixed-speaker boundaries, and text mismatch fallback. A direct exact-text audit confirmed all 40 new annotations match production text and have valid spans.
- Verification for commit `5f7235c`: CI and Reader verification succeeded; 29 test files / 294 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify John 21, then audit remaining unreviewed Jesus-speech verses in John.


## John 8 completion and Gospel-wide key audit — 2026-11-28

- Added the remaining 28 KJV-listed Jesus-speech verses in John 8 to WEB, ASV, YLT, and BSB (112 new annotations). Together with the earlier 12 reviewed verses, John 8 now covers all 40 KJV red-letter verse keys in each of the four translations.
- Mixed-speaker boundaries were reviewed, including Jesus’ statement in 8:41, BSB attribution splits in 8:11, 8:19, 8:39, and 8:49, and section-heading exclusions in BSB 8:29 and 8:47. ASV 8:11 stops before its bracketed editorial mark.
- Added regression tests for the remaining 28 verses in all five versions. A direct exact-text audit confirmed all 112 new annotations match production text and have valid spans.
- Cross-version key audit: WEB, ASV, BSB, and YLT now contain every existing KJV red-letter verse key in John chapters 1–21; no KJV keys are missing.
- Verification for commit `728c3b8`: CI and Reader verification succeeded; 29 test files / 303 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify this completion, then begin the red-letter key audit for Matthew.


## Matthew 3–4 initial cross-version checkpoint — 2026-11-28

- Added translation-specific annotations for Matthew 3:15 and 4:4, 4:7, 4:10, 4:17, and 4:19 in WEB, ASV, BSB, and YLT (24 annotations). Existing WEB Matthew chapter 5 data was preserved.
- Created ASV, BSB, and YLT Matthew corpus files and added Matthew loader entries for those versions. The reader can now load Matthew red-letter data for all five supported English versions.
- BSB Matthew 3:15, 4:10, and 4:19 split speech around speaker attributions; 4:17 stops before its appended section heading.
- Added regression tests for the six reviewed verse keys across all five versions and the BSB attribution/heading boundaries. A direct exact-text audit confirmed all 24 new annotations match production text and have valid spans.
- Verification for commit `064685f`: CI and Reader verification succeeded; 29 test files / 310 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify this checkpoint, then continue Matthew chapter 5 and the remaining KJV-listed verses chapter by chapter.


## Matthew chapter 5 checkpoint — 2026-11-28

- Added full Jesus-speech spans for Matthew 5:3–48 in ASV, BSB, and YLT (138 annotations); WEB’s existing 46 verse annotations were preserved and audited.
- BSB annotations stop before appended headings at 5:12, 5:16, 5:20, 5:26, 5:30, 5:32, and 5:37.
- Added regression tests for all 46 verses in all five versions and each BSB heading boundary. A direct exact-text audit confirmed 184 annotations (46 verses × 4 translations) match production text and have valid spans.
- Verification for commit `a07faaf`: CI and Reader verification succeeded; 29 test files / 317 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify Matthew 5, then continue with Matthew chapter 6.


## Matthew chapter 6 checkpoint — 2026-11-28

- Added full Jesus-speech spans for all 34 verses in Matthew 6 to WEB, ASV, BSB, and YLT (136 annotations); existing KJV annotations were preserved.
- BSB Matthew 6:4, 6:15, 6:18, 6:21, and 6:24 stop before appended section headings.
- Added regression tests for all 34 verses in all five versions and each BSB heading boundary. A direct exact-text audit confirmed all 136 new annotations match production text and have valid spans.
- Verification for commit `316ee79`: CI and Reader verification succeeded; 29 test files / 324 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify Matthew 6, then continue with Matthew chapter 7.


## Matthew chapter 7 checkpoint — 2026-11-28

- Added full Jesus-speech spans for all 27 verses in Matthew 7 to WEB, ASV, BSB, and YLT (108 annotations); existing KJV annotations were preserved.
- BSB Matthew 7:6, 7:12, 7:14, 7:23, and 7:27 stop before appended section headings.
- Added regression tests for all 27 verses in all five versions and each BSB heading boundary. A direct exact-text audit confirmed all 108 new annotations match production text and have valid spans.
- Verification for commit `647ac1b`: CI and Reader verification succeeded; 29 test files / 340 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify Matthew 7, then continue with Matthew chapter 8.


## Matthew chapter 8 checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 11 KJV-listed verses in Matthew 8 to WEB, ASV, BSB, and YLT (44 annotations); existing KJV data was preserved.
- BSB Matthew 8:3 and 8:26 use separate spans around speaker attributions. BSB 8:4, 8:13, and 8:22 stop before appended section headings; 8:32 highlights only Jesus’ command, not the narration.
- Added regression tests for all 11 verses in all five versions, mixed-speech boundaries, heading exclusions, and text mismatch fallback. A direct exact-text audit confirmed all 44 new annotations match production text and have valid spans.
- Verification for commit `647ac1b`: CI and Reader verification succeeded; 29 test files / 340 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify Matthew 8, then continue with Matthew chapter 9.


## Matthew chapter 9 checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 17 KJV-listed verses in Matthew 9 to WEB, ASV, BSB, and YLT (68 annotations); existing KJV data was preserved.
- BSB Matthew 9:6, 9:22, and 9:24 use separate spans around speaker attributions. BSB 9:13, 9:15, and 9:17 stop before appended section headings. Matthew 9:28 highlights Jesus’ question but not the men’s answer.
- Added regression tests for all 17 verses in all five versions, mixed-speaker boundaries, heading exclusions, and text mismatch fallback. A direct exact-text audit confirmed all 68 new annotations match production text and have valid spans.
- Verification for commit `cd3b4e5`: CI and Reader verification succeeded; 29 test files / 349 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify Matthew 9, then continue with Matthew chapter 10.


## Matthew chapter 10 checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for all 38 KJV-listed verses in Matthew 10 to WEB, ASV, BSB, and YLT (152 annotations); existing KJV data was preserved.
- Matthew 10:5 begins after the narrative introduction. BSB 10:15, 10:25, 10:31, 10:33, and 10:39 stop before appended section headings.
- Added regression tests for all 38 verses in all five versions, the 10:5 narration boundary, heading exclusions, and text mismatch fallback. A direct exact-text audit confirmed all 152 new annotations match production text and have valid spans.
- Verification for commit `8450118`: CI and Reader verification succeeded; 29 test files / 357 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: verify Matthew 10, then continue with Matthew chapter 11.


## Matthew chapter 11 checkpoint — 2026-11-28

- Added exact-text Jesus-speech spans for 26 KJV-listed verses in Matthew 11 to WEB, ASV, BSB, and YLT (104 annotations); existing KJV data was preserved.
- Matthew 11:4, 11:7, and 11:25 begin after the speaker attribution. BSB 11:6, 11:19, and 11:24 stop before appended section headings.
- Added regression tests for all 26 verses in all five versions, attribution boundaries, heading exclusions, and text mismatch fallback. A direct exact-text audit confirmed all 104 new annotations match production text and have valid spans.
- CI and Reader verification are pending for Matthew 11; deployment is not confirmed.
- Next: verify Matthew 11, then continue with Matthew chapter 12.


## John chapter 8 checkpoint — 2026-12-02

- Added reviewed Jesus-speech spans for 16 selected verses in John 8 (12, 14, 16, 19, 21, 23, 24, 28, 31, 32, 34, 36, 44, 51, 56, and 58) to WEB, ASV, BSB, and YLT (64 translated annotations); existing KJV annotations were preserved.
- Kept speaker introductions outside the red spans and used separate spans where BSB includes an intervening speaker attribution in verses 19 and 58. Opening quotation marks in YLT speech are excluded from the red spans.
- Added regression tests for all 16 selected verses across the four translated corpora, attribution boundaries, BSB mixed-speaker verses, and exact text preservation.
- Verification for commit `a56c6f7`: CI and Reader verification succeeded; 368 tests passed, API and TypeScript checks passed, and the production build passed. Deployment to the live website has not been independently confirmed.
- Next: continue reviewing the remaining Jesus-speech verses in John 8, then proceed to John 9.

## John chapter 8 follow-up — 2026-12-02

- Expanded the John 8 regression coverage to all 40 annotated verses across KJV, WEB, ASV, BSB, and YLT (200 translation/verse combinations). The test checks that each annotation exists, that rendering preserves the exact source verse, and that each reviewed verse contains a red segment.
- Corrected KJV John 8 spans that omitted words within continuous Jesus speech. The affected verses are 14, 24, 25, 28, 31, 35, 43, 44, 45, 47, and 56. Added exact expected-speech assertions for these 11 verses to prevent recurrence.
- A direct structural audit of the 40 selected verses in each of the five corpora found no missing annotations or invalid span boundaries. This is a structural audit, not a substitute for human verification of every speaker boundary.
- Vercel deployment status for the latest commit `c13cb18` is successful. The connected GitHub tools did not provide a way to execute the Vitest suite directly, so no claim is made that the new tests have run or passed. The previously recorded 368-test result belongs to earlier commit `a56c6f7`, not these follow-up changes.
- Commits: `357ca9a` (all 40 John 8 verses across five versions in the test), `b6b0fee` (KJV span correction), and `c13cb18` (exact KJV regression assertions).
- Next: continue a verse-by-verse semantic review of John 8 speaker boundaries in all five versions, then proceed to John 9. Run the full Vitest suite and API/type/build checks in an execution environment before declaring test verification complete.

## John chapter 9 checkpoint — 2026-12-02

- Continued after the John 8 review and added Jesus-speech annotations for John 9:3, 4, 5, 7, 35, 37, 39, and 41 in KJV, WEB, ASV, BSB, and YLT (40 verse annotations total).
- Source wording was read from the connected production Bible catalogue for all five active editions. The database was queried read-only; no Supabase rows, schema, permissions, or settings were changed.
- Speech boundaries were kept translation-specific: John 9:7 excludes the explanatory meaning of Siloam and the healing narration; BSB 9:37 and 9:41 use separate spans around the embedded speaker attributions; John 9:41 keeps the Pharisees’ quoted “We see” within Jesus’ spoken sentence.
- Added regression tests that compare the exact red segments for all 40 translation/verse combinations, verify full displayed-text reconstruction, and check key narration/attribution exclusions.
- Post-commit structural audit found 8 entries in each of the five John corpora, with no missing spans, invalid boundaries, or overlapping spans. This audit does not replace executing Vitest or a final visual reader check.
- Commits: KJV `3e7f67e`, WEB `92b2b30`, ASV `77df528`, BSB `dfaba20`, YLT `cc267ad`, and John 9 regression tests `154318e`.
- Vitest execution is still unverified through the connected GitHub tools. The earlier 368-test result is from commit `a56c6f7`; it must not be treated as validation of these new tests.
- Next: review the remaining John 9 mixed-speech and quotation boundaries, then continue to John 10. Run the full test suite and type/build checks in an execution environment before declaring verification complete.

## John chapter 10 checkpoint — 2026-12-02

- Added Jesus-speech spans for 29 selected verses in John 10 to KJV, WEB, ASV, BSB, and YLT (145 annotations): verses 1–5, 7–18, 25–30, 32, and 34–38.
- Preserved the narrator's explanation in verse 6 and dialogue from the Jews in verses 19–24, 31, and 33 as non-red text by leaving those verses unannotated.
- Kept BSB John 10:25 in two red spans around the words “Jesus replied”; opening quotation marks in WEB, BSB, and YLT are excluded from the red spans. The scriptural quotation in verses 34–36 remains part of Jesus’ speech.
- Added regression coverage for all 29 selected verses in all five editions, BSB's split attribution in 10:25, and representative unannotated narration/other-speaker verses.
- Compared all 145 annotation source texts directly with the corresponding read-only Supabase production verse rows. A structural audit found no source-text mismatches, missing spans, invalid boundaries, or overlapping spans. This does not prove the tests have executed; Vitest remains unverified through the connected GitHub tools.
- Commits: KJV `0528297`, WEB `58d7809`, ASV `e481973`, BSB `b7b2770`, YLT `66290d4`, and John 10 tests `5875a85`.
- Next: continue the verse-by-verse speaker review into John 11, while keeping all text retrieval read-only and avoiding any production database changes for red-letter work.

## John chapter 11 checkpoint — 2026-12-02

- Added Jesus-speech annotations for 16 selected verses in John 11 to KJV, WEB, ASV, BSB, and YLT (80 annotations): verses 4, 9–11, 14–15, 23, 25–26, 34, and 39–44.
- Mixed-speaker verses were split so Martha's and the crowd's replies remain black: John 11:34, 11:39, and 11:44. The BSB section heading appended after 11:44 is excluded from the red span.
- During source verification, YLT John 11:11 was found to be missing its closing apostrophe in the copied annotation text. Corrected the exact source text and extended the red span to include the punctuation. The correction is committed as `24761d6`.
- Added regression tests for all 80 translation/verse annotations, the three BSB mixed-speaker boundaries, unannotated Martha/narrative verses, and the existing text-mismatch fallback.
- Compared all 80 annotation source texts with the corresponding read-only Supabase production rows. The final audit found no text mismatches, missing spans, invalid span boundaries, or overlapping spans.
- Commits: KJV `be10ed4`, WEB `cd72d88`, ASV `64aeadb`, BSB `ddeeecf`, YLT `f8a2852`, YLT punctuation correction `24761d6`, and John 11 tests `4707afd`.
- Vitest execution remains unverified through the connected GitHub tools. Structural/source checks are complete, but they are not a substitute for running the full test suite and type/build checks.
- Next: continue the same translation-specific speaker review with John 12.

## John chapter 12 checkpoint — 2026-12-02

- Added Jesus-speech annotations for 20 selected verses in John 12 to KJV, WEB, ASV, BSB, and YLT (100 annotations): verses 7–8, 23–28, 30–32, 35–36, and 44–50.
- Split BSB John 12:7 around the embedded “Jesus replied” attribution; kept the voice from heaven in verse 28 outside Jesus’ speech; excluded the BSB section heading appended after verse 8; and stopped verse 36 before the narrator resumes.
- Added regression coverage for all 100 selected translation/verse entries, BSB's mixed-speech boundaries, source-text reconstruction, and representative narration/heading exclusions.
- Compared all 100 annotation source texts with their corresponding read-only Supabase production rows. The audit found no text mismatches, missing spans, invalid span boundaries, or overlapping spans.
- Commits: KJV `6f2aaef`, WEB `beb3dca`, ASV `d12a8f9`, BSB `f466910`, YLT `6f8ebe5`, and John 12 regression tests `2b0b92c`.
- The connected GitHub tools still do not provide execution of the Vitest suite; the new tests are committed but not claimed as executed or passed. Full Vitest, API typecheck, and production build remain to be run in an execution environment.
- Next: continue the translation-specific speaker review with John 13.

## John chapter 13 checkpoint — 2026-12-02

- Added Jesus-speech annotations for 22 selected verses in John 13 to KJV, WEB, ASV, BSB, and YLT (110 annotations): verses 7–8, 10, 12–21, 26–27, and 31–38.
- Mixed-speaker passages are split by translation. Peter's question in verse 8, his question in verse 36, and his statement in verse 37 are not marked as Jesus' words. Verse 26 stops before the narrator describes handing over the dipped bread. BSB section headings appended after verses 17 and 35 are excluded.
- A review caught an omission in BSB John 13:38: Jesus' first question (“Will you lay down your life for Me?”) occurs before the words “Jesus replied,” so the first annotation pass had omitted it. Corrected the verse to use two red spans, covering both Jesus statements and leaving the attribution black. Regression test asserts both spans.
- The initial source/structure audit checked all 110 entries against read-only Supabase source rows with no text mismatches, missing spans, invalid boundaries, or overlaps. The BSB verse 38 correction was then re-audited directly: all 22 BSB entries match the source and have valid non-overlapping spans.
- Commits: KJV `ab5c053`, WEB `eb385b8`, ASV `43c9bed`, BSB `8bd6070`, YLT `171db32`, regression tests `83a0eee`, and BSB verse 38 correction `febfe5c`.
- Vitest has not been executed through the connected GitHub tools; the tests are committed but not claimed as passing. Full test, typecheck, and build verification remain outstanding.
- Next: continue the same source-text and speaker-boundary review with John 14.

## John chapters 13–14 follow-up — 2026-12-02

### John 13
- Added Jesus-speech annotations for 22 selected verses in each of KJV, WEB, ASV, BSB, and YLT (110 entries): verses 7–8, 10, 12–21, 26–27, and 31–38.
- Added regression tests for all 110 entries and mixed-speaker boundaries. Peter's words and narrator text remain outside Jesus' spans; BSB section headings after verses 17 and 35 are excluded.
- Corrected BSB John 13:38 after reviewing the mixed attribution: Jesus' question “Will you lay down your life for Me?” occurs before “Jesus replied,” so both spoken segments are now red while the attribution remains black.
- Commits: KJV `ab5c053`, WEB `eb385b8`, ASV `43c9bed`, BSB `8bd6070`, YLT `171db32`, tests `83a0eee`, correction `febfe5c`.

### John 14
- Added Jesus-speech annotations for 28 selected verses in each of the five editions (140 entries): verses 1–4, 6–7, 9–21, and 23–31.
- Kept speaker introductions in verses 6, 9, and 23 outside the red spans. Excluded BSB section headings appended to verses 4, 14, and 26.
- Added regression tests for all 140 entries, exact source-text reconstruction, the BSB heading exclusions, and speaker introductions.
- Compared the John 13 and John 14 annotation source texts against the corresponding read-only Supabase production rows: 250 entries checked in total, with no text mismatches, missing spans, invalid boundaries, or overlaps.
- John 14 commits: KJV `d7c56aa`, WEB `56134f8`, ASV `2199641`, BSB `6f4fe9b`, YLT `c968f29`, and tests `b30943a`.
- Vitest, API typecheck, and production build have not been executed through the connected GitHub tools; committed tests are not claimed as passing.
- Next: continue the same translation-specific source and speaker-boundary review with John 15.

## John chapter 15 checkpoint — 2026-12-02

- Added Jesus-speech annotations for all 27 verses of John 15 in KJV, WEB, ASV, BSB, and YLT (135 translation/verse entries). The chapter is a continuous discourse by Jesus in these source editions.
- BSB includes section headings in the verse text after verses 8 (“No Greater Love”) and 17 (“The Hatred of the World”). Those headings are preserved in the source text but excluded from the red spans.
- Added regression tests for all 135 entries, complete source-text reconstruction, and both BSB heading exclusions.
- Compared all 135 annotation texts with the corresponding read-only Supabase production rows. The audit found no source-text mismatches, missing spans, or invalid boundaries.
- Commits: KJV `ce73dc5`, WEB `5813015`, ASV `5bd6f14`, BSB `d2fb21b`, YLT `deeec6e`, and John 15 tests `94ddc5a`.
- Vitest, API typecheck, and production build remain unexecuted through the connected GitHub tools; tests are committed but not reported as passing.
- Next: continue the speaker-boundary review with John 16.

## John chapter 16 checkpoint — 2026-12-02

- Added Jesus-speech annotations for 29 selected verses in John 16 to KJV, WEB, ASV, BSB, and YLT (145 entries): verses 1–16, 19–28, and 31–33.
- Left the disciples' dialogue in verses 17–18 and 29–30 unannotated. In BSB, section headings appended after verses 4, 16, and 22 are excluded from the red spans.
- BSB verse 31 places Jesus' question before the attribution “Jesus replied.” The red span includes the question only; the attribution remains black.
- Added regression tests for all 145 entries, source-text reconstruction, BSB heading and attribution boundaries, and unannotated disciples' dialogue.
- Compared all 145 annotation source texts with the corresponding read-only Supabase production rows. The audit found no source-text mismatches, missing spans, invalid boundaries, or overlaps.
- Commits: KJV `522da01`, WEB `115b4d8`, ASV `bfe07c9`, BSB `6df2a3b`, YLT `73b5eb8`, and John 16 tests `e803a79`.
- Vitest, API typecheck, and production build remain unexecuted through the connected GitHub tools; no claim is made that the committed tests have passed.
- Next: continue with Jesus' prayer in John 17.

## John chapter 17 checkpoint — 2026-12-02

- Added Jesus' prayer annotations for all 26 verses of John 17 in KJV, WEB, ASV, BSB, and YLT (130 translation/verse entries). Verse 1's narrator/scene-setting introduction is left black; the prayer itself is red from its opening address to the Father.
- Excluded BSB section headings appended after verses 5 (“Prayer for the Disciples”) and 19 (“Prayer for All Believers”) while preserving the complete source verse text.
- Added regression tests for all 130 entries, full source-text reconstruction, and both BSB heading exclusions.
- Compared all 130 annotation texts with the corresponding read-only Supabase production rows. The audit found no source-text mismatches, missing spans, or invalid boundaries.
- Commits: KJV `20283ee`, WEB `2cf09d2`, ASV `b3a4f90`, BSB `9a61052`, YLT `b9a4982`, and John 17 tests `0634be7`.
- Vitest, API typecheck, and production build remain unexecuted through the connected GitHub tools; the new tests are committed but not reported as passing.
- Next: continue with Jesus' teaching in John 18, carefully distinguishing Jesus' words from Peter's denials, the officials, Pilate, and other speakers.

## John chapter 18 checkpoint — 2026-12-02

- Added annotations for 13 selected verses in John 18 across KJV, WEB, ASV, BSB, and YLT (65 entries): verses 4–9, 11, 20–21, 23, 34, 36, and 37.
- Included Jesus' quoted words repeated by the narrator in verses 6 and 9, and Jesus' repeated question in verse 7. The crowd's responses, Peter's actions, the officer's words, and Pilate's speech remain black.
- Corrected mixed-speaker BSB passages after reviewing where the attribution appears after Jesus' first spoken segment: John 18:8, 18:11, and 18:20 now use separate spans around the attribution. John 18:34 also separates Jesus' question around “Jesus asked.” In verse 37, Pilate's question is excluded and Jesus' reply is red.
- Added regression tests for all 65 entries, source-text reconstruction, BSB split passages, quoted words in narration, and other-speaker exclusions.
- Compared all 65 annotation texts with the corresponding read-only Supabase production rows. The audit found no source-text mismatches, missing spans, invalid boundaries, or overlaps.
- Commits: KJV `471830b`, WEB `51c4274`, ASV `f37101c`, BSB `4ab7ad0`, YLT `a32cb25`, BSB mixed-span correction `2cbe622`, and John 18 tests `4c4112a`.
- Vitest, API typecheck, and production build remain unexecuted through the connected GitHub tools; no claim is made that the committed tests have passed.
- Next: continue with the trial and crucifixion dialogue in John 19, including Jesus' words to Pilate, His mother, the beloved disciple, and the final sayings from the cross.

## John chapter 19 checkpoint — 2026-12-02

- Added Jesus' words in five selected verses of John 19 across KJV, WEB, ASV, BSB, and YLT (25 entries): verses 11, 26–28, and 30.
- Covered Jesus' answer to Pilate, His words to His mother and the beloved disciple, “I am thirsty,” and “It is finished.” Pilate's questions, the crowd's words, and surrounding narration remain black.
- Added regression tests for all 25 entries, exact source-text reconstruction, BSB final-saying text, and representative Pilate/narration exclusions. A follow-up test-only correction aligned the expected BSB text with the chosen quote-mark boundaries.
- Compared all 25 annotation texts with the corresponding read-only Supabase production rows. The audit found no source-text mismatches, missing spans, or invalid boundaries.
- Commits: KJV `f4bbd7d`, WEB `bec303e`, ASV `73f8611`, BSB `71e8179`, YLT `196e41e`, tests `5b8e716`, and quote-boundary test correction `7fc6e48`.
- Vitest, API typecheck, and production build remain unexecuted through the connected GitHub tools; the tests are committed but not reported as passing.
- Next: continue with the resurrection appearances and Jesus' words in John 20.

## John chapter 20 checkpoint — 2026-12-02

- Added Jesus-speech annotations for 10 selected verses in John 20 across KJV, WEB, ASV, BSB, and YLT (50 entries): verses 15–17, 19, 21–23, and 26–27, 29.
- Covered Jesus' words to Mary Magdalene, the disciples, and Thomas. In BSB, verse 15 is split around “Jesus asked,” verse 19 keeps the attribution “He said to them” black, and the section headings appended after verses 23 and 29 are excluded.
- Added regression tests for all 50 entries, full source-text reconstruction, BSB split-speech and heading boundaries, and Mary/Thomas replies.
- Compared all 50 annotation texts with the corresponding read-only Supabase production rows. The audit found no source-text mismatches, missing spans, invalid boundaries, or overlaps.
- Commits: KJV `643d562`, WEB `ed9c3cf`, ASV `32cc85b`, BSB `47d041f`, YLT `2e572c9`, and John 20 tests `aab2d1b`.
- Vitest, API typecheck, and production build remain unexecuted through the connected GitHub tools; tests are committed but not reported as passing.
- Next: complete the Gospel of John red-letter review with Jesus' closing words in John 21.

## John chapter 21 checkpoint — 2026-12-02

- Added Jesus-speech annotations for 10 selected verses in John 21 across KJV, WEB, ASV, BSB, and YLT (50 entries): verses 5–6, 10, 12, 15–19, and 22.
- Reviewed the extended conversation with Peter verse by verse. In verses 15–17, Jesus' questions and commands are red, Peter's replies remain black, and the repeated question quoted in the narration of verse 17 is included as Jesus' words. Verse 19 marks only “Follow Me,” leaving the narrator's explanation black.
- The first John 21 pass exposed several boundary mistakes: verse 5 included the fishermen's reply in some versions; verse 6 in YLT omitted closing punctuation; and the first pass included speaker attributions/Peter's answers around the commands in verses 15–17 and 19. Corrected all five translation files and inspected the resulting red segments directly.
- Added regression tests for all 50 entries, source-text reconstruction, Peter's replies, the repeated question in verse 17, and the narrator's explanation in verse 19.
- Compared all 50 annotation texts with the corresponding read-only Supabase production rows. The final structural/source audit found no text mismatches, missing spans, invalid boundaries, or overlaps.
- Commits: initial KJV `492feb1`, WEB `13ab429`, ASV `e292eab`, BSB `e0f2535`, YLT `3eab635`; boundary corrections KJV `0fcc138`, WEB `9e37502`, ASV `31a6063`, BSB `2198901`, YLT `0bde2bd`; tests `8e95aac`.
- Vitest, API typecheck, and production build remain unexecuted through the connected GitHub tools; tests are committed but not reported as passing.
- Next: perform a cross-chapter audit of the John 8–21 work and check deployment statuses before declaring this review batch complete.

## Cross-chapter audit — 2026-12-02

- Ran a combined read-only source comparison for the reviewed John 8–21 verse set across KJV, WEB, ASV, BSB, and YLT: 283 selected verses per edition, 1,415 translation/verse entries total.
- Every reviewed annotation's stored source text exactly matched its production Bible verse. Every entry had at least one span, and all span boundaries were integer, in-range, non-empty, and non-overlapping. No source mismatches or structural errors were found.
- This validates source alignment and span structure for the selected set; it does not prove that every speaker boundary is semantically perfect, nor does it replace running the automated tests.
- Deployment status check: Vercel reports failure for the latest John 21 test commit and both latest documentation commits. The status target points to Vercel's build-rate-limit upgrade page. This is a hosting build-rate limitation, not evidence that the new tests passed or failed. The latest code deployment is therefore not confirmed by this status check.
- The connected GitHub tools expose workflow-run inspection and rerun operations, but not a way to dispatch a fresh arbitrary test workflow. Vitest, typecheck:api, and build remain outstanding until they can be run in an execution environment.
- Current reviewed scope: John chapters 8–21, selected Jesus-speech passages, five English editions. Do not describe the entire Gospel of John as fully audited; continue expanding coverage and semantic review.

## Earlier-chapter audit and ASV correction — 2026-12-02

- Extended the source comparison to the existing John 1–7 annotations across all five editions (138 verses per edition, 690 entries). This found one source-text mismatch: ASV John 1:38 omitted the opening word “And” from the stored verse text.
- Restored “And” and shifted the red span by four characters so that only Jesus' question “What seek ye?” remains red. Added a regression test for the exact ASV source wording and the speech segment.
- Re-ran the John 1–7 comparison for all five editions: all 690 entries now match the corresponding read-only Supabase production source, with valid non-empty span boundaries.
- Combined with the John 8–21 audit, the current reviewed dataset contains 421 selected verses per edition, 2,105 translation/verse entries across KJV, WEB, ASV, BSB, and YLT. The source/structure audits report no remaining mismatches or invalid spans in this selected set.
- This is not a claim that every verse in all 21 chapters has been annotated or that all speaker boundaries are fully semantically audited. Automated tests, API typecheck, and production build still need execution.
- Commits: ASV John 1:38 correction `9c4accf`; regression test `0f454c6`.

## KJV John 3–7 span correction — 2026-12-02

- A cross-corpus inspection of gaps between multiple red spans found 10 KJV verses where ordinary words inside continuous Jesus speech had incorrectly been left black: John 3:5, 3:12–13; 4:24; 5:23, 5:36, 5:44–45; and 7:19, 7:34.
- Merged the red spans across the omitted words while preserving narration before Jesus' answer in John 3:5. No Bible verse wording was changed.
- Added exact expected-speech regression assertions for all 10 corrected verses, and typed the test corpus through the existing ChapterCorpus test type.
- The gap review found other multi-span breaks in BSB that correspond to speaker attributions and replies; those were intentionally kept black. After the KJV corrections, the lexical-gap scan found no further non-attribution word gaps in the selected John 1–21 annotations.
- Re-ran the complete source and span-structure comparison for all 421 annotated verses in each of KJV, WEB, ASV, BSB, and YLT (2,105 entries total). All source texts match the read-only Supabase production verses; every entry has valid, non-overlapping spans.
- Commits: KJV correction `8044d0e`; exact speech regression test `f8ed52d`; test typing refinement `0ee5b1d`. The earlier ASV John 1:38 source correction is `9c4accf`, with regression coverage `0f454c6`.
- Automated Vitest, API typecheck, and production build have still not been executed. Vercel status checks are failing at the account build-rate limit; this is not a test result. Do not report these tests as passing.
- Continue semantic review and expand coverage; the 421 verses per edition are the current annotated set, not every verse in John.

## Additional John 4–7 and punctuation-boundary review — 2026-12-02

- A second pass over every inter-span gap exposed five more KJV omissions in continuous Jesus speech: John 4:35 (“then”), 5:21 (“them;”), 6:63 (both occurrences of “they”), 7:17 (“whether”), and 7:33 (“then”). Merged the spans and added these five exact passages to the regression test.
- A boundary review also found omitted words at the edges of KJV John 4:26 (“he”) and John 6:62 (“What”). Both are now included and covered by exact-speech assertions.
- Reviewed remaining text between multiple red spans across the selected set. The remaining lexical gaps correspond to speaker attributions, narrator explanations, or another speaker's replies (not omitted Jesus words); these are intentionally left black.
- Reviewed trailing punctuation in the selected annotations. Restored the final sentence punctuation/closing quotation marks in KJV, WEB, ASV, BSB, and YLT where the spoken phrase had been cut off. Added a regression test for those nine punctuation boundaries. The ASV square-bracket marker at John 8:11 and the YLT narration dash at John 6:5 remain outside the spoken span.
- Rechecked all 421 annotated verses in each of the five editions against production Supabase text: 2,105 entries, with zero source mismatches, missing spans, invalid boundaries, or overlaps.
- Commits: KJV extra span corrections `6c6194f`, KJV edge corrections `a19fad2`; regression tests `f711c7d` and `621f16b`; punctuation corrections KJV `6cce4e5`, WEB `2bd3248`, ASV `9bd4f5f`, BSB `ba569e8`, YLT `cb15015`; punctuation regression test `ef0d1ad`.
- Automated Vitest, API typecheck, and production build remain unexecuted. The Vercel build-rate-limit status is a hosting limitation, not evidence of test success or failure.

## John speech-edge punctuation and quotation audit — 2026-12-02

- Continued the KJV edge review and corrected two more incomplete spans: John 4:26 now includes the final word “he,” and John 6:62 now includes the opening word “What.” Both exact spoken passages are protected by tests.
- A punctuation scan found omitted sentence punctuation or closing quotation marks in John 18:9 across all five editions, plus selected BSB John 4:17, 8:58 and John 21:17 spans. Extended those red spans to include the complete spoken ending.
- A separate opening-boundary scan found opening quotation marks left black in WEB John 10:1, 10 BSB passages, and 11 YLT passages. Included the quotation marks with the spoken text and added a regression test covering all 22 cases. Updated existing exact-text expectations affected by these changes.
- Rechecked the selected annotations: no remaining punctuation-only opening gaps were found. The only trailing non-letter suffixes left outside spans are the ASV John 8:11 square-bracket marker and the YLT John 6:5 narration dash; neither is part of Jesus' spoken words.
- Commits: KJV edge correction `a19fad2`, edge regression `621f16b`; punctuation corrections KJV `6cce4e5`, WEB `2bd3248`, ASV `9bd4f5f`, BSB `ba569e8`, YLT `cb15015`; opening-quote corrections WEB `728e8a2`, BSB `c258cfd`, YLT `d1bc80a`; punctuation/quote tests `ef0d1ad`, `77b4582`, and adjusted assertions `0c244ef`.
- The 2,105-entry Supabase source and structural audit remains clean. Vitest, API typecheck, and production build still have not been executed; Vercel is returning its build-rate-limit failure status.

## Final verification checkpoint — 2026-12-02

- Added the previously missing Jesus-speech annotations for John 11:7 and 13:11 across KJV, WEB, ASV, BSB, and YLT (10 new entries). Added the missing first spoken clause in BSB John 18:37 while keeping “Jesus answered” as narration/attribution outside the red spans.
- Corrected BSB John 19:30 so only “It is finished.” is red; the actions that follow are narration. Also corrected the ASV John 18:6 comma boundary.
- Completed the remaining test-fixture typing fixes by using the shared `ChapterCorpus` type for indexed test access.
- Final annotated set: 423 verses per edition across five editions (2,115 translation/verse entries). The read-only Supabase source comparison found exact source-text matches for all entries. The final structural scan found zero missing spans, invalid offsets, or overlaps.
- GitHub Actions verification passed on commit `a4cee50`: Reader verification run `46854117338` passed `npm test` (461 tests), `npm run typecheck:api`, `npx tsc --noEmit`, and `npm run build`. CI run `46854117586` also passed Python syntax validation, API type-check, all web/API tests, and the production build.
- Vercel still reports a build-rate-limit failure for the latest commit. GitHub Actions verification is green, but this Vercel status does not confirm a new Vercel deployment.
- The current annotated scope is 423 selected verses per edition, not every verse in the Gospel of John. Continue the verse-by-verse semantic review and expand coverage carefully.

## Expanded regression verification — 2026-12-02

- Added exact spoken-text assertions for the newly completed John 11:7 and 13:11 passages in all five translations, and included those verses in the broader chapter test sets.
- Added an explicit BSB John 18:37 regression assertion covering both of Jesus' spoken segments while leaving Pilate's and the narrator's words black.
- Latest verification commit: `419fe8d`. GitHub Actions CI run `46854482030` passed all 471 tests across 29 test files, the server-side API type-check, and the production build. Reader verification run `46854481964` also passed all 471 tests, `typecheck:api`, full `npx tsc --noEmit`, and `npm run build`.
- The 423 annotated verses per edition (2,115 entries total) remain source-aligned with Supabase and have structurally valid, non-overlapping spans.
- Vercel continues to report the account build-rate-limit failure; do not interpret that status as a failed GitHub build or as confirmation of a new Vercel deployment.
- Next review: continue checking unannotated John verses for any remaining direct speech by Jesus, then broaden the semantic review beyond the currently selected 423 verses per edition.

## Coverage sweep and latest green run — 2026-12-02

- Reviewed unannotated verses across John 1–21 in the KJV and BSB corpora using speaker-attribution and direct-speech cues. The candidates surfaced by that sweep were other speakers (including John the Baptist, the healed man, Martha, disciples, the crowd, Pilate) or narrator retellings/quotations, not additional direct Jesus speech to mark. This is a targeted cue-based sweep, not a claim that every unannotated verse has received a complete manual review.
- Checked John 11 and John 13 specifically: the new John 11:7 and John 13:11 passages are now included in both the expanded chapter lists and exact expected-speech tests for all five editions.
- Added a dedicated BSB John 18:37 test for both of Jesus' speech segments, with the attribution “Jesus answered” kept black.
- Latest code/test commit `419fe8d`: CI run `46854482030` passed 471 tests (29 files), API type-check, and production build. Reader verification run `46854481964` passed the same 471 tests, `typecheck:api`, full TypeScript `npx tsc --noEmit`, and production build.
- No new Bible text or annotation entries were added in this sweep; the source-aligned scope remains 423 annotated verses per edition (2,115 entries total).
- Vercel still reports the build-rate-limit account status. GitHub Actions is green; a new Vercel deployment is not confirmed by that status.

## Bible Reader visual wiring fix — 2026-12-02

- Inspected the actual /bible reader path and confirmed that BibleReaderPanel uses the per-version local corpus and renders jesus-red-letter spans. The component had not imported its own BibleReaderPanel.css, so the correct red-letter color rule could be absent from the live reader even when annotation data was correct.
- Added the missing CSS import to src/components/BibleReaderPanel.tsx. The imported stylesheet contains the matching selector for .bible-reader-panel .bible-chapter .verse-study-link .jesus-red-letter and a separate dark-mode red color.
- Verified after the visual wiring fix on commit bb3ef84: Reader verification run 46855193349 passed all 471 tests, API type-check, full TypeScript check, and production build. CI run 46855193403 also passed Python syntax validation, API type-check, all tests, and production build.
- The reader selects independent KJV, WEB, ASV, BSB, and YLT John corpora by the selected version abbreviation; it does not use the database's coarse whole-verse flag for these translations.
- Vercel continues to show the account build-rate-limit failure. GitHub Actions confirms the build, but Vercel deployment remains unconfirmed.

## ASV John 1:38 source-text correction — 2026-12-02

- The full 21-chapter source-alignment audit found one mismatch: the ASV John 1:38 annotation had accidentally omitted the opening word “And” from its stored verse text, although the red span correctly highlighted only “What seek ye?”.
- Restored the missing word and shifted the span offsets by four characters, preserving the original Jesus-speech highlight.
- Added/confirmed a regression assertion that checks the exact full ASV verse, the red question, and the unchanged black narration.
- Re-ran the complete read-only Supabase source/structure audit across all five editions and every current annotation entry: 423 verses per edition, 2,115 entries total. No source-text mismatches, missing spans, invalid boundaries, or overlaps remain.
- Correction commit: `9c4accf65c12f6370c4e8cafc2593042ccf4f52e`.
- The ASV correction commit has no associated GitHub Actions workflow run. Vercel reports the known account build-rate-limit failure. The previous verified checkpoint `419fe8d` passed 471 tests, API type-check, and production build before this final text-data correction; the exact correction commit has not yet had those checks rerun.

### Verification clarification

- The latest full application verification before the ASV John 1:38 data-only correction was performed after the reader stylesheet fix on commit `bb3ef8494075f4afcd14d82d15fee9fcb39ea25b`: GitHub Actions run `46855193403` passed Python syntax validation, API type-check, all 471 tests, and production build; reader verification run `46855193349` passed 471 tests, API type-check, full TypeScript check, and production build.
- The ASV John 1:38 correction commit `9c4accf65c12f6370c4e8cafc2593042ccf4f52e` was made afterward and has not yet received a fresh Actions run. Vercel's status remains the account build-rate-limit failure, not an application test result.
