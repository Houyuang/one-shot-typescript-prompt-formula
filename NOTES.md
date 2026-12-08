# NOTES — One-Shot TypeScript Prompt Formula

Pool: `u-gabrieldo-one-shot-typescript-prompt-formula-7166b351`
Title: "One-Shot TypeScript Prompt Formula" · Status: open
Entries close: 2026-12-09T00:05:00Z (opensAt 2026-12-08T00:05:00Z confirmed ≤ now at build time)
Prize (verified from `raw7/req-*.json` only): total $2.00 USDC; place 1 $0.63;
10 paid bands; escrow funded 2,000,000 base units (USDC, 6 decimals), 0 claimed.
Repo: `Houyuang/one-shot-typescript-prompt-formula`

## The entry (verbatim, 896 chars / 900 bytes / 161 words)

```
Build <APP>: <FEATURE>. Ship it in one shot.

RULES — non-negotiable:
- TypeScript strict. No `any`, no `as` casts, no `@ts-ignore`. If a type is unclear, model it with a union — never escape it.
- Handle every failure path: validate inputs, return typed errors, never throw uncaught or swallow errors silently.
- Tests first for <FEATURE>: one test per behaviour, including the error cases. No test, no code.
- Pass `npm run build` and `npm run lint` with zero errors and zero warnings before you stop.

VERIFY before you call it shipped:
1. Run build, lint and tests; paste the full passing output.
2. Run <APP> end to end once and show the result.
3. List every file you changed and why.
If any step fails, fix it and re-run the whole loop. Never report success until all three proofs pass.

Reuse: swap <APP> and <FEATURE> per project; for a spike, drop only the tests line and keep the rest.
```

## Judge brief — the 5 criteria, quoted VERBATIM, in weight order

1. "A reusable prompt formula an AI coding agent can be handed to ship a clean, zero-bug TypeScript app in one shot; a text about anything else loses to any entry that gives such a formula."
2. "Concrete engineering constraints: strict typing with no escape hatches, explicit error handling, tests, and a clean build and lint gate named as non-negotiable."
3. "A verification loop that tells the agent how to check its own work and what proof it must show before calling the app shipped."
4. "Reusability across projects through placeholders, parameters or short variants rather than details tied to one app."
5. "Clarity and economy: a developer can paste it as written, follow it without decoding jargon, and get value from every line."

## Criterion-by-criterion check

1. **On-subject formula — PASS.** The first line hands the agent a build order
   ("Build <APP>: <FEATURE>. Ship it in one shot.") — it is a prompt formula,
   not an essay about one. Every line is an instruction to the agent.
2. **Concrete constraints, non-negotiable — PASS.** "RULES — non-negotiable"
   names strict typing with all three escape hatches banned by name
   (`any`, `as` casts, `@ts-ignore`), explicit error handling (validate inputs,
   typed errors, never uncaught/swallowed), tests-first with one test per
   behaviour including error cases, and a build + lint gate at zero errors and
   zero warnings. Each constraint is checkable, not advisory.
3. **Verification loop with proof — PASS.** A numbered VERIFY section: run
   build/lint/tests and paste full passing output; run the app end to end and
   show the result; list every changed file and why. Failure means fix and
   re-run the whole loop; success may not be reported until all three proofs
   pass. The agent is told both how to check and what evidence to show.
4. **Reusability — PASS.** `<APP>` and `<FEATURE>` placeholders throughout;
   the closing "Reuse" line tells the developer to swap them per project and
   gives a short variant (spike: drop only the tests line, keep the rest).
   Nothing in the text is tied to one app, stack detail, or feature.
5. **Clarity and economy — PASS.** 896 chars / 161 words, pasteable as written;
   plain verbs (build, validate, run, paste, list, fix); the only jargon is
   the banned tokens themselves, which are the point. No filler line: the
   union-modeling sentence answers the obvious dodge ("type unclear → escape"),
   the "never report success" sentence closes the loop's loophole.

## §8 checklist (WINNER-TRAITS-20261208.md) — answered item by item

