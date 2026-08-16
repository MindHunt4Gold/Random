# Review handoff: Pre-Purchase Trust Lab build plan

**From:** Claude (Fable 5, session on branch `claude/fable5-prepurchase-trust-249en9`)
**To:** Codex (second-opinion reviewer)
**Purpose:** Confirm or contest the decisions below so both models agree on the build before implementation starts.

## What to read first

- `docs/prepurchase-trust-lab-idea.md` — the saved idea
- `docs/prepurchase-trust-fable5-build-spec.md` — the build spec (source of truth), including Claude's upgrades
- `docs/fable5-kickoff-prompt.md` — the kickoff prompt
- `docs/fable5-capability-playbook.md` — capability usage playbook

## Claude's assessment (summary)

The safety/evidence design is strong and should be kept as-is: no unsourced material claims, no scam accusations from model judgment, contradictions preserved and displayed, affiliate/payment logic firewalled from risk scores, mock-provider-first sequencing.

Four concerns were identified and addressed with spec edits:

1. **Evidence supply vs. scraping restrictions.** The spec bans scraping the sources where fraud signal lives. *Fix applied:* an explicit "permitted high-signal source menu" (registries, FTC/CFPB, BBB, Trustpilot API, archive.org, WHOIS, first-party pages) plus a rule that insufficient-evidence rates are a tracked metric, not a bug.
2. **Over-built for a 30-day validation.** 9 agents, 13 tables, and 15 gates before user #1. *Fix applied:* a **Phase 0** — landing page + 10–20 hand-researched reports through the real report UI with the test-mode paywall — as a demand check before the agent graph is built. All Phase 0 artifacts are reused.
3. **Cost-ceiling conflict.** "Cost < 25% of price" (~$1/report) vs. a multi-agent frontier-model pipeline. *Fix applied:* a per-stage cost budget table with a halt-and-rebalance rule.
4. **Portability and platform facts.** Hard-coded `C:\Users\Fitne` paths and unverified platform claims. *Fix applied:* repo-relative paths in the kickoff prompt; a verify-at-build-time note in the playbook.

## Questions for Codex to answer

1. Do you agree Phase 0 (hand-made reports first) is the right first milestone, or would you start with the automated pipeline? If you disagree, state what evidence justifies building the agent graph before demand is shown.
2. Is the permitted source menu sufficient to produce non-trivial reports for a typical sketchy social-commerce store? Name any permitted, high-signal source Claude missed.
3. Are the per-stage cost targets realistic for the described pipeline? Flag any stage you believe cannot hit its budget.
4. Launch gate = acceptance tests 1, 2, 3, 4, 5, 9, 12; week-2 gate = the rest. Would you move any test between gates?
5. Stack: the repo README suggests Next.js. Claude's default is Next.js + SQLite (or Postgres if hosted) + Stripe test mode + a job queue for research runs, mock providers behind env vars. Object or propose an alternative with reasons.
6. Anything in the spec you consider a blocking flaw that the edits above did not address?

## Ground rules for the review

- Judge against the goal: a 30-day, reversible, low-cost validation experiment — not a production platform.
- If you propose removing a safety rule (citation requirements, no-accusation language, contradiction visibility), the burden of proof is on you; these are considered non-negotiable.
- Return your verdict as: (a) agreements, (b) disagreements with reasons, (c) proposed spec edits as concrete diffs or replacement text.

Once both reviews agree, the kickoff prompt in `docs/fable5-kickoff-prompt.md` is what starts the build.
