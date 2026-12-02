# Session Context — AI Mastery Academy

Running log of AI-assisted work on this sub-project. Append newest entries at the top.
Use this to give future chats fast context without re-explaining.

Parent project context: [`../SESSION_CONTEXT.md`](../SESSION_CONTEXT.md).

---

## Entry template

```
## YYYY-MM-DD — <short title>
**Goal:**
**Outcome:**
**Decisions:**
  - <decision> — <why>
**Open threads:**
  - [ ] <follow-up>
**Files touched:** path/one, path/two
```

---

## Log

## 2026-12-02 — Return-window evidence comparison (agent: copilot-app)
- The Path page links to an interactive MapleDesk trace in the first retrieval lesson. The new ferry exercise provides feedback without updating a learner record. The original prediction, library check and saved explanation retain their IDs and meaning.
- Existing assessments keep their data version. The separately versioned offline shell is `2026-12-evidence-1`. The comparison was exercised offline in Edge at phone and desktop sizes; this is software evidence, not a measured learner outcome.

## 2026-11-25 - Claude FDE companion and repository rescan
- Reviewed the public Anthropic partner path. Phase 0 maps its foundations, building and pilot-delivery courses to the academy. Lab lists two original Discovery → Ship electives; partner enrollment and certification remain external.
- Kept the existing assessment data version: the two units are additive. Changed the offline asset release to `2026-11-learning-3`.
- Fixed the guide navigation defect: only the app root and index use the installed page for navigation. Rechecked provider model catalogues, pricing and lifecycle guidance on November 25. The next review is November 30, ahead of the December 1 Gemini rerouting. Existing lab pins are unchanged; no paid provider calls were made.
- Builder corrections still require the separate `AI_Engineer_Builds` source project and exporter; neither is in this checkout. The generated file is unchanged.

## 2026-11-11 - Personal account selected; publication gate repaired
- User explicitly selected `akshayvall`. The inherited GH_TOKEN had overridden CLI identity; cleared only process-local token overrides, switched the stored CLI account, verified repository push permission, and pushed `58c2ed1` using a command-scoped credential helper. Global Git helpers were not changed.
- Pages run `42962656988` stopped before deployment on the unit storage-recovery test. Reproduced duplicate popstate/hashchange opening/saving the same unit twice; matching routes now remain untouched, preserving focus and recovery controls.
- Regression failed before the fix (two writes, replaced DOM, lost focus), then passed. All 306 Node tests and 11 unit-browser journeys passed locally. The corrected commit still needs the full Pages gate and live verification.

## 2026-11-11 - Publication committed; push blocked by GitHub access
- User explicitly authorized commit, push to main and live deployment. Committed the 60-file release as `58c2ed1` after 306 Node tests and syntax checks passed; no source/archive restrictions were bypassed.
- `git push origin main` failed with HTTP 403: permission to `akshayvall/ai-mastery-academy.git` denied to `akshayv_microsoft`. No Pages workflow was triggered by this attempt; live deployment is not complete.
- A read-only GitHub account/permission inspection was then denied by the runtime and not retried. Git must authenticate with a repository-authorized account before pushing the existing commit. No force push, credential change or alternate-account retry was attempted.

## 2026-11-11 - Full local rollout after approval
- User approved all remaining local scope. Expanded to 70 authored units across all 31 modules (62 core, eight optional), upgraded all 39 diagrams, and integrated PM/Builder dossiers, editorial review queue, modern API/protocol/Foundry references and stricter per-dimension assessment.
- Verified 306 Node tests, 31 Edge journey tests and a 312-combination diagram matrix; all pass. Three bounded workers authored content, reference corrections and diagrams; main integrated and independently verified. Release `2026-11-learning-2`, preview http://127.0.0.1:8911/ .
- Runtime still denied Builder-source access and archive creation despite approval; no workaround, generated source/output unchanged. All denials and requirement dispositions are in `../specs/001-ai-academy-learning/evidence.md`. No commits, deployment, paid calls or measured learner-outcome claims.