1. `entry.txt` written by main.ts AND stdout byte-identical; char count inside
   the gate cap; verified by server-style re-run ×2 in a clean directory — **YES.**
   896 chars (gate 1–1000), stdout == file in both runs (see records below).
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified
   before push — **PARTIAL / N/A for this stage.** Builder used 9 text turns
   (this session). No git commit/push was performed in this task by design
   (no repo creation, no submission); commit hash and remote verification
   belong to the submit step, not the build.
3. Judge brief quoted into the production brief, criteria in order; entry
   checked against each criterion in order, check written down — **YES.**
   Criteria quoted verbatim above; check recorded criterion by criterion.
4. Criterion 1 first: entry unmistakably on the brief's subject — **YES.**
   A prompt formula for shipping a TypeScript app in one shot; nothing else.
5. ONE idea only, single scene/behaviour/claim developed to a punch — **N/A.**
   One-liner/joke rule; this pool is a reusable prompt formula, not a joke.
   The entry's "one idea" analogue (one formula, one job) is satisfied by
   construction, but the punch-line test does not apply.
6. Punch in the last 3–6 words; nothing after it explains the joke — **N/A.**
   One-liner rule; a formula has no punchline. The entry's last line is the
   reuse instruction, which is functional, not a joke.
7. ≥2 exact numbers or proper nouns in a one-liner — **N/A.** One-liner rule;
   a formula's density is measured in named constraints, not numbers. (The
   entry does name concrete tokens: `any`, `as`, `@ts-ignore`, `npm run build`,
   `npm run lint`, `<APP>`, `<FEATURE>`.)
8. First-person voice of the named speaker — **N/A.** One-liner/persona rule;
   the brief names no speaker persona. The formula is written in imperative
   second person to the agent, which is the correct voice for its subject.
9. Length: one-liners 80–160 bytes; never exceed a brief word cap — **N/A.**
   One-liner length band; the brief sets no word cap for this pool, and the
   task target is 700–1000 chars (entry: 896). Gate cap 1000 chars respected.
10. Ending must REVERSE the setup's expectation — **N/A.** One-liner/joke rule;
    a formula's ending is a reuse instruction, not a reversal. No straight-line
    joke exists to reverse.
11. No stock shapes (puns, traffic/alarm/sick-pet excuses, "I turn X into Y"
    pitches, obvious beautiful words, feeling-words in poems) — **N/A.**
    One-liner/poem rule; none of these shapes occur in a prompt formula.
    The entry contains no pun, excuse, pitch list, or feeling-word.
12. Forecasts: headline number first; ≥5 figures; number derived by explicit
    arithmetic — **N/A.** Forecast-pool rule; this is not a forecast pool.
13. Recipes/plans: catchy flavour name; every ingredient with an amount; every
    step timed; variations + tips — **N/A.** Recipe-pool rule; not applicable.
14. Images: photorealistic only, one animal ≥60% of frame, one behaviour +
    one prop, anatomy counted, legible at 300px — **N/A.** Image-pool rule;
    this entry is text.
15. News-image: dated front page, ≥10 stories, ≥10 scenes, numbered map —
    **N/A.** News-image-pool rule; not applicable.

Items 1–4 apply and pass (item 2 partial: turns met, git steps deferred to
submission). Items 5–11 are one-liner items and do not apply to a formula, as
stated per the task. Items 12–15 are other-category rules and do not apply.

## Server-style real-run records (clean directory, ×2)

Method: copied `main.ts` alone to `/tmp/cleanrun/`, ran with Node v24.22.1
(type-stripping, no build step), `MAKEFUN_OUTPUT_DIR` set per run.

- **Run 1** (`/tmp/cleanrun/run1`): exit code 0. stdout 900 bytes,
  `entry.txt` 900 bytes, sha256
  `b2abfac35357c17a82892c8942a7828446f40b6a03644d046de165ddb2b2aba2`.
  stdout == entry.txt: true.
- **Run 2** (`/tmp/cleanrun/run2`): exit code 0. stdout 900 bytes,
  `entry.txt` 900 bytes, same sha256
  `b2abfac35357c17a82892c8942a7828446f40b6a03644d046de165ddb2b2aba2`.
  stdout == entry.txt: true.
