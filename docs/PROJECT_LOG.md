# Bible Arena — Project Activity Log

> **Living project record.** Update this file after every meaningful work session until Bible Arena is completed. Record what was actually done, what was verified, what failed, decisions and reasons, and the next safe step. Do not rewrite history to make unfinished work look complete.

## 1. How to use this log

For each session, add a newest-first or chronological dated entry under **Session history**. Each entry should capture:
- Goal and scope
- Repository/branch and relevant files
- Actions and commands (omit secrets and private credentials)
- Results and verification evidence
- Challenges/errors and how they were handled
- Decisions and why they were made
- Remaining work and the exact next step

Keep this file factual. Distinguish **implemented**, **tested**, **deployed**, **available to users**, and **planned**. A successful build is not proof that a live feature works end to end.

## 2. Project identity and mission

- **Project:** Bible Arena
- **Repository:** https://github.com/ejembiedwin36-oss/bible-arena
- **Default branch:** `main`
- **Owner's GitHub account:** `ejembiedwin36-oss`
- **Product:** multilingual Bible reading, study, devotion, learning/challenges, audio, and AI-assisted Scripture platform.
- **First major local-language priority:** Idoma.
- **Planned languages:** English, Idoma, Igbo, Yoruba, Hausa, Tiv, Igala, and Efik/Calabar/Cross River coverage.
- **Core rule:** Scripture text must be clearly distinguished from commentary, study material, and AI-generated explanations. Only content with appropriate rights may be imported or distributed.

See also:
- [Product Requirements](PRODUCT_REQUIREMENTS.md)
- [Implementation Roadmap](IMPLEMENTATION_ROADMAP.md)
- [Beginner Project Guide](BIBLE_ARENA_BEGINNER_PROJECT_GUIDE.md)
- [Agent instructions](../AGENTS.md)

## 3. Working rules

1. Protect the live application and production database. Do not run destructive, schema-changing, migration-changing, billing, or deployment actions without explaining the impact and receiving the owner's explicit approval.
2. Prefer small, reviewable changes. Inspect the current code and repository state before editing.
3. Never invent historical migrations, Bible text, licensing permissions, test results, deployment URLs, or feature completion.
4. Never commit passwords, access tokens, service-role keys, database URLs containing credentials, or other secrets. Do not copy terminal output containing credentials into this log.
5. Explain unfamiliar concepts and commands in beginner-friendly language. Work step by step and let the owner run local commands when local access is required.
6. After code changes, run relevant tests/build/type checks where possible and report exactly what passed, failed, or could not be run.
7. After every work session, update this log and the relevant learning/challenge notes. Keep the README documentation links current.
8. Preserve existing working features and user data. Do not perform broad refactors as a side effect of an unrelated fix.
9. A language catalogue row is not proof that Scripture in that language is imported. A speech model integration is not proof of transcription accuracy.
10. Keep a clear next-step handover so work can resume without guessing.

## 4. Current technology

- Frontend: React 19, TypeScript, Vite 7, React Router
- Backend/database: Supabase and PostgreSQL
- Tests: Vitest and repository CI
- Deployment: Vercel
- Source control: GitHub
- Idoma ASR baseline: Meta OmniASR; GPU hosting has been postponed
- Local owner workstation for this current recovery task: Windows, repository at `C:\\Users\\DELL\\Desktop\\bible-arena`
- Supabase project ref: `fqsjzjduawcevqlammzm` (project name: `bible-arena`)

## 5. Current verified product and data status

### Application features

The active application includes the Bible Reader, Verse Study, Topic Study, bookmarks, verse-linked notes, Daily Devotion route, and a starter Bible Arena Challenge. Some features have limited or empty content and must not be described as fully populated.

Recent bookmark reliability work:
- Commit `89d9d7e12c8ebe29370d326095abbbaa51e91f12` — `fix(bookmarks): prevent duplicate toggles and surface save errors`.
- Commit `1b102a4303c487b7cafb220c4582ee02e3571825` — `fix(bookmarks): disable verse action while saving`.
- At the time of that work, CI and Reader verification passed for the latest commit. Live signed-in bookmark verification remained a user-side follow-up.
- A successful Vercel deployment was reported, but the direct production application URL had not yet been confirmed in the handover. Do not treat a Vercel dashboard URL as the public app URL.

### Supabase project and database

On 2026-11-19, the Supabase project was restored from inactive status and reached `ACTIVE_HEALTHY`. The restore was explicitly approved by the owner. The audit described below was read-only; no schema or data changes were made.

Read-only audit findings recorded on 2026-11-19:
- `bible_books`: 66
- `bible_chapters`: 1,189
- `bible_verses`: approximately 62,200 total (31,102 KJV and 31,098 WEB in the audit)
- `bible_versions`: KJV and WEB present, active, and marked rights-verified in the database
- `languages`: 8 catalogue entries
- `devotions`, `devotion_scriptures`, `devotion_completions`: 0 rows
- `bookmarks`, `user_notes`: 0 rows at audit time
- `topics`: 4; `topic_scriptures`: 8
- `reading_plans`: 1; `reading_plan_days`: 3; `reading_plan_readings`: 3
- `arena_questions`, `arena_question_options`: 0 rows
- `prayer_entries`: 0 rows
- Idoma has a language catalogue entry but `bible_text=false`; its Bible text has not been imported.
- John 3:16 was read directly from the live database and KJV and WEB wording differed as expected.

Two Bible data models exist:
- The newer active reader path uses `bible_versions` and `bible_verses`.
- A legacy `bible_translations` / `bible_translation_verses` structure also exists; the audited legacy verse rows matched the joined KJV verse text.
- Do not delete, merge, or migrate either model until all code and database dependencies have been reviewed.

### Database security/performance audit

The 2026-11-19 read-only advisor review reported:
- RLS enabled on all 34 public tables.
- `maintenance_users` and `voice_speaker_dataset_assignments` had RLS enabled but no direct policies; the first is documented as service-role-only, and the second appears to use a secured RPC path.
- Six voice workflow SECURITY DEFINER RPCs were executable by authenticated users. Their bodies were inspected for authorization/ownership/consent checks; do not revoke them blindly.
- Admin role-management functions were executable only by postgres/service_role.
- Advisor warnings included disabled leaked-password protection, unindexed foreign keys, RLS policies re-evaluating `auth.uid()`, multiple permissive SELECT policies, duplicate index pairs, and unused indexes.
- No security/performance fixes were applied during the audit. Any changes require a focused plan and explicit approval.

### Migration history and recovery

- The live Supabase migration history showed 38 migration records, dated 2026-09-14 through 2026-10-25.
- GitHub `supabase/migrations` currently contains a README and one SQL file, not the full historical SQL set.
- The migration README says live migration history is the production source of truth.
- The missing historical SQL files were not found in the inspected GitHub directory history. Do not fabricate them or pretend that a reconstructed schema dump is the original migration history.
- The safe recovery approach is to preserve a reviewed schema-only dump, compare it with the SQL files actually present in GitHub, document the live migration inventory, and agree on a clean forward-looking baseline. Do not run `db pull`, `db push`, `migration repair`, or reset as a shortcut.

## 6. Session history
### 2026-11-22 — Reusable English version preparation and source-rights review

**Goal:** Move English Bible version expansion forward without touching production data or beginning Idoma work.

**Implemented in GitHub `main`:**
- Added `scripts/prepare-bible-version-import.mjs`, a reusable offline preparation module/CLI. It validates expected book/chapter/verse counts, rejects malformed and duplicate chapter/verse keys, requires every verse to map to a supplied existing chapter ID, rejects empty text, and preserves red-letter booleans only when explicitly supplied by the source.
- Added `scripts/prepare-bible-version-import.test.ts` with tests for successful mapping, duplicate rejection, missing chapter mappings, count mismatch, and explicit red-letter metadata.
- Added `docs/REUSABLE_ENGLISH_VERSION_IMPORT.md` documenting the command, input shape, safeguards, and source candidates.
- Existing KJV-specific preparation/import scripts were left unchanged. The new utility does not contain Supabase credentials, network calls, database writes, or catalogue activation logic.

**Source/rights review:**
- eBible.org's ASV 1901 edition page identifies the translation as public domain and offers USFM/USFX/VPL formats.
- Berean Bible's publisher terms state that the Berean Bible and Majority Bible texts were dedicated to the public domain on 2023-04-30, and the publisher download page offers USFM/USJ/USX. eBible.org also lists the BSB as public domain.
- ASV and BSB are the first practical English source packages to prepare, subject to verifying the downloaded file's origin, edition, canon, checksum, and normalized corpus. This does not imply that they have already been imported.
- TPT, Amplified, and GNT remain blocked for full-text app distribution until the appropriate written permissions are obtained.

**Verification state:**
- The new files were fetched back from GitHub after creation.
- The initial script commit's Vercel status was reported `success`; later commits for tests/docs were still `pending` at the last status check. This is not a confirmed all-green CI result.
- No local `npm test` or build was run from the connected GitHub operation.
- No production database rows, schema, grants, Auth settings, migrations, or deployment settings were changed.

**Next exact step:** Obtain the publisher/eBible ASV and BSB source archives, inspect their license/copyright files and archive contents, calculate checksums, normalize a staging corpus, and run the reusable validator against the live canonical book/chapter map exported read-only. Do not insert or activate either edition in production until all validation and Reader mapping checks pass.

### 2026-11-19 — Supabase recovery and schema-export preparation

**Goal:** Preserve the live Supabase schema and establish a safe way to inspect/reconcile the missing migration history.

