# Claude Fable 5 capability playbook for Pre-Purchase Trust Lab

This playbook explains how to use Fable 5's distinctive capabilities in this specific build. It is based on Anthropic's current Fable 5 platform and prompting documentation.

> Note: capability and policy details below (effort tiers, data-retention terms, refusal semantics) are a snapshot. Verify them against Anthropic's current documentation at build time rather than treating this file as authoritative for platform facts.

## Capability map

| Fable 5 capability | Use it in this project for | Required implementation pattern |
|---|---|---|
| Long-horizon autonomy | Run the build, verification, and 30-day analysis as a continuing workstream | Maintain a task ledger, progress checkpoints, and a durable experiment journal |
| High/xhigh effort | Architecture, evidence adjudication, adversarial QA, and final audit | Use high by default; reserve xhigh for architecture and fresh verification |
| Large context window | Compare many source records, reports, fixtures, and outcome data together | Load evidence in batches and preserve source IDs; do not dump unstructured pages into the prompt |
| Vision | Read product screenshots, social-ad screenshots, shipping/refund pages, and captured UI | Store image hashes, OCR/extracted claims, source URL, and image timestamp |
| Code execution | Run parsers, scoring calculations, experiment statistics, fixture generation, and data-quality checks | Prefer deterministic scripts for arithmetic, validation, deduplication, and metrics |
| Programmatic tool calling | Run independent source searches and page retrievals in parallel | Use a research plan, bounded concurrency, retries, timeouts, and a per-report cost budget |
| Subagents | Parallelize seller research, product research, review analysis, UX QA, privacy review, and experiment analysis | Give each subagent a narrow contract and return structured artifacts, not free-form essays |
| Memory | Preserve corrections, source-quality lessons, provider failures, and validated scoring rules | Store one lesson per file; update or delete lessons when disproven |
| Context editing | Keep long research jobs within a usable context | Summarize completed source batches into durable claim records and clear raw tool output after extraction |
| Compaction | Continue multi-day work without losing the experiment state | Keep the canonical state in files/database, not only in conversation history |
| Task budgets | Prevent one report or agent from consuming the entire budget | Set budgets per phase: intake, collection, adjudication, report, and verification |
| Adaptive thinking | Let effort match task complexity | Use lower effort for normalization and higher effort for contradictory evidence and final decisions |
| Refusal handling and fallback | Keep the app reliable if a request is refused by the model safety layer | Detect `stop_reason: refusal`; log it; use a safe fallback model only for permitted content; never blindly retry |
| Fresh-context verification | Catch hallucinated citations, missing UI states, and unsupported claims | Run a verifier that has the specification and artifacts but not the implementer's assumptions |
| User-facing progress tool | Deliver specific research progress without ending a long run | Emit milestones such as “18/40 sources checked” or “report verified” rather than narration |

## The highest-value use of Fable 5

The best use is not asking it to write one prompt or one report. The best use is asking it to operate a closed-loop product laboratory:

1. Build a research system.
2. Generate cited reports.
3. Test reports against known cases.
4. Put reports in front of real users.
5. Capture decision and purchase outcomes.
6. Find which signals predicted reality.
7. Propose a rule or prompt change.
8. Re-run the evaluation set.
9. Promote only improvements that pass the evaluation gate.

Fable 5 should act as the orchestrator and engineering owner. Deterministic code should own arithmetic, event aggregation, schemas, source presence checks, and acceptance tests. Humans should own final approval for public accusations, regulated categories, and major rule changes.

## Recommended subagent roster

### Architect

Owns the repository map, data contracts, provider interfaces, and integration plan. Cannot change scoring rules without an evaluation artifact.

### Research collector

Collects permitted sources for seller, product, reviews, refunds, shipping, and price. Returns source records and extracted claims only.

### Evidence adjudicator

Checks whether claims are actually supported, identifies contradictions, and assigns confidence. It may lower confidence but cannot invent evidence.

### Vision analyst

Analyzes submitted screenshots and page captures. Distinguishes visible facts from inferences and attaches image evidence to claims.

### Product engineer

Implements the web app, provider adapters, storage, payment test mode, and dashboard.

### Evaluation engineer

Creates fixtures, runs regression tests, calculates decision-change and accuracy metrics, and blocks releases when thresholds fail.

### Adversarial reviewer

Attempts to make the system hallucinate, overstate weak evidence, hide conflicts, mis-score legitimate stores, or display an unsupported accusation.

### Experiment analyst

Reads anonymized events and feedback, identifies selection bias, calculates unit economics, and proposes the next experiment. It cannot silently change production rules.

## Research job orchestration

For each submitted URL, run this bounded graph:

```text
intake
  ├─ seller collector
  ├─ product collector
  ├─ review collector
  ├─ shipping/refund collector
  └─ price/alternative collector
        ↓
source normalizer
        ↓
claim extractor
        ↓
contradiction detector
        ↓
evidence adjudicator
        ↓
scorer
        ↓
report writer
        ↓
report verifier
        ↓
user feedback + outcome loop
```

Do not allow the report writer to call the web directly. It may only use the structured evidence packet. This prevents unsupported claims from entering the final report.

## Memory structure

Create:

```text
memory/
  lessons/
  provider-notes/
  scoring-rules/
  experiment-decisions/
  rejected-hypotheses/
```

Every lesson begins with one line:

```text
Summary: [one sentence describing the reusable lesson]
```

Examples:

- A source type frequently confuses store-level reputation with product-level quality.
- A provider returns search snippets without enough date information for a high-confidence claim.
- A price comparison is invalid when currency or shipping costs are not normalized.

## Self-verification cadence

Run a verification pass:

- After the report UI exists
- After the first provider adapter exists
- After the scoring and contradiction layer exists
- After payment and event tracking exist
- Before any external user is invited
- At the end of each experiment week

Each pass must inspect:

- Evidence completeness
- Citation correctness
- Contradiction visibility
- False-positive risk
- Error handling
- Cost per report
- Privacy and data retention
- UI clarity
- Event integrity

## Fable 5-specific technical guardrails

- Do not request raw chain-of-thought or ask the model to reproduce hidden reasoning. Use structured decisions, citations, confidence, and test artifacts instead.
- If using the Claude API, treat a refusal as a valid response state, not an HTTP failure.
- Build a safe fallback path for permitted tasks, but do not use fallback to circumvent a safety refusal.
- Because the model has a 30-day data-retention policy and is not zero-data-retention eligible, minimize submitted personal data and do not send payment credentials, private messages, or unnecessary user identity data.
- Keep API calls and long-running jobs asynchronous. Persist state after each stage so a timeout or context compaction does not lose the research job.
- Use deterministic code for calculations and tests. Use Fable 5 for interpretation, synthesis, coding, debugging, and experiment design.

## What Fable 5 should do that ordinary app builders usually do not

The build should include:

- A source-grounded report compiler rather than a single chat completion
- A claim/evidence graph rather than a blob of text
- A contradiction queue rather than one blended score
- A report verifier rather than trusting the first generated answer
- A learning journal rather than relying only on conversation memory
- A gold-case evaluation set rather than testing only happy paths
- An outcome-feedback loop rather than treating launch as the end of learning
- A cost-and-confidence budget for each research run
- A human escalation lane for high-risk or ambiguous cases