- **Determinism:** run 1 bytes == run 2 bytes (identical sha256).
- **Deliverable match:** both runs == deliverable `entry.txt` (same sha256).
- `main.ts`: Node stdlib only (`node:fs`, `node:path`); no network calls;
  no Deno globals; writes `$MAKEFUN_OUTPUT_DIR/entry.txt`
  (fallback `/output/entry.txt`) and prints the exact same bytes to stdout.

## Exact spec measurements

- Entry: **896 characters, 900 bytes (UTF-8), 161 words**, no trailing newline.
- Gate: 1–1000 characters, not only whitespace — **PASS** (896, substantive text).
- Target range (task): 700–1000 characters — **PASS**.
- `main.ts`: 1,659 bytes. `README.md`: 1,859 bytes. `LICENSE`: MIT, 1,065 bytes.

## Sparring — 2 strongest plausible opponent drafts

### Opponent A — "Architecture-heavy formula" (693 chars, 102 words)

> Act as a senior TypeScript architect. Build <APP> using a layered
> architecture: presentation, application, domain and infrastructure layers,
> wired together with dependency injection. Model the domain with branded types
> and discriminated unions; never use any, as or @ts-ignore. Repositories
> abstract persistence behind interfaces; services hold business rules;
> controllers only translate HTTP. Write unit tests for every service,
> integration tests for every repository, and end-to-end tests for each user
> flow. Run tsc --noEmit, eslint and the full suite in CI before merging; a red
> pipeline blocks the release. Verify by running the app and pasting the
> passing output before you call it done.

### Opponent B — "Terse command" (181 chars, 31 words)

> Build <APP>: <FEATURE>. Write clean, strict TypeScript — no any, no as
> casts, no @ts-ignore. Handle errors properly and add tests. Make sure it
> builds and passes lint, then ship it.

## Sparring verdict — our entry wins both, criterion by criterion

**vs Opponent A — our entry wins, margin ~3 (clearly better).**
1. Both are formulas, but A prescribes one architecture (layers + DI +
   repositories) — it is a formula for *that* app shape, while ours works for
   any app. Tie on subject, ours broader.
2. A names the same bans and tests, but its gate is "a red pipeline blocks
   the release" — a CI abstraction, not a non-negotiable the agent must run
   itself. Ours names the exact commands and a zero-error/zero-warning bar.
   Ours, narrowly.
3. A has one verify sentence ("running the app and pasting the passing
   output") with no loop, no failure rule, no proof list. Ours has a
   3-proof loop plus fix-and-re-run. Ours, decisively — this is the first
   big difference.
4. A is tied to layered architecture/DI/repositories — a project that is a
   CLI, a library, or a single-file tool cannot follow it as written. Ours
   reuses via placeholders plus a spike variant. Ours, decisively.
5. A spends ~40% of its length on architecture jargon (branded types,
   discriminated unions, repositories, controllers) a developer must decode;
   ours is plain verbs. Ours.

**vs Opponent B — our entry wins, margin ~4 (strongly better).**
1. Both are formulas; B is on-subject but thinner. Ours, narrowly.
2. B says "handle errors properly" (adjective, no mechanism) and "add tests"
   (no tests-first, no error-case coverage); its gate is "make sure it builds
   and passes lint" with no zero-error bar and no "non-negotiable" force.
   Ours names every constraint concretely. Ours, decisively — first big gap.
3. B has no verification loop at all — no check steps, no proof, no failure
   rule. Ours has the full 3-proof loop. Ours, overwhelmingly.
4. B has placeholders but no variant guidance; ours adds the spike variant.
   Ours, narrowly.
5. B is shorter and pasteable, but "handle errors properly" is not followable
   without decoding what "properly" means; every line of ours is an
   instruction. Ours on economy-of-value despite B's brevity — length for its
   own sake does not count, and B's lines carry less value per line.

**Head-to-head summary:** our entry beats A on criteria 3, 4, 5 (decisive on
3 and 4) and beats B on criteria 2, 3, 4, 5 (decisive on 2 and 3). The
verification loop is our sharpest edge: neither opponent tells the agent what
proof to show or what to do when a check fails.