**Completed and verified:**
1. The owner approved restoring the inactive Supabase project. Restore succeeded and the project reached `ACTIVE_HEALTHY`.
2. Performed read-only data, schema, migration-history, RLS, function, and advisor inspections. No database writes were performed.
3. Confirmed 38 live migration-history records and the incomplete migration SQL history in GitHub.
4. On the Windows workstation, confirmed Git repository at `C:\\Users\\DELL\\Desktop\\bible-arena`, branch `main`, initially clean and up to date with `origin/main`.
5. Confirmed Node.js `v24.22.1`, npm `11.19.1`, and Supabase CLI `3.2.0` through `npx --yes supabase@latest`.
6. Authenticated the Supabase CLI and linked the local repository to project ref `fqsjzjduawcevqlammzm`.
7. Checked `supabase db dump --help`. The intended export is schema-only, limited to schema `public`, and saved outside the repository in `C:\\Users\\DELL\\Desktop\\bible-arena-schema-audit\\public-schema.sql`.
8. A dry run confirmed the target project and options but did not create a file.
9. The real export did not complete because Docker's Linux engine was unavailable. Docker CLI/Desktop are installed, but `docker info` still reports that it cannot connect to `dockerDesktopLinuxEngine`.

**Challenges and lessons:**
- Supabase CLI `db dump` depends on Docker. Having the Docker command installed is not enough; the Docker Desktop engine/daemon must be running.
- The owner shared a temporary CLI login-role credential in a dry-run output. It was not the main database password or Supabase API token. Treat it as exposed and expired/short-lived; never repeat it, save it, or ask the owner to paste credentials. Do not request the main database password.
- The Supabase CLI created `supabase/.temp/` locally. This folder was untracked, and the repository has no root `.gitignore` according to the local inspection. Do not commit `.temp` or other local cache files. Review ignore rules before changing them.

**No changes made:** No database schema/data changes, no migration history repair, no migration push/pull, and no schema export file was produced.

**Handover update:** This original preparation entry is superseded by the later `2026-11-19 — Docker recovery, schema-only export, and first inventory` entry below. Docker is running and the schema export is complete; continue from that later entry's read-only inspection step. Do not repeat the export or execute the dump unless a new snapshot is deliberately required.



### 2026-11-19 — Docker recovery, schema-only export, and first inventory

**Goal:** Complete the safe production schema snapshot after Docker became available, verify the export, inspect its object inventory, and compare the repository's tracked migration directory.

**Completed and verified:**
1. Owner opened Docker Desktop. `docker info` displayed a healthy Client and Server section (Docker Engine 29.9.2, Docker Desktop on Linux/WSL2); the earlier missing `dockerDesktopLinuxEngine` pipe error was resolved.
2. Created the external audit folder `C:\\Users\\DELL\\Desktop\\bible-arena-schema-audit`.
3. Successfully ran the read-only schema-only export:
   ```powershell
   npx --yes supabase@latest db dump --remote --schema public --file "$HOME\\Desktop\\bible-arena-schema-audit\\public-schema.sql"
   ```
4. PowerShell verified the file exists (`Test-Path` returned `True`) and its size is **93,729 bytes**.
5. Inspected the dump header and counted declarations: **34 tables**, **64 RLS policies**, **15 functions**, and **65 indexes**. The initial exact search for `^CREATE FUNCTION` returned zero because this dump uses `CREATE OR REPLACE FUNCTION`; the corrected search found 15. This was a search-pattern correction, not missing database functions.
6. Inspected GitHub `supabase/migrations`: it contains `README.md` and one tracked SQL file, `20261025223416_maintenance_users.sql`. That SQL file's comments refer to a preceding production migration version `20261025223408`; that earlier SQL file is not present in the current directory listing.
7. Confirmed the export is stored outside the repository. It has not been committed. No production schema/data changes, migration repairs, pushes, pulls, resets, or local migration-history edits were performed.

**Challenges and lessons:**
- Docker CLI being installed did not mean the Docker Engine was running. Starting Docker Desktop made the Linux Server endpoint available.
- The first function-count pattern was too narrow. PostgreSQL's `CREATE OR REPLACE FUNCTION` declaration needed to be included.
- A schema dump is a snapshot of the current schema; it is not the original 38-step migration history and does not recreate missing historical migration SQL.
- The GitHub migration folder has one SQL file plus its README, not the complete historical set. Do not fabricate the missing 37 migration files or infer their contents from the final schema.
- The 93,729-byte dump remains a local audit artifact outside Git. Do not commit it or paste its full contents into chat.

**Decisions:** Keep the export outside the repository; continue read-only comparison and inventory. Do not run `db pull`, `db push`, `migration repair`, reset, or any schema-changing command as part of this recovery.

**Database/deployment impact:** Read-only production schema export only. No production writes and no deployment changes.

**Remaining work:**
- [ ] Build a complete, verified inventory of exported tables, functions, policies, indexes, triggers, views, types, grants, and dependencies.
- [ ] Compare the current schema snapshot with the single tracked SQL migration and identify what can and cannot be explained by that file.
- [ ] Capture the exact 38 live migration version identifiers from the read-only migration-history source (if not already recorded in a durable, safe audit note).
- [ ] Review repository status and ignore rules before any local source-control operation; keep `supabase/.temp/` and the external dump out of commits.
- [ ] Agree on a forward-only migration/baseline plan before changing migration files or database state.

**Next exact step:** Continue read-only inspection of the schema dump and compare its `maintenance_users` definition with the tracked `20261025223416_maintenance_users.sql`. Do not execute the dump or migration SQL.

### Earlier verified implementation work (before 2026-11-19)

- The bookmark duplicate-toggle/error-handling fix was committed as `89d9d7e12c8ebe29370d326095abbbaa51e91f12`.
- The bookmark button saving/disabled-state fix was committed as `1b102a4303c487b7cafb220c4582ee02e3571825`.
- CI and Reader verification were reported successful for the latest bookmark commit.
- Daily Devotion route and starter Bible Arena Challenge route exist, but the live devotional/question content tables were empty in the 2026-11-19 audit.
- KJV and WEB were verified in the live database. Do not claim other translations are imported without new evidence.
- Idoma ASR integration code and secure server-side proxy exist, but no live paid GPU endpoint is deployed and real Idoma accuracy has not been measured. No Runpod charge was incurred in the earlier deployment attempt.


**Additional English-source review (2026-11-22):**
- Expanded the candidate register with YLT and Darby, both listed by eBible.org as public domain with structured download formats.
- Added BBE as a candidate pending exact edition/package review.
- Added Douay-Rheims 1899 and Revised Version 1895 as conditional candidates; their canon/package content requires an explicit decision because they include books outside the 66-book Protestant canon.
- Source archives for ASV and BSB were identified from their official download pages, but automated archive downloads were unsuccessful in this environment. No third-party mirror was substituted.
- Updated the CLI entry-point detection to use a resolved file URL, avoiding platform-specific path comparison; removed an unused import.
- GitHub Actions CI and Reader verification both completed successfully for commit `69366283f1625bb197b5499b98baeee48cdf3e45`. The CI job's dependency install, API type-check, web/API tests, and production build steps all reported success. Subsequent documentation and one-line CLI cleanup commits are newer; their own latest workflow status must still be checked before claiming the tip of `main` is green.

**Next exact step:** Secure the official ASV and BSB archives through a reliable download route, inspect the embedded copyright files and USFM book/chapter markers, then write and test a source-specific normalizer. Keep TPT/AMP/GNT permission-gated. Do not use mirrors or create version records as a shortcut.


**Publisher package pinning:** Inspected the official `BSB-publishing/bsb2usfm` repository. Its `LICENSING_INFO.md` explicitly separates public-domain BSB/MSB text from MIT-licensed conversion software; its README identifies BSB as a full 66-book edition. The latest release inspected was `v5.24`, with standard `BSB_usfm.zip` asset size 1,647,915 bytes. The importer documentation now pins this release and the eBible ASV USFM/USFX package links. The release archive itself could not be downloaded in this execution environment, so no BSB/ASV corpus has been staged or imported.

## 7. Open challenges and backlog

### P0 — Preserve production schema safely
- [x] Start Docker Desktop and confirm Docker engine is healthy.
- [x] Export the live `public` schema to the external audit folder (schema-only; read-only).
- [x] Verify the export file exists and record its byte size (93,729 bytes).
- [x] Inspect the first object counts: 34 tables, 64 policies, 15 functions, 65 indexes.
- [ ] Complete the detailed dump-to-tracked-SQL comparison and dependency inventory.
- [ ] Document all 38 live migration version identifiers using verified output; do not invent missing migration SQL.
- [ ] Agree on a safe forward migration/baseline strategy before any migration command changes production or local migration history.

### P1 — Repository hygiene and reproducibility
- [ ] Review local `git status` and `.gitignore` before committing any local changes.
- [ ] Ensure Supabase CLI cache `supabase/.temp/` is ignored and never committed.
- [ ] Record the exact local setup and safe commands in the beginner guide.

### P1 — Product content completeness
- [ ] Decide and implement a legitimate licensed-content path for additional translations, especially Idoma.
- [ ] Populate devotional content only from reviewed, authorized material.
- [ ] Build and review a real Arena question bank with sourced/checked answers.
- [ ] Verify reading-plan content and progression with a real user flow.
- [ ] Test signed-in bookmarks and notes against the live application.

### P1 — Production readiness
- [ ] Confirm the canonical public Vercel app URL.
- [ ] Review Supabase security advisor findings and decide on each remediation individually.
- [ ] Consider enabling leaked-password protection only after explaining and receiving owner approval.
- [ ] Review database performance findings and apply only justified, tested changes.
- [ ] Run complete frontend, API, and relevant database integration tests.