## 2026-11-11 - Approved beginner pilot implemented locally
- Continued with six runnable offline Node labs in `labs/local`, including synthetic fixtures, failure drills and a learner guide; 224 Node and 28 Edge browser checks pass. Archive creation was denied, so no download bundle is offered and no missing archive remains in the offline cache.
- Implemented twelve authored units in six modules, Path/Lab/Progress, Learn/Try/Check, compact traces, saved explanations, exact-step resume and additive recoverable backup state. Original references/labs/mastery remain; local checks do not imply external verification.
- Applied academy-owned teaching corrections and November source registry review. Two disjoint content workers contributed units and corrections; main integrated and ran Node/syntax/Edge browser gates. Evidence: `../specs/001-ai-academy-learning/evidence.md`.
- Generated Builder corrections remain blocked: source access outside the academy was denied and not retried. No source/output Builder changes, Git mutation, deployment or provider execution. Local preview: http://127.0.0.1:8911/ ; full-core rollout remains behind the PRD learner-pilot gate.

## 2026-11-10 - Education-quality audit and modernization PRD
- Audited the September release, inventoried 31 substantive modules plus 10 review activities, rendered all 39 diagrams at two widths in Microsoft Edge, and compared 12 local/live assets. Existing 184 Node and 19 Edge browser checks passed; provider/cloud labs and learner outcomes remain unverified.
- Created `docs/AI_ACADEMY_WORLD_CLASS_PRD_2026-11-10.md` using the networking audit conversation, current first-party AI documentation, and education benchmarks. Priorities: beginner sequence, factual corrections, authored units, reproducible labs, meaningful assessment, and maintained specializations.
- Recommendation only: application/curriculum source, learner progress, Git commits, and publication unchanged. Review the first six-module slice before implementation; evidence is in `docs/audit-evidence-2026-11-10/`.

## 2026-09-16 - Publication approved and release gates repeated
- Akshay requested publication of the completed phases. Release `2026-09-learning-1` targets `main` in `akshayvall/ai-mastery-academy`; the existing Pages workflow must pass before deployment.
- Repeated all 184 Node tests and 19 browser tests successfully. The generated Builder module is unchanged, and the pending files contain no matches for the credential patterns checked.
- Previous production baseline: `2b4c5d32ce9815cc411833d7942e4faeabd79bb0`. If rollback is needed, use a reviewed revert commit and a fresh cache release token; do not rewrite branch history or reset learner progress. Live deployment results will be recorded in the parent project after verification.

## 2026-09-14 - All-phase local learning release
- Implemented approved recovery/assessment fixes and complete learner destinations, with guided coaching, changed tasks, local case practice, illustrative evidence, and drafts across all 31 real modules. Preserved 10 visual-review activities and generated Builder content.
- Integrated bounded subagent content, storage, assessment, UI, scheduling, and browser-gate work. All 184 academy Node tests and 19 standalone browser tests passed, including keyboard access, imports, offline caching, and worker upgrades.
- Release token is `2026-09-learning-1`; not committed, pushed, or deployed. Provider/cloud labs and human learning/assistive-technology validation remain unverified. Local preview: http://127.0.0.1:8891/ai-academy/ .

## 2026-07-13 — July content audit fixes completed
**Goal:** Apply the Critical, High, and Medium findings from the July 2026 content audit.
**Outcome:** Replaced retired model IDs and stale defaults, rewrote Claude prefill guidance
around structured outputs, refreshed model/pricing/context claims, updated adaptive-thinking
and temperature guidance, corrected both Builder source findings, and regenerated the Builder
Track. Added `js/landscape.js` plus a central Last verified stamp. Full completion record and
validation sites are in `docs/content-audit-2026-07.md`.
**Decisions:**
  - Keep volatile model facts in `js/landscape.js`; keep explanatory prose in module files.
  - Retain `text-embedding-3-small` because the audit found no required migration.
**Open threads:**
  - [ ] Run the next quarterly content audit in October 2026.
**Files touched:** js/landscape.js, js/modules-100.js, js/modules-200.js,
js/modules-300.js, js/modules-pm.js, js/modules-builder.js, js/diagrams.js, js/app.js,
css/styles.css, index.html, README.md, CHANGELOG.md, docs/content-audit-2026-07.md

## 2026-07-10 — Content audit: outdated material catalogued (fixes pending)
**Goal:** Audit all 41 modules for stale content; validate against current sources.
**Outcome:** Full findings in `docs/content-audit-2026-07.md`. Headlines: 2 CRITICAL
(claude-sonnet-4-20250514 retired 6/15 → code 404s at modules-200.js:919/:1634; prefill
taught but 400s on modern Claude — 12 refs), 5 HIGH (Claude lineup 2 gens behind — Fable
5/Opus 4.8/Sonnet 5 current; PM pricing table off 3-5×; "200K" ctx now 1M; Gemini 3.5
out; thinking API changed), 3 MEDIUM (gpt-4o-mini capstone stack, temperature scoping,
gemma-2→Gemma 3). Builder Track otherwise validated current.
**Open threads:**
  - [ ] Apply Critical+High fixes (~2h); Builder fixes via source→converter flow.
  - [ ] Add "Last verified" stamps + extract landscape claims into one data file.