### P2 — Idoma voice and multilingual expansion
- [ ] Choose an affordable and sustainable ASR hosting path.
- [ ] Deploy only after owner approval of any costs.
- [ ] Obtain properly consented Idoma speech samples and appropriate usage rights.
- [ ] Benchmark real transcription accuracy with native speakers before making quality claims.
- [ ] Add licensed written Idoma Scripture when a legitimate source and permission are secured.
- [ ] Expand other local languages and translations only when content and rights are verified.

### Product completion
- [ ] Complete the roadmap phases in a tested, release-ready state.
- [ ] Complete security, accessibility, mobile, performance, backup/recovery, and deployment checks.
- [ ] Prepare user-facing documentation and a verified launch checklist.
- [ ] Record final release version, commit, deployment URL, and known limitations here.

## 8. Session entry template

Copy this section for every future work session:

```markdown
### YYYY-MM-DD — Short session title

**Goal:**
**Branch / starting commit:**
**Files or services inspected:**
**Actions taken:**
**Commands run (secrets removed):**
**Verification and results:**
**Challenges / errors:**
**Decisions and reasons:**
**Changes committed (SHA and message):**
**Database/deployment impact:**
**Remaining work:**
**Next exact step:**
```

## 9. Completion rule

This log remains active until the owner and project team agree that Bible Arena has met its release requirements. At completion, add a final release report with verified functionality, test results, security review, content/licensing status, deployment URL, commit/tag, known limitations, and post-launch maintenance plan.


### 2026-11-19 — Verified tracked maintenance_users migration against production schema

**Goal:** Finish the first exact comparison between the checked-in `maintenance_users` migration and the read-only production schema snapshot.

**Files/services inspected:** External schema snapshot `C:\\Users\\DELL\\Desktop\\bible-arena-schema-audit\\public-schema.sql`; GitHub file `supabase/migrations/20261025223416_maintenance_users.sql`.

**Verification evidence from PowerShell output:**
- Production table has `user_id uuid NOT NULL` and `created_at timestamptz DEFAULT now() NOT NULL`.
- Production primary key is `maintenance_users_pkey` on `user_id`.
- Production foreign key references `auth.users(id)` with `ON DELETE CASCADE`.
- Production has `ENABLE ROW LEVEL SECURITY` for this table.
- The dump shows a `SELECT` grant to `service_role`; it shows no grants to `anon` or `authenticated`. This is consistent with the tracked migration's revoke-and-grant intent.
- The tracked migration defines the same columns, primary key, foreign key, RLS enablement, and service-role-only direct table access.

**Result:** The tracked `20261025223416_maintenance_users.sql` migration matches the inspected production table structure and security state. This conclusion is limited to this one table/migration; it does not reconcile the full 38-entry production migration history.

**Actions / production impact:** Read-only inspection only. No SQL was executed against production, no migration history was changed, and no database schema or data was modified. The schema dump remains outside Git and must not be committed.

**Challenges / decisions:** The dump formats the table's final permissions as a grant to `service_role`; it does not need to reproduce the migration's original `REVOKE` statements verbatim to represent the same resulting access state.

**Next exact step:** Continue the read-only inventory by recording the exact 38 production migration version identifiers from verified migration-history output, then assess the broader schema/object/dependency differences. Do not run `db pull`, `db push`, migration repair, reset, or schema-changing SQL until a safe forward-only plan is reviewed and explicitly approved.


### 2026-11-19 — Captured exact production migration history

**Goal:** Record the complete production migration version list from the live Supabase migration history, using a read-only operation.

**Service / project:** Supabase project `bible-arena` (`fqsjzjduawcevqlammzm`).

**Action:** Listed production migrations using the Supabase migration-history listing operation. No SQL was executed and no migration was applied, repaired, deleted, or reordered.

**Verified result:** Exactly 38 migration records were returned, spanning `20260914130719` through `20261025223416`. The exact version/name pairs are:

- `20260914130719` — `initial_bible_arena_foundation`
- `20260914130724` — `seed_initial_language_catalog`
- `20260914130734` — `harden_foundation_functions`
- `20260914130749` — `revoke_public_function_execute`
- `20260916075538` — `add_jesus_words_to_bible_verses`
- `20260920220547` — `add_reading_plan_day_structure`
- `20260923081412` — `add_bible_import_batches`
- `20260923222027` — `scale_foreign_key_indexes`
- `20260929151156` — `scale_user_activity_indexes`
- `20260929213709` — `add_bible_verses_reader_index`
- `20260929214156` — `remove_duplicate_bible_verse_index`
- `20260930135105` — `add_independent_language_preferences`
- `20260930223901` — `create_voice_audio_uploads`
- `20260930223910` — `create_voice_audio_storage_policies`
- `20260930224914` — `optimize_voice_audio_rls_policies`
- `20261002092854` — `phase1_language_capabilities_and_reader_integrity`
- `20261002094407` — `harden_bible_reader_integrity`
- `20261002094456` — `add_bible_book_order`
- `20261002094528` — `remove_redundant_reader_indexes`
- `20261002161253` — `add_translation_verse_fk_index`
- `20261005090448` — `add_voice_language_evaluation_samples`
- `20261005090456` — `harden_voice_evaluation_trigger_function`
- `20261005092734` — `fix_voice_review_notes_column`
- `20261005143538` — `create_voice_reviewer_assignments`
- `20261005143940` — `secure_voice_language_reviewer_workflow`
- `20261005144017` — `allow_assigned_voice_upload_review`
- `20261005145143` — `add_voice_asr_dataset_export_fields`
- `20261011175727` — `harden_voice_asr_review_permissions`
- `20261011175736` — `remove_legacy_voice_sample_update_policy`
- `20261011180347` — `add_voice_speaker_consent_foundation`
- `20261011180502` — `secure_voice_contribution_rpc`
- `20261011181113` — `add_voice_consent_withdrawal`
- `20261011181501` — `add_speaker_dataset_assignments`
- `20261011182639` — `add_voice_reviewer_assignment_admin_rpc`
- `20261011182811` — `enforce_speaker_split_on_asr_eligibility`
- `20261011184036` — `make_speaker_dataset_split_immutable`
- `20261025223408` — `add_maintenance_users`
- `20261025223416` — `expose_maintenance_users_to_service_role`

**Interpretation:** The live migration history is now documented from the returned records. The GitHub `supabase/migrations` directory was previously observed to contain only `20261025223416_maintenance_users.sql` and its README. Therefore, the 37 earlier production migration SQL files are not currently represented in that directory listing. Do not fabricate those files from the final schema dump or mark the repository fully reconciled.

**Production impact:** Read-only history listing. No schema, data, or migration-history changes.

**Next exact step:** Perform a read-only comparison of the 38 production version/name pairs against the repository's tracked migration filenames and inspect the existing Supabase migration README. Then decide, with explicit owner review, whether a safe baseline/forward-only migration-history strategy is needed. Do not run migration repair, reset, `db pull`, `db push`, or schema-changing SQL during this audit.


### 2026-11-19 — Compared production migration history with tracked migration directory

**Goal:** Check whether the 38 live migration records have matching SQL files in the repository, and read the migration directory guidance.

**GitHub evidence:** Fetched `supabase/migrations` directory on `main`. It contains exactly two files:
- `README.md`
- `20261025223416_maintenance_users.sql`

Read `supabase/migrations/README.md`. It says the live Supabase migration history remains the source of truth for migrations already applied to production, and new database changes should be represented as SQL migration files and applied through the controlled workflow. It also summarizes recent voice/Idoma ASR database work.

**Comparison result:** The only tracked SQL migration filename corresponds to production version `20261025223416`. The other 37 production history records do not have matching SQL files in this directory. The README is guidance, not a substitute for those historical SQL files.

**Decision:** Do not fabricate the missing 37 migration SQL files from names, comments, or the final schema dump. Preserve the verified production history and schema snapshot as separate evidence. Any baseline or forward-only recovery plan must be reviewed before changing migration history or production.

**Next exact step:** Continue read-only schema inventory: compare production objects (tables, columns, constraints, indexes, policies, functions, triggers, views, grants) with the repository's tracked schema/migration artifacts and identify dependencies. No migration repair, reset, `db pull`, `db push`, or schema-changing SQL.


### 2026-11-19 — Read-only audit of bible_books and its chapter relationship

**Goal:** Continue the production schema audit by documenting the verified structure, constraints, indexes, RLS policy, and grants for the Bible book catalogue.

**Source and scope:** Read-only inspection of the schema-only export at `C:\\Users\\DELL\\Desktop\\bible-arena-schema-audit\\public-schema.sql`. No SQL was executed against production and no database objects or data were changed.