**Files touched:** docs/content-audit-2026-07.md (new)

## 2026-07-09 — Lab persistence port; academy is now the single Builder home
**Goal:** Consolidate the two learning sites onto this academy.
**Outcome:** Per-step lab checklist persistence + undo ported from ai-builder-academy
(labSteps in localStorage; benefits ALL labs, not just Builder Track). The standalone
ai-builder-academy repo is now archived as a frozen portfolio showcase; its Pages
snapshot stays live but is never updated.
**Decisions:**
  - This academy is the single maintained learning surface going forward.
**Files touched:** js/lab-engine.js, js/progress.js, css/styles.css

## 2026-07-08 — Builder Track (Level 400) integrated + site live on GitHub Pages
**Goal:** Integrate the 7 ai-builder-academy builds into this academy, sibling-style
(same engine, new level), per docs/PRD_Builder_Track.md.
**Outcome:** Live at https://akshayvall.github.io/ai-mastery-academy/ (Pages newly
enabled). New Level 400 "Builder Track" with 7 modules (41 total): Learn with pitfalls/
checklists/key-terms, animated diagrams (6 new config-driven b-* builders in
diagrams.js), Lab v2 steps, quizzes. Verified all 7 render + existing modules
regression-free.
**Decisions:**
  - `js/modules-builder.js` is GENERATED — source of truth is
    `AI_Engineer_Builds/site/js/modules.js`; regenerate via
    `node AI_Engineer_Builds/site/tools/export-academy.js`. Never hand-edit.
  - Diagram init made synchronous (rAF never fires in hidden/background tabs —
    latent bug affecting all diagram tabs).
  - Pre-existing uncommitted curriculum work committed as a separate checkpoint
    (00d0197) before the integration commit (bb9ab2e).
**Files touched:** js/modules-builder.js (new), js/diagrams.js, js/app.js, index.html,
css/styles.css, docs/PRD_Builder_Track.md

## 2026-05-26 — Level 100 syntax stabilization after curriculum merge
**Goal:** Unblock runtime after the 2026 curriculum pass by resolving a parse failure in `js/modules-100.js`.
**Outcome:**
- Restored the missing top-level `const MODULES_100 = [` declaration at the start of `js/modules-100.js`.
- Removed the orphaned top-level `subtitle` line that was left outside any module object.
- Re-ran `node --check` on both `js/modules-100.js` and `js/modules-200.js`; both pass.
**Decisions:**
- Kept all new module content intact (2026 landscape + Zero to Claude companion) and applied the smallest structural fix only.
**Open threads:**
- [ ] Optional: add a lightweight CI syntax check (`node --check js/modules-*.js`) to prevent future merge-time regressions.
**Files touched:** js/modules-100.js, SESSION_CONTEXT.md

## 2026-05-26 — 2026 systems curriculum pass (brief + implementation)
**Goal:** Execute a full refresh pass that combines strategic curriculum redesign with concrete implementation in Levels 100 and 200.
**Outcome:**
- Added `docs/curriculum-refresh-2026.md` with foundational and senior-level outcomes, updated learning spine, and next-pass recommendations.
- Added a new Level 100 flagship module, `2026 Landscape: AI Systems, Not Just Prompts`, to ground learners in current platform shifts across OpenAI, Anthropic, and Google.
- Updated Phase 3 framing to emphasize runtime design, schema contracts, routing, and migration-safe thinking.
- Updated Level 200 phase framing and content intros (Phases 4-8) toward context engineering, managed agent governance, and orchestration operations.
- Updated dashboard and README counts for Level 100 and total sidebar modules.
**Decisions:**
- Preserved existing phase IDs and module IDs to avoid breaking localStorage progress.
- Chose additive updates over deep refactors so the academy improves immediately while remaining stable.
**Open threads:**
- [ ] Next pass: add dedicated multimodal realtime module and model-routing lab with eval gates.
- [ ] Next pass: add explicit migration engineering module for model deprecations and fallback policy testing.
**Files touched:** js/modules-100.js, js/modules-200.js, index.html, README.md, docs/curriculum-refresh-2026.md, docs/alignment-plan.md, CHANGELOG.md, SESSION_CONTEXT.md

## 2026-05-26 — Zero to Claude companion syllabus added
**Goal:** Incorporate the public `zero2claude.dev` syllabus into the academy without forking the site structure or adding a separate app surface.
**Outcome:**
- Added a new Level 100 module, `Companion Track: Zero to Claude Code`, with a 14-level syllabus snapshot, academy phase mapping, direct links, quiz, interactive mapping exercise, flashcards, and a study-plan lab.
- Updated dashboard and README counts so Foundations now reflects the extra companion module.
**Decisions:**
- Kept the integration as a single companion module instead of exploding the 14 external levels into 14 internal modules — that preserves the academy's own curriculum spine while still making the syllabus actionable.
- Did not require login integration because the syllabus is public; Google login remains optional for progress sync on the external site.
**Open threads:**
- [ ] If useful later, add a dedicated dashboard card or search tag for third-party companion tracks beyond Anthropic + Zero to Claude.
**Files touched:** js/modules-100.js, index.html, README.md, CHANGELOG.md, SESSION_CONTEXT.md

## 2026-05-06 — Major content deepening + diagrams + references
**Goal:** Bring Phases 4-8 to parity with the Networking Academy's content depth. Add missing diagrams and references across all modules.
**Outcome:**
- Phase 4 (RAG): 2.5KB → ~35KB — full RAG pipeline, vector DB comparison, chunking strategies, advanced patterns (HyDE, GraphRAG, CRAG)
- Phase 5 (Prompt Engineering): 1.5KB → ~39KB — techniques taxonomy, structured output, injection defense, model-specific tips
- Phase 6 (Agents): deepened with ReAct pattern, tool calling across providers, framework comparison, memory tiers, safety patterns
- Phase 7 (Claude Code): deepened with CLAUDE.md, hooks, MCP, skills, subagents, security model
- Phase 8 (MCP): deepened with architecture, transport layers, primitives, server building in Node+Python
- Added 2 new diagram builders: `claude-code-workflow` and `fullstack-deploy`
- Added Further Reading & References section to all modules (100, 300, PM)
- Networking Academy: added SESSION_CONTEXT.md, last-updated date in hero
- Shared components documented at `_shared/academy-engines/README.md`
**Decisions:**
- Shared component extraction deferred to Phase 2 (when a 3rd academy starts) — engines have diverged 30-50%
**Open threads:**
- [ ] Granular module split (monolithic phases → 3-5 sub-modules each)
- [ ] Capstone project module
- [ ] Make repo public + enable GitHub Pages
- [ ] Ingest both academies into wiki/
**Files touched:** js/modules-200.js, js/modules-100.js, js/modules-300.js, js/modules-pm.js, js/diagrams.js

## 2026-04-28 — PM Playbook (8 modules) added
**Goal:** Address the gap that the engineering Phases 0–12 leave for PMs working on AI products in 2026 — evals, unit economics, build/buy/wait, discovery, trust & safety, analytics, roadmap, exec comms.
**Outcome:**
- New `js/modules-pm.js` (~50 KB) with 8 cross-cutting PM modules sized 15–25 minutes each (~160 minutes total of PM-specific learning).
  - A: AI Evaluations (full lab)
  - B: AI Unit Economics (full lab)
  - C: Build vs Buy vs Wait
  - D: Discovery → Ship
  - E: Trust, Safety & Risk Register
  - F: AI Product Analytics & Observability
  - G: Roadmap Under Model Uncertainty
  - H: Communicating AI to Execs
- 5 surgical "For PMs" callouts injected into existing phase modules (Phase 0 orientation, Phase 4 RAG, Phase 5 tool use, Phase 6 agents, Phase 10 deploy, Phase 11 SaaS) cross-linking to the matching PM Playbook module.
- Sidebar density: 23 → **31 modules**.
- All JS passes `node --check`.
**Decisions:**
  - PM modules placed at L200/L300 (4 + 3 + 1) so they sit next to the engineering modules they augment, not in a separate "PM" tier. This forces the cross-pollination.
  - Two PM modules ship with full 4-step labs (Evals, Unit Economics) because they produce real artefacts (eval suite + unit-economics worksheet) you would actually use at work. The other six are concept-heavy with quizzes + flashcards.
  - Did NOT touch the engineering Learn HTML beyond the 5 callouts — those modules are deep enough; the real gap was PM craft, not engineering depth.