**Verified findings:**
- `bible_books` has columns `id`, `canonical_key`, `name`, `abbreviation`, `testament`, `category`, `chapter_count`, `traditional_author`, `authorship_status`, `historical_context`, `intended_audience`, `purpose`, `summary`, `created_at`, and `book_order`.
- Check constraints require `chapter_count > 0` and `testament` to be either `old` or `new`.
- Primary key: `bible_books_pkey` on `id`.
- Unique constraints: `bible_books_abbreviation_key` on `abbreviation`; `bible_books_canonical_key_key` on `canonical_key`.
- Additional unique indexes observed: `bible_books_book_order_uq` on `book_order`; `bible_books_canonical_key_uidx` on `canonical_key`.
- The separate unique index on `canonical_key` may duplicate the index backing the unique constraint. This is a review finding only; do not drop or alter either index without checking index definitions, dependencies, and query impact.
- `bible_chapters` has `id`, `book_id`, and `chapter_number`; it has a primary key on `id`, a unique constraint on `(book_id, chapter_number)`, and a check requiring `chapter_number > 0`.
- Verified foreign key: `bible_chapters.book_id` references `bible_books.id` with `ON DELETE CASCADE`. Thus a book deletion cascades to its chapter rows.
- RLS is enabled on `bible_books`.
- Policy `books_public_read` grants SELECT visibility to `anon` and `authenticated` using `USING (true)`.
- Table-level grants in the dump show `ALL` to `anon`, `authenticated`, and `service_role`. These grants must be interpreted together with RLS: the only inspected policy for ordinary roles is SELECT, and no INSERT/UPDATE/DELETE policy was identified in this inspection. Do not infer that anon/authenticated can modify rows from GRANT ALL alone. The privileged service_role normally bypasses RLS.
- The schema dump also contains `chapters_public_read` on `bible_chapters`; a complete chapter-table policy/grant review remains separate work.

**Beginner lesson:** A primary key identifies a row; a unique constraint prevents duplicate values/combinations; a foreign key connects related tables; an index supports efficient lookup/order; a GRANT provides table privileges while RLS policies further restrict which rows/actions are allowed.

**Decisions:** Keep the audit read-only. Flag the possible canonical-key duplicate index for later evidence-based review, but do not make a database change. Do not treat table-level GRANT ALL as proof that ordinary users can write rows when RLS is enabled.

**Next exact step:** Inspect the `languages` table columns, then its constraints/indexes, policies, RLS setting, and grants using the same read-only schema-export workflow. Continue verifying relationships from explicit foreign-key declarations rather than assumptions.


### 2026-11-22 — Direct read-only production check: bible_versions and security advisors

**Goal:** Resume the schema/security audit without requiring the owner to open VS Code, using connected GitHub and Supabase access. This entry records verified live-production findings; it does not replace the external schema dump.

**Project status:** Supabase project `fqsjzjduawcevqlammzm` (`bible-arena`, `eu-west-1`) returned `ACTIVE_HEALTHY`, PostgreSQL 17.6.1.166. Read-only migration listing returned 38 records, consistent with the documented production history.

**Verified live `public.bible_versions` structure:**
- Columns: `id` UUID PK; `language_id` UUID NOT NULL; `name` and `abbreviation` text NOT NULL; optional `publisher`, `license_name`, `license_url`; `rights_verified` and `is_active` booleans default false; `created_at` timestamptz default now().
- Unique constraint on `(language_id, abbreviation)`; FK `language_id` → `languages.id` with `ON DELETE RESTRICT`.
- B-tree indexes: primary key, unique language/abbreviation index, and `idx_bible_versions_language` on `language_id`.
- RLS enabled; policy `versions_public_read` is SELECT-only for PUBLIC and requires both `is_active = true` and `rights_verified = true`.
- Live metadata query returned KJV and WEB, both English (`en`), active and rights-verified. KJV is marked Public Domain; WEB is marked Public domain with the project license URL recorded.

**Security finding — broad table privileges:** Read-only effective-privilege checks confirmed that `anon` and `authenticated` have INSERT, UPDATE, DELETE, and TRUNCATE privileges on 27 public tables, including `languages`, `bible_books`, and `bible_versions`. RLS does not protect TRUNCATE. This is a significant least-privilege review item; it does not by itself prove an ordinary REST request can invoke TRUNCATE, since PostgREST does not expose a general SQL execution endpoint. Do not revoke grants yet; map intended app/admin/service-role workflows and review the API exposure before proposing a change.

**Supabase security advisor (read-only) findings:**
- INFO: RLS enabled with no policies on `maintenance_users` and `voice_speaker_dataset_assignments`. This is deny-by-default for ordinary roles; confirm intended access path.
- WARN: six SECURITY DEFINER RPCs are executable by authenticated users: `assign_voice_speaker_dataset_split`, `create_voice_contribution`, `has_voice_language_role`, `mark_voice_sample_asr_eligible`, `review_voice_language_sample`, and `withdraw_voice_consent`.
- Read-only inspection of all six function definitions found `search_path = ''` and authentication/ownership or language-role checks in the function bodies. The advisor warning should therefore be reviewed against intended RPC access, not blindly fixed by revoking every function.
- WARN: Supabase Auth leaked-password protection is disabled. This is an Auth configuration item; no setting was changed.

**Decision / production impact:** No database writes, schema changes, grant changes, Auth changes, migration repairs, or deployment actions were performed. The production audit remains read-only.

**Next exact step:** Build a table-by-table least-privilege matrix for the 27 public tables with broad anon/authenticated privileges, correlate each table's RLS policies and actual frontend/RPC usage, then prepare a safe, reviewable remediation proposal. Do not apply grants/policies or change Auth settings without owner approval.


### 2026-11-22 — TRUNCATE/RLS table-by-table mapping (read-only)

A direct read-only query of live PostgreSQL privilege metadata and `pg_policies` enumerated 27 public tables for which both `anon` and `authenticated` have TRUNCATE. Each has RLS enabled. The current policy command sets are:

- SELECT-only catalogue/content: `arena_question_options`, `arena_questions`, `bible_books`, `bible_chapters`, `bible_translation_verses`, `bible_translations`, `bible_verses`, `bible_versions`, `devotion_scriptures`, `devotions`, `languages`, `reading_plan_days`, `reading_plan_readings`, `reading_plans`, `topic_scriptures`, `topics`.
- User-scoped data policies: `bookmarks`, `devotion_completions`, `highlights`, `prayer_entries`, `profiles`, `reading_history`, `user_notes`, `user_reading_plan_days`, `user_reading_plans`.
- Mixed/special policy: `arena_attempts` has INSERT and SELECT policies; `bible_import_batches` has an authenticated ALL policy (admin-oriented). 

**Remediation planning order (not applied):** (1) preserve a fresh schema/ACL snapshot; (2) identify all app REST table calls and RPC paths; (3) separate public read-only content, user-owned CRUD, and admin/service-role operations; (4) prepare explicit least-privilege GRANT statements and any required policy adjustments in a reviewed migration; (5) test in staging, including app flows and negative access tests; (6) apply only after approval and verify production effective privileges. First priority for review is removal of TRUNCATE from client roles, but no ACL change is safe until inherited grants and operational workflows are accounted for.

No production changes made.


### 2026-11-22 — Reader table usage and live KJV/WEB completeness comparison (read-only)

**Frontend access map from current main branch source:**
- Reader chapter data: `src/services/bibleReader.ts` reads `bible_verses` and `bible_translation_verses`.
- Version/language/book catalogue: `src/services/bibleCatalogue.ts` reads `languages`, `bible_versions`, `bible_translations`, and `bible_books`.
- Daily devotion: `src/features/DailyDevotion.tsx` reads `devotions` and `devotion_completions`.
- Topic search: `src/features/TopicSearch.tsx` reads `topics`, `bible_verses`, and `topic_scriptures`.
- Verse study: `src/features/VerseStudy.tsx` reads `bible_verses`, `bookmarks`, `user_notes`, and `topic_scriptures`.
- User profile: `src/lib/userData.ts` selects/creates/updates only the signed-in user's `profiles` row.
- KJV import client: `src/lib/maintenance.ts` invokes the `kjv-bulk-import` Edge Function after checking that a session exists; the function itself verifies the caller and maintenance membership before using the service-role client.

This is an initial source-reference map, not yet a complete audit of all files or policies. It provides concrete separation between public catalogue/reader reads, user-owned records, and privileged import workflows. The KJV bulk import Edge Function has an authenticated maintenance-user check before privileged writes; do not grant client-side table write access merely to support this workflow.

**Live scripture row counts (read-only, 2026-11-22):**
- KJV in `bible_verses`: 31,102 rows across all 1,189 chapters.
- WEB in `bible_verses`: 31,098 rows across all 1,189 chapters.
- `bible_translation_verses`: 31,102 rows.
- Total `bible_verses`: 62,200 rows; 66 books and 1,189 chapters.

**New data-quality finding:** A key comparison of KJV and WEB chapter/verse identifiers found seven KJV keys absent from WEB: Luke 17:36; Acts 8:37, 15:34, 24:7; Romans 16:25–27. It also found three WEB keys absent from KJV: Romans 14:24–26. This explains the net difference of four rows, but it does not establish whether each difference is an intentional translation/versification difference or an import-data issue. Do not auto-fill or delete these verses. Next inspect the source datasets and translation-specific versification, then document an expected-key exception list and add a validator/test if the differences are intentional.

**Safety:** All production queries in this entry were SELECT-only. No data, schema, grants, migrations, Edge Functions, or Auth settings were changed.


### 2026-11-22 — Rechecked English import sources and active Reader data path (read-only)

**Goal:** Continue English edition expansion and remove ambiguity about how new Bible text must connect to the live Reader.

**Verified active Reader implementation on GitHub `main`:**
- `src/App.tsx` contains the active `loadReaderOptions()` path. It reads active `languages` and `bible_versions` rows.
- The active chapter reader calls `cachedChapterVerses(chapterId, versionId)`, which reads `bible_verses` using `chapter_id` and the selected `bible_versions.id`.
- The active Reader path does not call the separate `src/services/bibleCatalogue.ts` and `src/services/bibleReader.ts` helpers. Those helpers contain translation-matching and legacy fallback behavior, but they must not be mistaken for the current Reader's actual loading path.
- Therefore a new edition must have a complete validated corpus in `bible_verses` keyed by its own `bible_versions.id`. A `bible_translations` catalogue record or legacy `bible_translation_verses` rows alone will not populate the active Reader.