**Open threads:**
  - [ ] Optional: build a "PM Playbook capstone" lab where you take ONE feature through all 8 modules end-to-end (eval suite + unit econ + risk register + dashboard + roadmap brief + exec deck).
  - [ ] Optional: add MODULES_PM-style references blocks linking out to Hamel Husain, Eugene Yan, Latent Space, Anthropic/OpenAI changelogs.
**Files touched:** js/modules-pm.js (new), js/app.js, index.html, js/modules-100.js, js/modules-200.js, js/modules-300.js, README.md, CHANGELOG.md

## 2026-04-28 — Diagrams engine + alignment phase 2/3/4 shipped
**Goal:** Execute the full alignment plan: SVG diagrams, granular sidebar entries, search palette, mobile nav, CSP, GitHub Pages workflow.
**Outcome:**
- New `js/diagrams.js` (33 KB) with 10 SVG diagram builders covering the core AI concepts: AI stack, tokenisation, next-token sampling, RAG pipeline, ReAct agent loop, function calling sequence, MCP architecture, multi-agent orchestrator, embedding space, lost-in-the-middle.
- New `js/modules-extras.js` (10 standalone diagram modules) — sidebar density jumps from 13 phase rows to **23 rows** (matches the `azure-networking-academy` pattern of one-topic-per-sidebar-entry).
- All 13 phase modules now ship a `📊 Diagrams` tab + `estimatedTime` badge.
- Added Ctrl+K search palette, mobile nav toggle, skip-link, ARIA, strict CSP, `.github/workflows/pages.yml`.
- All JS files pass `node --check`; HTTP server smoke-test confirmed every asset returns 200.
**Decisions:**
  - Kept original 13 phase IDs unchanged so existing localStorage progress is preserved. New extras get fresh IDs.
  - Diagrams are co-located on the phase module AND surfaced as standalone modules — same content reachable two ways without duplication of underlying SVG (the builder runs against either container).
  - Did not attempt a full content depth pass (Phase 5 of alignment plan). The phase modules' Learn tabs are still ~155 KB, vs the networking academy's ~510 KB. That's a content-writing pass, not an engineering one.
**Open threads:**
  - [ ] Optional: write deeper Learn HTML for phases 4–8 (RAG, tool use, agents, Claude Code, multi-agent) which are noticeably lighter than phases 0–3.
  - [ ] Optional: add a `📚 References` block to each module (the networking academy uses `mod.references` — engine-side already supports the convention; just needs data).
  - [ ] Decide whether to publish to a public GitHub repo so `pages.yml` can actually deploy.
**Files touched:** index.html, css/styles.css, js/app.js, js/diagrams.js (new), js/modules-extras.js (new), js/modules-100.js, js/modules-200.js, js/modules-300.js, .github/workflows/pages.yml (new), CHANGELOG.md

## 2026-04-28 — Adopted workspace convention + drafted alignment plan
**Goal:** Bring `ai-academy/` under the standard `_template/` layout and articulate how to mirror `azure-networking-academy/`'s learning structure.
**Outcome:**
- Added `README.md`, `CHANGELOG.md`, this file, `init.ps1`, and `docs/alignment-plan.md`.
- Upgraded `launch.bat` to mirror the networking academy's python/python3/node fallback launcher.
- Documented the gap analysis: AI academy currently has **33 monolithic phase-modules**; networking academy has **~55 atomic modules** (a topic = learn + diagrams + drag-drop + flashcards as separate sidebar entries).
**Decisions:**
  - Do **not** refactor the 155 KB of module content yet — the granular split is a large change that needs explicit approval (see `docs/alignment-plan.md` Phase 2).
  - Keep `launch.bat` (not just `init.ps1`) because the networking academy's pattern is to launch via `.bat` and it's the lower-friction option.
**Open threads:**
  - [ ] Decide whether to execute the granular module split (Phase 2 in the alignment plan).
  - [ ] Decide whether to add `diagrams.js` and which 5–10 visualisations to ship first.
  - [ ] Decide whether to publish to GitHub Pages (would need a public repo and `.github/workflows/pages.yml`).
**Files touched:** README.md, CHANGELOG.md, SESSION_CONTEXT.md, init.ps1, launch.bat, docs/alignment-plan.md