**Live production recheck (SELECT only):**
- KJV: active, rights-verified, 31,102 rows in `bible_verses`.
- WEB: active, rights-verified, 31,098 rows in `bible_verses`.
- These remain the only two English `bible_versions` records returned by the live query.
- No production rows or schema were changed.

**Official source verification:**
- eBible.org's current ASV 1901 listing identifies the edition as public domain and lists USFM/USFX packages. Its directory index lists `eng-asv_usfm.zip` at 2,875,616 bytes (timestamp 2026-10-30). The direct archive download attempt from this environment failed; no substitute or scraped text was used.
- The official BSB publisher GitHub release API confirms `v5.24`, published 2026-11-19, with the standard `BSB_usfm.zip` asset (1,647,915 bytes; SHA-256 `be31ef23eb38492de9e6e17983b7d46a1a4abe010bd1ff2ad3e338795d21233d`). The publisher terms dedicate the BSB text to the public domain. The archive download attempt from this environment failed; no BSB corpus was staged.
- The BSB release also provides MSB, which is New Testament-only; it is not a complete 66-book Bible edition.

**Verification and deployment:** The prior main-branch commit `47cf264743835e9f499dc2fe1a0724c267363fbd` has successful `build-and-test` and `verify` GitHub checks, and its Vercel status is `success` (deployment completed). This confirms the code/documentation build, not the availability of any new translation.

**Decisions:** Corrected the implementation notes to describe the active `src/App.tsx` Reader path. Keep TPT, Amplified, and GNT permission-gated. Do not add catalogue rows or write Bible text until a complete permitted source has been obtained, parsed, validated, and reviewed.

**Next exact step:** Obtain the official ASV and BSB archives through a working download route; inspect their internal USFM structure, attribution and checksums; implement source-specific normalization; validate against the canonical chapter map; then prepare (but do not execute without approval) the production import plan.

### 2026-11-27 — USFM import preparation and live version recheck

**Goal:** Continue English public-domain edition preparation without relying on the owner's local VS Code and without modifying production Scripture data.

**Live Supabase verification (read-only):**
- Rechecked effective privileges on languages, bible_versions, bible_books, bible_chapters, and bible_verses: anon and authenticated retain SELECT, while INSERT/UPDATE/DELETE/TRUNCATE are false on the checked tables.
- Rechecked English catalogue rows: only KJV and WEB are active and rights-verified; KJV has 31,102 verse rows and WEB 31,098. No ASV or BSB version row exists yet.
- No production data or schema changes were made in this session.

**Repository work on GitHub main:**
- Added scripts/parse-usfm-corpus.mjs to convert basic USFM book/chapter/verse markers into normalized {book, chapter, verse, text} rows for the existing offline validator.
- Added scripts/parse-usfm-corpus.test.ts for normal chapter/verse parsing, formatting-marker cleanup, missing book-code mapping, and rejection of verse bridges/suffixes that need manual versification review.
- Added scripts/usfm-book-code-map.json with the standard 66 Protestant-canon USFM book IDs mapped to existing canonical English book names.
- The parser deliberately rejects verse labels such as 1-2 and 1a; these must be resolved with an edition-specific mapping rather than silently flattened into the integer verse schema.
- A local regex smoke check verified that the USFM \id, \c, and \v marker patterns match and that a basic \add marker is stripped. The full Vitest suite has not been run from this connected GitHub-only environment.

**Source download limitation:**
- Official eBible ASV and BSB USFM archives were identified, and the browser link resolves to the official eBible archive, but the execution environment's direct binary download failed. No alternate scraped text or unverified mirror was substituted. No corpus has been staged or imported.
- Current eBible pages identify ASV 1901 and BSB as public domain and provide USFM source packages. Sources: [ASV edition](https://www.ebible.org/find/show.php?id=eng-asv), [ASV copyright](https://ebible.org/asv/copyright.htm), [BSB edition](https://www.ebible.org/find/show.php?id=engbsb), [publisher downloads](https://berean.bible/downloads.htm).

**Current status:** Parser and mapping files are committed to GitHub, but the source archives, full test run, canonical chapter-map export, normalized corpus, staging import, and Reader smoke test remain outstanding. KJV and WEB remain untouched.

**Next exact step:** Obtain the official eng-asv_usfm.zip and engbsb_usfm.zip files through a working download route; extract to a local non-repository staging folder; run the new parser and existing validator; inspect count/versification exceptions; then prepare a dry-run import plan. Do not add/activate production version rows until the owner reviews and approves the import.

### 2026-11-27 — CI verification follow-up

GitHub Actions CI completed successfully for main commit a7c72d598333bee820dff375e549978bf11a0190 (run 45930762789). The job passed server-side API type-checking, web/API tests (including the new USFM parser tests), and the application build. This is the first full automated verification of the parser files; the earlier note that tests were not yet run is superseded by this result.

The official BSB-publishing GitHub release API was rechecked: latest release is v5.24 (published 2026-11-19); standard BSB_usfm.zip is 1,647,915 bytes with SHA-256 be31ef23eb38492de9e6e17983b7d46a1a4abe010bd1ff2ad3e338795d21233d. The official archive still could not be downloaded by this execution environment, so the checksum is release metadata only and the file itself has not been locally verified.

No production version rows or verse data were added.

### 2026-11-27 — Official ASV and BSB prepared for import

**Official source acquisition:** A GitHub Actions preparation workflow successfully downloaded and checksum-verified the official eBible ASV 1901 archive and the BSB-publishing v5.24 standard USFM archive. The ASV archive SHA-256 is 00b7b6c76cb1eb67b22ca51bd5ac13c2df526c13e1c38e78b862a7a2367f7071. The BSB archive SHA-256 is be31ef23eb38492de9e6e17983b7d46a1a4abe010bd1ff2ad3e338795d21233d.

**Parsing and validation:**
- ASV: 66 books, 1,189 chapters, 31,086 non-empty verse rows. Sixteen empty verse markers in the source (traditional references absent from the edition) are preserved in a separate omission report; no text was invented.
- BSB: 66 books, 1,189 chapters, 31,086 verse rows.
- Both prepared corpora mapped to the live canonical chapter IDs and passed the offline import validator.
- A runtime check of the prepared files found 31,086 unique chapter/verse keys per edition, no empty text, no missing chapter IDs, and no invalid book/chapter mapping.
- The BSB source explicitly marks whole-verse red-letter speech for 1,218 verses; the parser preserves the boolean only when the entire verse is marked. ASV source yielded no whole-verse red-letter flags.

**Import tooling and safeguards:**
- Added scripts/import-public-domain-english.mjs and tests. It defaults to dry-run; production writes require the --apply flag plus SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
- The importer creates/uses one English version row per abbreviation, keeps new versions inactive during import, upserts by (version_id, chapter_id, verse_number), records bible_import_batches provenance, verifies exact row count, and activates only after the count matches 31,086.
- Added .github/workflows/import-approved-public-domain-english.yml. Its approval marker is currently approved=false. The resulting workflow run succeeded as a no-op; all download/import steps were skipped. No production Bible version rows or verse data were written.
- The prepared artifact is from workflow run 45931638883 and expires 2026-12-04. The approval marker references that run.

**Current state:** ASV and BSB are fully prepared and mapped but are not yet in the production Reader. The remaining action is explicit owner approval to change the marker to approved=true and run the guarded importer. KJV and WEB remain untouched.

## 2026-11-27 — ASV 1901 and BSB source preparation completed; production import paused

- GitHub Actions preparation run **45931638883** completed successfully using the official eBible.org ASV 1901 USFM archive and BSB Publishing v5.24 USFM archive.
- Verified archive sizes and SHA-256 values against the import script metadata: ASV 2,875,616 bytes, SHA-256 `00b7b6c76cb1eb67b22ca51bd5ac13c2df526c13e1c38e78b862a7a2367f7071`; BSB 1,647,915 bytes, SHA-256 `be31ef23eb38492de9e6e17983b7d46a1a4abe010bd1ff2ad3e338795d21233d`.
- Prepared both editions offline: each contains 66 books, 1,189 chapters, and 31,086 unique mapped verse rows. ASV has 16 blank source verse markers recorded in its omission report; they were not filled with invented text.
- Downloaded the short-lived GitHub Actions artifact for local inspection and confirmed both prepared JSON files contain 31,086 rows and no duplicate prepared verse keys. Artifact SHA-256: `2496288c5885a9d25efcfa901422a3a09406e454993fe6b684b7e50cb7a898a5`.
- The owner approved adding/activating ASV and BSB. The production workflow was started, but its secret-check step failed because GitHub Actions repository secrets `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are absent. Both import steps were skipped; no database requests were sent.
- Re-checked production after the failed run: only KJV (31,102 rows) and WEB (31,098 rows) remain active. The approval marker was returned to `approved=false` so a later rerun cannot unexpectedly import content until the required secrets are configured and approval is re-enabled.
- Next step: configure those two secrets in GitHub repository Settings → Secrets and variables → Actions, then re-enable the existing guarded workflow and verify ASV/BSB counts and Reader switching.



## 2026-11-27 — English Bible expansion resumed

**Read-only production verification:** Queried the English version catalogue and verse counts. Four versions are active and rights-verified: ASV (31,086 verses), BSB (31,086), KJV (31,102), and WEB (31,098). This supersedes older project-log statements that ASV and BSB were still pending or that only KJV and WEB were active. The owner has also tested all four Reader versions successfully.

**Repository inspection:** Confirmed that `AGENTS.md`, `docs/ENGLISH_BIBLE_VERSION_RIGHTS_REVIEW.md`, `docs/BIBLE_IMPORT.md`, and `scripts/import-public-domain-english.mjs` exist. The current public-domain importer is specifically configured for ASV and BSB; it is not yet a generic drop-in importer for arbitrary editions.

**Documentation correction:** Updated `docs/ENGLISH_BIBLE_VERSION_RIGHTS_REVIEW.md` to show the verified four-version production catalogue and record the additional requested versions: TPT, Good News/GNT, AMP, MSG, NLT (confirm the earlier "NTL" spelling), and NIV. The document now distinguishes limited quotation allowances from permission for full-text app distribution and marks YLT, DBY, ERV, WBS, and DRA as candidates requiring source/rights verification—not approved imports.

**Safety and scope:** No production data, schema, licence flags, or app code were changed. No additional translation was imported or activated.

**Next exact step:** Verify one candidate public-domain English edition from an authoritative source (including exact edition, source archive, redistribution terms, and text integrity). Only after that review should we extend the importer and prepare a dry-run corpus. In parallel, prepare publisher permission requests for the copyrighted translations. Keep KJV, WEB, ASV, and BSB unchanged.


## 2026-11-27 — YLT source and public-domain review

**Goal:** Select the next English public-domain candidate without changing the live catalogue or importing unverified text.

**Research completed:**
- Reviewed the exact 1898 revised edition of Young's Literal Translation (YLT).
- eBible.org identifies the `ENGYLT` edition as public domain and provides downloadable text and USFM/USFX formats: https://ebible.org/Scriptures/details.php?id=engylt
- CrossWire's SWORD module independently identifies Young's Literal Translation (1898) and states its distribution licence is Public Domain: https://www.crosswire.org/sword/modules/ModInfo.jsp?modName=YLT
- BibleGateway also labels its 1898 YLT edition Public Domain: https://classic.biblegateway.com/versions/Youngs-Literal-Translation-YLT-Bible/
- The evidence supports proceeding with the 1898 YLT source for technical validation. It does not establish that a downloaded third-party modified copy is equivalent to the source edition.

**Repository change:**
- Updated `docs/ENGLISH_BIBLE_VERSION_RIGHTS_REVIEW.md` to record the source references, edition identity, public-domain assessment, attribution expectation, and technical validation gate.
- Commit: `a0d6533fa60365341bc80c83894c9c3563f4e94f` — `docs: verify public-domain status of 1898 YLT`.

**Not done / safety:**
- No Bible text archive has yet been downloaded or inspected.
- No parser run, corpus validation, production database write, catalogue row creation, activation, or deployment was performed.
- The four existing active English versions remain unchanged.
- YLT is approved only for the next technical acquisition and offline-validation stage; it is not yet approved for production import.

**Next exact step:** Obtain the official eBible.org 1898 YLT archive, inspect its licence/metadata and file structure, record its SHA-256 checksum, then run the existing USFM parser and canonical chapter-map validator in dry-run mode. Review all parser exceptions and verse counts before considering any importer change.


### 2026-11-27 — YLT official USFM archive preparation added

**Goal:** Obtain and parse the exact eBible.org 1898 YLT source without changing production Bible data.

**Source confirmation:**
- The official eBible.org YLT page identifies the edition as public domain and provides a dedicated USFM archive: https://ebible.org/Scriptures/engylt_usfm.zip
- The archive link is listed on the official edition page: https://ebible.org/find/show.php?id=engylt
- The exact source archive could not be downloaded by the connected container environment. No substitute or third-party modified text was used.

**Repository change:**
- Extended `.github/workflows/prepare-public-domain-english.yml` to download and checksum-report the official YLT USFM archive, validate the ZIP, extract its USFM files, run the existing parser, report book/chapter/verse counts, and retain the source/normalized files as a short-lived review artifact.
- YLT has deliberately not been added to the production importer. The workflow prepares and parses source material only; it contains no Supabase write step.
- Commit: `511d9becd30313238554a5310a5f26133f0515b1` — `ci: validate YLT source archive offline`.
- GitHub Actions preparation run `45942618006` was observed queued at the time of this entry; parsing and download outcome are not yet verified.

**Safety:** No production data, schema, version rows, rights flags, app deployment, or existing English Bible text were changed. KJV, WEB, ASV, and BSB remain untouched.

**Next exact step:** Check run `45942618006`. If the YLT download and parser succeed, inspect its archive checksum, exact edition metadata, all book/chapter/verse counts, and omission report. If parsing fails, use the parser logs to identify edition-specific USFM/versification exceptions; do not flatten or guess. Only after full offline validation should we extend the importer and prepare a dry-run. Production import still requires a separate explicit approval.


### 2026-11-27 — YLT archive downloaded and USFM parser passed

The YLT source-preparation workflow run `45942618006` completed successfully.

**Verified from the GitHub Actions job log:**
- Downloaded the official eBible.org archive `https://ebible.org/Scriptures/engylt_usfm.zip`.
- Archive size: 1,386,206 bytes.
- Archive SHA-256: `c526b4e362fef13916a14765a7e331267f6a1227db58549fc61d3288a930a12b`.
- ZIP integrity check passed.
- Extracted 66 USFM source files.
- Existing USFM parser completed successfully and produced 31,102 verse rows across 66 books and 1,189 chapters.
- This confirms the archive can be parsed by the current parser. It does not yet confirm that every verse maps to the canonical database chapter IDs.

**Follow-up repository change:**
- Extended the offline preparation workflow to pass YLT through `prepare-bible-version-import.mjs` using the observed expected counts (66 books, 1,189 chapters, 31,102 verses) and the existing canonical chapter map.
- Added the mapped YLT output to the short-lived review artifact.
- Commit: `edad505fc743f3788ce60e89c0f7ac7188e6fc72` — `ci: validate YLT canonical chapter mapping`.
- Follow-up preparation run `45942656037` was queued at the time of this log update; its mapping result is not yet verified.

**Safety:** No Supabase or production writes were included. No version catalogue row was created and YLT has not been activated. KJV, WEB, ASV, and BSB are unchanged.

**Next exact step:** Verify run `45942656037`. If canonical mapping succeeds, inspect the mapped artifact, compare verse keys and omissions, and add YLT-specific tests/import configuration only after review. If it fails, investigate the exact chapter/verse mapping differences rather than changing expected counts to force a pass.


### 2026-11-27 — YLT corpus fully mapped; importer support added (no production write)

**Source and rights**
- Official eBible.org edition page identifies Young's Literal Translation (ENGYLT) as public domain and provides the USFM download: https://ebible.org/Bible/details.php?id=engylt
- eBible.org's catalogue also lists the 1862/1898 YLT edition as public domain: https://ebible.org/Scriptures/copyright.php
- Exact source archive: `https://ebible.org/Scriptures/engylt_usfm.zip`
- Archive size: 1,386,206 bytes.
- SHA-256: `c526b4e362fef13916a14765a7e331267f6a1227db58549fc61d3288a930a12b`.
- ZIP integrity passed.

**Corpus and mapping validation**
- Workflow run `45942656037` passed: https://github.com/ejembiedwin36-oss/bible-arena/actions/runs/45942656037
- Parser output: 66 books, 1,189 chapters, 31,102 verse rows.
- Canonical chapter preparation output: 66 books, 1,189 chapters, 31,102 verses.
- Downloaded and inspected the workflow artifact `15173417784` locally in the tool environment.
- Independent check of prepared rows found 31,102 unique `(chapter_id, verse_number)` keys and zero duplicate keys. The YLT artifact did not include an omitted-verse report, consistent with no omitted empty markers.
- Spot checks: Genesis 1:1 and John 3:16. The John 3:16 text matches the eBible.org edition page sample.
- The canonical map check validates chapter IDs and row keys; it does not replace a full textual collation against a printed 1898 source.

**Repository changes**
- `scripts/import-public-domain-english.mjs`: added YLT edition metadata (1898, source URL, public-domain source URL, checksum, 66/1,189/31,102 expected counts) and filename recognition for YLT.
- `scripts/import-public-domain-english.test.ts`: added a YLT dry-run test.
- Rights review updated with source evidence and validation results.
- Importer support is code-only. The production import workflow was intentionally NOT changed to include YLT, and no Supabase request/write was made.
- Commits:
  - `da5c807eaa1238d255daa94540dc31ca3a711781` — `docs: record YLT rights and corpus validation`
  - `850473ea3757856a73e3d55ed2878ece7606b223` — `feat(import): support validated YLT corpus`
  - `6a008f67a903b5be1d9c2352ec3597e11f088bd5` — `test(import): cover YLT dry-run support`
- CI run `45942807830` was queued/in progress when this entry was written; test outcome must be checked before marking importer support verified.

**Safety and decision**
- YLT is a strong public-domain candidate and has passed archive, parser, canonical mapping, and duplicate-key validation.
- It is not in production, is not active, and no production catalogue rights flags were changed.
- KJV, WEB, ASV, and BSB remain untouched.
- Production import remains a separate action requiring explicit owner approval.

**Next exact step**
1. Check CI run `45942807830` and confirm the YLT test passes.
2. If CI passes, add a YLT-only dry-run invocation to the preparation workflow or a separate non-writing verification workflow, then review the complete import safeguards and app attribution/display behavior.
3. Only after the owner explicitly approves a production database write should the import workflow be extended to include YLT. Do not set the production approval marker or run `--apply` before that approval.


### 2026-11-27 — YLT 1898 imported and activated; Reader integration corrected

**Owner approval and production import**
- The owner explicitly approved importing and activating Young's Literal Translation (1898).
- Updated the approval-gated workflow to import only editions explicitly listed in the approval marker. For this run, only YLT was approved; ASV and BSB steps were skipped.
- Production import workflow run **45943207768** completed successfully: https://github.com/ejembiedwin36-oss/bible-arena/actions/runs/45943207768
- The workflow downloaded the validated preparation artifact from run **45942946335**, verified the prepared YLT file and required GitHub Actions secrets, then ran the YLT importer with `--apply`.
- Supabase read-back confirms the English YLT version is active and rights-verified, with exactly **31,102** verse rows. The importer activated the version only after its exact-count check.
- Production spot checks returned YLT Genesis 1:1 and John 3:16 from `bible_verses`.
- KJV, WEB, ASV, and BSB were not changed by this YLT-only import.

**Reader integration issue found and fixed**
- Post-import code inspection found that `BibleReaderPanel` required a matching `bible_translations` row and passed that translation ID to the reader service. YLT is a direct `bible_versions` / `bible_verses` corpus and intentionally has no legacy `bible_translations` row, so the version would not have loaded in the Reader even though it was active in the catalogue.
- Updated `src/services/bibleReader.ts` to query direct verses by the selected `bible_versions.id` first, then use the legacy translation ID as a fallback for older translation-backed editions.
- Updated `src/components/BibleReaderPanel.tsx` to pass the selected version ID and optional legacy translation ID separately.
- Added a regression test proving a direct version-backed corpus such as YLT loads by `bible_versions.id`.
- Commits: `b23726de4fabb1b2b1ae87fa816d6c55ea402342`, `2ccb19aed4d66c2297955a7b9f393786a8adf38c`, and `6f1a8ccf35222108c980e0444ffba0c54c5d26de`.

**Verification at time of this entry**
- Production import workflow: passed.
- YLT database count and active/rights flags: passed.
- Genesis 1:1 and John 3:16 production read-back: passed.
- Reader verification run **45943448033**: unit tests and API type-check completed successfully; TypeScript check/build still running at time of entry.
- Main CI run **45943447994**: still running at time of entry.
- Do not call the Reader integration deployed until CI and the Vercel deployment are confirmed and the production Reader smoke test succeeds.

**Next exact step**
1. Verify CI runs `45943448033` and `45943447994` complete successfully.
2. Confirm the latest main commit deploys to https://bible-arena-gamma.vercel.app/.
3. Open the Bible Reader, refresh the catalogue, select English → Young's Literal Translation (YLT), and check Genesis 1:1 and John 3:16. If the deployment is not yet ready, do not ask the owner to test until it is.
4. Then continue with the publisher permission requests for TPT, AMP/AMPC, GNT, MSG, NLT, and NIV, while keeping rights-gated editions inactive until authorization is received.


### 2026-11-27 — YLT Reader fix passed CI and deployed

- Reader verification run **45943448033** completed successfully: tests, API type-check, TypeScript check, and build all passed.
- Main CI run **45943447994** completed successfully: Python syntax check, API type-check, web/API tests, and application build passed.
- Vercel reported success for code commit `6f1a8ccf35222108c980e0444ffba0c54c5d26de`; deployment completed.
- The fix makes the Reader query direct corpora (including YLT) by the selected `bible_versions.id`, while preserving the legacy translation-ID fallback. The regression test for direct version-backed reading passed.
- The live Supabase catalogue and verse rows were verified earlier in this session: YLT is active, rights-verified, and has exactly 31,102 verses. Genesis 1:1 and John 3:16 returned YLT text.
- **Still pending:** owner-side browser smoke test on https://bible-arena-gamma.vercel.app/ after a hard refresh. Select English → YLT and verify Genesis 1:1 and John 3:16. Do not claim the UI smoke test is complete until the owner confirms it.


### 2026-11-27 — Initial YLT red-letter support

- Added a YLT-specific annotation corpus for John 3:16, with the exact public-domain YLT verse text and a reviewed speech span.
- Wired YLT to its own annotation loader and enabled the Reader red-letter toggle for YLT alongside KJV and WEB.
- Kept strict exact-text alignment: if displayed YLT wording differs from the curated annotation, the verse stays uncoloured. Unannotated verses also remain normal text.
- Added tests for the exact John 3:16 highlight, wording mismatch fallback, and unannotated verses.
- **Coverage limit:** this is an initial YLT annotation for John 3:16, not full-book or full-Bible YLT red-letter coverage. Expand only with translation-specific reviewed annotations.


### 2026-11-27 — Red-letter support extended to ASV and BSB

- Added an ASV-specific annotation corpus and exact-text John 3:16 annotation; added the corresponding WEB John 3:16 annotation.
- Added `isJesusWords` to the Reader verse model and selected the existing `bible_verses.is_jesus_words` field in direct and legacy corpus reads.
- Enabled BSB red-letter rendering from its existing verse-level database marker (1,218 BSB verses marked at time of audit). This is verse-level, not partial-word annotation, and should be reviewed before treating it as full precision.
- Enabled the red-letter control for all five English versions: KJV, WEB, ASV, BSB, and YLT.
- Added regression tests for ASV exact-text alignment and BSB marker retrieval.
- **Coverage remains partial:** ASV currently has John 3:16 annotated; WEB has its existing partial Matthew/John corpus plus John 3:16; YLT has John 3:16; KJV retains its existing partial corpus; BSB uses 1,218 verse flags. Full red-letter coverage across all 66 books and all five versions is still outstanding.


### 2026-11-27 — Red-letter precision safeguard

- Audited the Reader's BSB rendering path and found it used the database's whole-verse `is_jesus_words` flag. This cannot represent partial speech spans and may over-highlight a verse containing mixed speech and narration.
- Removed the BSB whole-verse rendering path. All five supported English versions now go through the same exact-text span alignment function.
- Added explicit version loader routing. This prevents unknown or not-yet-supported versions from accidentally receiving KJV span offsets.
- BSB annotations are currently unavailable until a translation-specific corpus has been reviewed; the UI now reports that status and leaves the Scripture text unchanged.
- The current John corpus is still incomplete in WEB, ASV, BSB, and YLT. KJV already has wider partial coverage. The next annotation work is John chapter-by-chapter for each version, with exact wording and speaker-boundary checks.
- Commits: `dc067c9c415d70e91009fb734c90d7436eafe6bc` and `70abe295668634b7304c9b4bc6a54f53ad9805ff`.


### 2026-11-27 — John chapter 1 red-letter annotations

- Added translation-specific annotations for Jesus' speech in John 1:38–39, 42–43, and 47–51 for ASV, WEB, YLT, and BSB. KJV's existing John 1 annotations were preserved.
- Added the BSB John corpus file and connected it to the explicit version loader map.
- For verses containing more than one speaker, spans cover only Jesus' words. For example, John 1:38 highlights Jesus' question but leaves the other speakers' words and narrative uncoloured.
- Added automated tests for the four new version corpora, mixed-dialogue boundaries, and unannotated passages.
- Coverage remains limited to selected verses in John chapter 1 for these four versions; this is not full chapter coverage or full Gospel coverage. Next: John chapter 2 for all five versions.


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


## Documentation and product baseline review — 2026-12-02

- Reviewed the current GitHub repository documentation, recent commit history, live Supabase project status, production table catalogue, and Bible edition records before continuing development.
- Found that README and the implementation roadmap still described KJV and WEB as the only active English editions and contained deployment/schema statements that no longer matched the current project state. Updated those documents and the PRD to reflect the verified five-edition production catalogue and the current red-letter work.
- Read-only production query confirmed five active, rights-verified editions: KJV 31,102 verse rows; WEB 31,098; ASV 31,086; BSB 31,086; YLT 31,102; 154,474 verse rows total. These are edition-specific counts; they should not be forced into identical verse-key totals.
- Current red-letter corpus remains 423 selected verses per edition in John (2,115 edition/verse entries). The source/structure audit recorded in the prior entries found exact source text and valid, non-overlapping spans for this selected set. This is not a claim that every verse in John or the whole Bible has been annotated or fully semantically reviewed.
- The active Reader's red-letter CSS import was corrected on 2026-12-02. The latest fully green recorded application verification remains commit `419fe8d` (471 tests across 29 test files, API type-check, full TypeScript check, and production build). Later code/data corrections, including the ASV John 1:38 correction and BSB John 18:37 quote-boundary correction, require a fresh full verification run.
- Vercel currently reports an account build-rate-limit failure. This is a hosting/account status, not a test result. Deployment of the latest changes is not confirmed.
- No production database schema, data, security policy, deployment, or paid hosting changes were made during this documentation review. Supabase checks in this review were read-only.
- Updated: `README.md`, `docs/PRODUCT_REQUIREMENTS.md`, `docs/IMPLEMENTATION_ROADMAP.md`, and this project log. The beginner guide receives a current-status clarification so its earlier historical notes are not mistaken for today's state.
- Next exact step: run the full automated verification against the latest code, then visually confirm the red-letter rendering in the active Reader for all five editions and both themes. Continue semantic annotation expansion only after this baseline is verified.


- Follow-up read-only schema check: the live production devotion-related tables are `devotions`, `devotion_scriptures`, and `devotion_completions`; there is no `daily_devotions` table. The README and beginner guide now state that the remaining work is to compare the Daily Devotion feature's exact query/provider mapping and published-content availability against these real table names. No schema or data was changed.


## Live Reader check — 2026-12-02 follow-up

- Product owner tested the published Bible Reader and reported that Jesus' words appear red in KJV and WEB, but not ASV, BSB, or YLT.
- Inspected the current main-branch Reader component: ASV, BSB, and YLT are included in the supported-version list; the component loads separate version-specific annotation corpora and applies the red-letter spans through the same styled element used for KJV and WEB.
- Inspected the current John annotation files: ASV, BSB, and YLT each contain John 3:16 with a full-verse red span. Their stored verse wording matches the corresponding read-only production `bible_verses` text. The live database also has direct `bible_verses` rows for all five editions, so no translation-table mapping or production data change is needed to solve this observed display difference.
- Checked GitHub's Vercel status for the ASV red-letter correction commit `fbd853ec1d`: Vercel reports failure and links to the account's build-rate-limit upgrade page. This explains why newer main-branch code may not yet be included in the live site.
- Diagnosis: the source code and data for all five editions are present, while the deployed website still displays only the two earlier-supported editions. The evidence strongly suggests a stale deployment caused by the Vercel build-rate limit. The exact deployed bundle has not been independently inspected, so this remains the most likely diagnosis rather than a confirmed bundle-level finding.
- No source code or production database was changed during this check; no annotation was fabricated or altered. A new Vercel deployment could not be initiated through the connected tools.
- Next: restore/obtain Vercel deployment capacity, deploy the latest main branch, then visually verify John 3:16 for KJV, WEB, ASV, BSB, and YLT in light and dark themes. Only after that should this display issue be marked resolved. Update the PRD with this release requirement.


## 2026-12-30 — Active Reader five-edition red-letter gate repair

- Resumed the project through connected GitHub and Vercel inspection. The repository remains `ejembiedwin36-oss/bible-arena`, default branch `main`.
- Inspected `AGENTS.md`, the README, PRD, roadmap, project log, active Reader route, red-letter corpus registry, stylesheet, and corpus tests before editing.
- Confirmed that the actual `/bible/:bookKey/:chapterNumber` production route uses `BibleReader` in `src/App.tsx`. `src/components/BibleReaderPanel.tsx` is a separate component and is not the active route. Earlier inspection of that component alone did not establish what the production page was rendering.
- Found the direct cause of the reported KJV/WEB-only behavior: `src/App.tsx` set `supportsRedLetters` to true only for `KJV` and `WEB`. The shared `src/lib/redLetterCorpus.ts` registry already contains separate loaders for KJV, WEB, ASV, BSB, and YLT.
- Created branch `fix/active-reader-red-letter-five-editions` from `main`. Updated the active Reader to use a shared `supportsRedLetterVersion` helper backed by the corpus registry. Updated the on-screen translation/coverage note to describe the five active editions and partial reviewed coverage.
- Added table-driven tests confirming that KJV, WEB, ASV, BSB, and YLT are supported and that unknown/empty abbreviations are not enabled.
- Updated README, PRD, roadmap, and this beginner guide to record the active-route finding and avoid treating the unused `BibleReaderPanel` as the production Reader.
- No Supabase schema, Scripture data, RLS/security settings, environment variables, or production deployments were changed. The new branch has not been deployed.
- Vercel's latest listed production deployment is READY at commit `41b95e5ad39c2ba7173b56bf0afe49ff2e1060aa`; this status does not verify the new branch fix.
- **Verification pending:** the change has not yet received a fresh GitHub Actions run or browser verification. Next exact step: open a PR to trigger CI, inspect all checks, fix any failures, then request owner approval before production deployment and visually verify all five editions in light and dark themes.


## 2026-12-30 — Pull request and automated verification started

- Opened PR #19: https://github.com/ejembiedwin36-oss/bible-arena/pull/19 (`fix/active-reader-red-letter-five-editions` → `main`).
- GitHub Actions started two checks on the PR head `3172ba3bf83fb5b301f813c71cb55f78b9eb5602`: CI run `52751747126` and Reader verification run `52751746925`.
- At the latest status inspection, both jobs were still installing npm dependencies; test, type-check, and build steps had not started. No pass/fail conclusion is available yet.
- Vercel created a preview deployment for the PR branch, deployment ID `dpl_Ei9GAUqDjmZhfShyUBcWpJKbEUX1`, and it was still BUILDING. This is a preview, not a production release.
- Next exact step: inspect both GitHub Actions runs and the Vercel preview to completion. If any check fails, diagnose and fix it on the PR branch; do not merge or deploy to production without owner approval.


## 2026-12-30 — CI exposed and corrected a BSB test expectation

- The first PR checks completed with a failure in the existing `src/lib/redLetterCorpus.test.ts`: 475 tests passed and two BSB John 18:37 assertions failed. API type-check passed; the build step was skipped because the test step failed.
- Read the exact BSB John 18:37 annotation in `src/data/bsbRedLetters/John.json`. The second spoken sentence begins with an opening curly quotation mark, and the span correctly includes that mark. The two tests had omitted the opening quote from their expected strings.
- Corrected only the two test expectations to include the opening quotation mark. The verified Scripture source text and annotation offsets were not changed.
- Next exact step: inspect the fresh CI and Reader verification runs for commit `9da6681d0554920c0196f49db70c22c00aefe40b`. Fix any further failures before considering PR #19 ready.


## 2026-12-30 — Red-letter PR verification passed

- The corrected PR head `9da6681d0554920c0196f49db70c22c00aefe40b` passed both GitHub Actions workflows: CI run `52751898828` and Reader verification run `52751898827`.
- Confirmed CI details from the completed job logs: 29 test files passed, 477 individual tests passed, `npm run typecheck:api` passed, `npx tsc --noEmit` passed, and `npm run build` completed successfully.
- The Vercel preview for the code-fix commit is READY at https://bible-arena-dz7cczui4-edwin-ejembi.vercel.app. This is a preview deployment only; production has not been changed.
- `npm install` reported 12 dependency audit findings (5 moderate, 5 high, 2 critical) and a deprecated `glob` warning. No automatic dependency upgrade was applied because a safe fix requires inspecting the full audit paths and compatibility impact; `npm audit fix --force` was not run.
- Vite also emitted a chunk-size warning for the main bundle (about 562 kB minified). The production build succeeded; bundle splitting is a separate optimization and was not mixed into this focused bug fix.
- The PR is still awaiting owner review/approval. Do not merge or promote to production until the owner approves. Visual verification of all five editions and both themes remains the final acceptance check.


## 2026-12-30 — Follow-up release-status and PRD synchronization

- Rechecked PR #19 after the latest branch update: no submitted reviews or inline review threads are present.
- Confirmed the latest branch commit's CI and Reader verification workflows both pass. The latest Vercel deployment for the docs-synchronized branch commit is READY as a preview deployment; production remains untouched.
- Updated the implementation roadmap and PRD to replace stale “CI pending” and earlier verification statements with the current evidence: 29 test files, 477 tests, API type-check, full TypeScript check, and successful production build.
- Kept the release gate explicit: browser acceptance in light and dark themes is still required, and PR #19 must not be merged or promoted to production without owner approval.
- Reconfirmed that dependency installation reports 12 audit findings (5 moderate, 5 high, 2 critical). The detailed audit paths are not yet available in the CI summary, so no dependency upgrades were attempted.


## 2026-12-30 — Latest Reader preview completion

- Rechecked Vercel deployment `dpl_DfbFReDUtbDGuZVXy1jRLF4ibpHT` for branch commit `59ceb3c80bc37164f926ce6d75e1ddc0fa9f0eb7`; its state is now **READY**.
- Preview URL: https://bible-arena-gbbfamxil-edwin-ejembi.vercel.app. This is a branch preview, not production.
- Rechecked PR #19: it remains open, unmerged, and mergeable. The branch tip is `59ceb3c80bc37164f926ce6d75e1ddc0fa9f0eb7`.
- The docs-only tip has a successful Vercel status. GitHub Actions did not report workflow runs for this docs-only commit; the recorded 29-file/477-test CI and Reader verification pass applies to the preceding code-bearing PR commit, not this documentation-only SHA.
- Updated the roadmap to distinguish the preceding code-bearing preview from the latest docs-only preview and to record the current deployment URL accurately.
- No production deployment, Supabase schema/data change, PR merge, or promotion was performed.
- Next exact step: visually verify John 3:16 in the preview for KJV, WEB, ASV, BSB, and YLT in both light and dark themes. Keep PR #19 unmerged until visual acceptance and owner approval.


## 2026-12-30 — Dependency audit detail and refreshed verification

- Added a non-blocking `npm audit --json` reporting step to `.github/workflows/ci.yml`. It prints the audit metadata and package-level advisory paths in CI logs without changing dependencies or failing the build solely because advisories exist.
- New CI run `52754550665` completed successfully. The audit report confirmed 12 affected package entries: 5 moderate, 5 high, and 2 critical.
- Critical entries: direct dev dependency `vitest` and transitive `tinypool`. High entries: direct `@vercel/node`, plus `@fastify/busboy`, `path-to-regexp`, `tar`, and `undici`. Moderate entries: `@vercel/static-config`, `@vitest/mocker`, `ajv`, `glob`, and `minimatch`.
- The audit's suggested direct-package remediation involves major-version changes; these require a separate compatibility review and regression branch. No upgrades, lockfile changes, or force fixes were applied.
- Reader verification run `52754550634` also passed: tests, API type-check, full TypeScript check, and production build. The prior test evidence remains 29 test files and 477 tests.
- Vercel preview for commit `09db4fce0c001e695514086f208eaef6e2e6b735` is READY at https://bible-arena-dfwzyflzq-edwin-ejembi.vercel.app. Production remains untouched.
- Updated PR #19's description with the latest verification and audit breakdown. PR #19 remains open and unmerged.
- Next exact step: handle dependency remediation separately, beginning with a compatibility assessment for `@vercel/node` and `vitest`; retain the Reader PR's focused scope. Browser acceptance for all five editions in both themes is still outstanding.
