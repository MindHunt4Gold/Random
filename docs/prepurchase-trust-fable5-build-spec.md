# Pre-Purchase Trust Lab — Fable 5 Build Specification

## Fable 5 execution contract — paste this before the specification

You are the lead product engineer, AI systems architect, research-methods designer, and quality owner for this project.

Your job is to build and verify a working 30-day experiment. Do not merely propose an architecture, write a product brief, or stop after scaffolding. Use the available tools to inspect the workspace, create the application, run it, test it, and repair failures.

The larger objective is to determine whether shoppers will use and pay for evidence-backed pre-purchase trust reports. The application is an experiment, not a speculative enterprise platform. Optimize for learning speed, report credibility, measurable user behavior, and reversible decisions.

### Operating instructions

- Use high effort for architecture, research quality, and verification. Use the highest available effort for the initial build and final audit.
- Start by inspecting the existing workspace, runtime, package manager, and available integrations. Do not overwrite unrelated projects.
- Create a short implementation plan in the repository, then execute it. The plan is not the deliverable; the working application is.
- Work autonomously. Do not ask “should I continue?” or stop after describing what you intend to do. Pause only for a destructive action, a genuine scope change, or a secret/API credential that only the user can provide.
- Delegate independent workstreams to subagents when the environment supports them. Use separate workstreams for UI, research/data contracts, evaluation, security/privacy, and cost/performance. Keep the integration contract centralized.
- After each meaningful increment, run a fresh-context verification pass against the specification. Do not rely only on your own previous implementation context.
- Maintain a small project memory directory. Save one lesson per file with a one-line summary at the top. Record confirmed fixes, failed approaches, provider quirks, and evaluation findings. Update an existing lesson instead of duplicating it.
- Before reporting progress, verify each progress claim against actual tool output from the current session. If something is not tested, call it unverified. If a test fails, show the failure and fix it before moving on when possible.
- Do not narrate or reproduce private chain-of-thought. Report concise decisions, evidence, test results, and remaining risks.
- Prefer the simplest implementation that produces reliable evidence and valid experiment data. Do not add features, abstractions, integrations, or global support that are outside this specification.

### Mandatory execution sequence

1. Inspect the workspace and identify the safest project directory.
2. Create or confirm the application skeleton.
3. Implement the seeded-data report flow before connecting live providers.
4. Implement structured evidence, source citations, uncertainty, and audit logging.
5. Implement the experiment events and dashboard before inviting users.
6. Add provider interfaces with mock providers as the default. Real API providers must be injected through environment variables.
7. Add test-mode payment gating only after the free report flow works.
8. Run the acceptance tests below.
9. Use verifier subagents or a fresh review pass to inspect the result for unsupported claims, broken flows, privacy problems, and misleading UX.
10. Finish with a working local run, test results, known limitations, and exact next steps for connecting real keys.

### Non-negotiable product behavior

- A report cannot display a material conclusion without a supporting source or an explicit “unknown” state.
- Conflicting evidence must remain visible; do not average contradictions into a confident-looking score.
- Every source must display its URL, source type, and access date.
- The product must distinguish seller risk, product evidence, review reliability, fulfillment/refund confidence, and price confidence.
- The system must never present an AI inference as a verified fact.
- The system must not call a business a scam or make a criminal accusation based only on model judgment.
- Users must be able to flag a report error and provide a later outcome.
- Every agent run must be reproducible from saved inputs, source records, prompt/version identifiers, and outputs.
- If a live data provider is unavailable, the application must use a clearly marked mock provider and remain fully testable.

### Required acceptance tests before declaring success

Tests are split into two gates. **Launch gate** tests must pass before any external user is invited. **Week-2 gate** tests must pass before the paid/outcome phases of the experiment (days 11+). This prevents 15 simultaneous gates from blocking user #1.

Launch gate: tests 1, 2, 3, 4, 5, 9, 12. Week-2 gate: tests 6, 7, 8, 10, 11, 13, 14, 15.

1. A user can submit a seeded product URL and receive a complete report.
2. A user can submit an invalid URL and receive a useful, non-crashing error state.
3. Every material report claim has at least one source ID or is rendered as unknown.
4. The UI visibly shows source links, source type, and research timestamp.
5. The report displays conflicting evidence instead of hiding it.
6. The report can be regenerated with a new version while preserving the previous version.
7. The feedback form records decision change, purchase status, accuracy, and notes.
8. The event dashboard updates when a user submits, views, pays for, shares, or flags a report.
9. Test-mode payment unlocks the detailed report and does not affect risk scores.
10. The report still works with mock providers and with missing optional API keys.
11. Invalid, incomplete, and contradictory provider responses are handled without fabricated content.
12. Linting, type checking, unit tests, and production build all pass.
13. A fresh verifier can run the application from the README without hidden manual steps.
14. A cost report estimates provider and model cost per completed report.
15. A final 30-day experiment dashboard can export the relevant events and feedback.

### Required final response from Fable 5

Lead with the outcome in one sentence. Then provide:

- What was built
- Where it is located
- How to run it
- Which acceptance tests passed
- Which tests failed or remain unverified
- What is mocked versus live
- What credentials or decisions are required next
- The top three risks for the 30-day experiment

Do not end with a plan for work you have not performed. If work remains, perform it before responding unless it is blocked by a missing credential or a user-only decision.

## Mission

Build an AI-native, self-serve web application that helps a shopper decide whether to buy a product or store they discovered through social media or an unfamiliar website.

The first 30 days are an evidence-gathering experiment. The system must measure whether its reports change purchase decisions, whether users return, and whether users will pay for a deeper report.

This is not a generic review summarizer, a blacklist, or a tool that declares businesses to be scams. It is an evidence-backed decision-support product.

Working promise:

> Paste a product or store URL. Get an evidence-backed answer about seller risk, product quality, reviews, refunds, shipping, price, and safer alternatives before you buy.

## Scope for the first experiment

Launch only in English for the United States and United Kingdom.

Focus on products discovered through TikTok, Instagram, Facebook, YouTube, or unfamiliar ecommerce stores.

Prioritize products priced above $50 or the local equivalent.

Include electronics, home products, apparel, beauty devices, and consumer gadgets.

Exclude supplements, medical products, financial products, weapons, safety-critical equipment, and products involving urgent legal or health decisions.

Do not build a browser extension, mobile app, automatic purchasing system, social-media scraper, seller dashboard, or global localization system in the first 30 days.

## Product experience

### Input

The user can submit:

- Product URL
- Store URL
- Product name and optional screenshot
- Country of purchase
- Optional purchase price
- Optional question such as “Is this worth buying?” or “Are these reviews real?”

If the URL is invalid, inaccessible, or not a product/store page, explain what is missing and ask for a better URL. Never silently research a different product.

### Report output

Every report must contain:

1. One-sentence decision summary
2. Seller legitimacy signals
3. Product-quality signals
4. Review-quality signals
5. Shipping and refund risk
6. Price comparison and possible duplicate listings
7. Country-specific considerations
8. Safer alternatives, only when supported by evidence
9. Unknowns and limitations
10. Sources with URL, source type, date accessed, and the claim supported
11. Confidence for every major section
12. A user feedback prompt

Allowed decision labels:

- Lower-risk based on available evidence
- Proceed cautiously
- High-risk signals detected
- Insufficient evidence

Never use “definitely safe,” “definitely a scam,” “fraud,” “criminal,” or equivalent language unless the statement is a direct, clearly attributed finding from an authoritative public source. Prefer factual descriptions such as “the site has no verifiable business address” or “multiple independent sources report non-delivery.”

## AI-native agent system

Implement the following agents as separate, testable modules. Each agent must return structured JSON and source references rather than prose only.

### 1. Intake agent

Responsibilities:

- Normalize URL
- Detect product page versus store page
- Extract product name, brand, price, currency, SKU, images, seller name, and country clues
- Detect missing fields
- Create a research job ID

Output fields:

```json
{
  "job_id": "string",
  "canonical_url": "string",
  "seller_domain": "string",
  "product_name": "string|null",
  "brand": "string|null",
  "price": "number|null",
  "currency": "string|null",
  "country": "string",
  "category": "string|null",
  "image_urls": ["string"],
  "missing_fields": ["string"]
}
```

### 2. Seller evidence agent

Research only publicly accessible and permitted sources.

Check:

- Domain and business identity signals
- Contact information
- Address consistency
- Refund and shipping policies
- Payment methods
- Terms and conditions
- Site age or freshness signals when available
- Public enforcement, complaint, or warning records
- Duplicate or copied website language

Do not treat domain age alone as proof of wrongdoing. Do not infer a criminal conclusion from weak signals.

### 3. Product evidence agent

Check:

- Exact product identity
- Image and title duplicates
- Product availability elsewhere
- Price differences
- Manufacturer or brand information
- Repeated product complaints
- Product-specific return or warranty issues
- Whether the listing appears materially different from other listings

The agent must distinguish exact-product evidence from evidence about a similar product.

### 4. Review evidence agent

Check:

- Number and distribution of reviews
- Review timing patterns
- Repeated phrases
- Review specificity
- Reviewer-network anomalies where data is legally available
- Conflicts between positive and negative sources
- Whether reviews refer to the exact seller, exact product, or only a category

Never label one review as fake solely because it is enthusiastic, short, poorly written, or positive. Report patterns and uncertainty.

Do not scrape or store full third-party review corpora. Store short claim excerpts only when permitted, and always link to the source.

### 5. Contradiction agent

Find conflicts such as:

- Seller says delivery takes 3–5 days; independent complaints report 30+ days
- Product page says “made in USA”; other evidence indicates overseas fulfillment
- Store claims a generous return policy; terms contain restrictive conditions
- Review average is high; recent independent complaints are strongly negative

Contradictions must be shown to the user instead of averaged away.

### 6. Risk scoring agent

Create separate scores, not one opaque score:

- Seller confidence: 0–100
- Product evidence quality: 0–100
- Review reliability: 0–100
- Fulfillment/refund confidence: 0–100
- Price fairness confidence: 0–100
- Overall evidence confidence: 0–100

Scores must be derived from cited signals. A missing score is better than a fabricated score.

The overall recommendation must be generated from the underlying evidence and uncertainty, not from a generic sentiment model.

### 7. Report agent

Write for an ordinary shopper. Use plain language, short sections, and visible evidence links.

Every major conclusion must have:

- Claim
- Supporting source IDs
- Source dates
- Confidence
- Alternative interpretation, if material

The report must clearly separate:

- What was found
- What it likely means
- What remains unknown
- What the shopper can do next

### 8. Feedback and learning agent

Collect:

- Whether the user was seriously considering the purchase
- Whether the report changed the decision
- Whether the user bought or did not buy
- Whether the product arrived
- Whether the product matched the listing
- Whether a refund worked
- Whether the report was accurate in hindsight
- Whether the user would pay for another report

Do not automatically change risk rules from one user report. Aggregate feedback, detect patterns, and send proposed rule changes to an evaluation queue.

### 9. Experiment analyst agent

Every 24 hours, produce:

- Reports started and completed
- Average report time
- Free-to-paid conversion
- Decision-change rate
- Repeat-use rate
- Share/referral rate
- Report error reports
- Most common unanswered questions
- Top sources used
- Cost per completed report
- Recommendation distribution

The analyst must identify selection bias. For example, users who submit a report may already be suspicious.

## Evidence rules

Use an evidence hierarchy:

1. Government warnings, enforcement records, official company policies, and primary product/manufacturer information
2. Established consumer-protection organizations and reputable testing sources
3. Independent product publications and verified marketplace information
4. User reviews, forums, and social posts
5. AI inference

AI inference can organize evidence but cannot outrank direct evidence.

Every source record should include:

```json
{
  "source_id": "string",
  "url": "string",
  "title": "string",
  "source_type": "government|official|testing|publication|review|forum|social|inference",
  "accessed_at": "ISO-8601",
  "supports": ["claim id"],
  "contradicts": ["claim id"],
  "reliability_notes": "string"
}
```

The report must display “checked at” timestamps because stores, policies, prices, and domains change.

## Data and permissions

Use official APIs, permitted search results, public pages, user-submitted URLs, and licensed providers.

Do not build the core product around unrestricted scraping of Reddit, YouTube comments, X, review platforms, or marketplace pages.

### Permitted high-signal source menu

Because the scraping restrictions above remove many of the places fraud signal naturally lives, collector agents must work from an explicit menu of permitted sources rather than an implied "figure it out." Initial menu (extend only with a permission check):

- Government/registry: Companies House (UK), US state Secretary of State business lookups, FTC and CFPB complaint databases, ICANN/RDAP WHOIS records
- Consumer protection: BBB (official API/pages), national consumer-protection warning lists
- Review platforms via official APIs or permitted access only: Trustpilot official API, ScamAdviser
- Domain history: Internet Archive (archive.org) for site age and prior content
- First-party: the seller's own policy, contact, terms, and product pages; manufacturer/brand official pages
- Search: permitted search APIs for news coverage and complaint patterns (store snippets and links, not scraped corpora)

If the menu cannot support a section of the report, the section must say "insufficient evidence" — expect this to be common early, and treat the rate of insufficient-evidence sections as a tracked experiment metric, not a bug to paper over.

Do not train a model on third-party data unless the right to do so is clear.

Do not copy full reviews into the database. Store source URLs, short permitted excerpts, extracted claims, and hashes or metadata where practical.

Add a source-removal and correction process before public launch.

## Database model

Create these tables or equivalent collections:

- `research_jobs`
- `entities`
- `claims`
- `sources`
- `risk_signals`
- `reports`
- `report_views`
- `payments`
- `user_feedback`
- `outcome_updates`
- `experiment_events`
- `evaluation_cases`
- `agent_runs`

Important fields:

```text
research_jobs: id, user_id, input_url, country, status, created_at, completed_at, cost_estimate
claims: id, job_id, text, claim_type, polarity, confidence, source_ids, created_at
risk_signals: id, job_id, category, signal, direction, weight, evidence_claim_ids
reports: id, job_id, version, decision_label, section_scores, report_json, created_at
user_feedback: id, job_id, considered_purchase, decision_changed, paid, accuracy_rating, notes
outcome_updates: id, job_id, purchased, arrived, matched_listing, refund_success, outcome_date
experiment_events: id, anonymous_user_id, event_name, job_id, metadata, created_at
```

## Event tracking

Track at minimum:

- `landing_viewed`
- `url_submitted`
- `research_started`
- `research_completed`
- `report_viewed`
- `source_opened`
- `paid_report_started`
- `paid_report_completed`
- `decision_changed_yes`
- `decision_changed_no`
- `feedback_submitted`
- `outcome_update_submitted`
- `report_shared`
- `report_error_flagged`

Do not collect unnecessary sensitive personal information. Anonymous session IDs are sufficient for the first experiment.

## Monetization experiment

First report: free basic summary.

Detailed report: test $3.99 in the U.S. and £2.99 in the U.K. Show the price before research begins.

Do not introduce subscriptions until repeat behavior is demonstrated.

Do not accept payment from sellers to change reports or remove risk signals.

If affiliate links are added later, clearly label them and never allow affiliate compensation to alter risk scores or rankings.

## Per-report cost budget

The success threshold "average report cost below 25% of the detailed-report price" implies a hard ceiling of roughly **$1.00 per completed report**. The architecture must be planned against that ceiling, not reconciled with it afterward:

| Stage | Runs on | Budget target |
|---|---|---|
| Intake, URL normalization, field extraction | Deterministic code + small/cheap model | ≤ $0.05 |
| Source collection (bounded parallel fetches) | Code + search/provider API costs | ≤ $0.30 |
| Claim extraction and normalization | Small/cheap model | ≤ $0.15 |
| Contradiction detection + evidence adjudication | Frontier model (Fable 5), high effort | ≤ $0.30 |
| Scoring | Deterministic code only | $0.00 |
| Report writing | Frontier model, standard effort | ≤ $0.15 |
| Verification pass | Frontier model, sampled (not every report once stable) | ≤ $0.05 amortized |

Log actual cost per stage in `research_jobs.cost_estimate`. If a stage exceeds 2x its target for three consecutive reports, halt and rebalance before continuing the experiment.

## 30-day experiment design

### Phase 0 (before day 1): demand check with hand-made reports

Before building the full agent graph, validate demand at minimal cost:

- Stand up the landing page, URL submission form, and the $3.99/£2.99 detailed-report unlock in test mode
- Hand-research 10–20 real product/store URLs and publish them as reports through the same report UI (marked internally as `manual` provenance)
- Measure: submissions, report views, unlock attempts, feedback
- Decision rule: if hand-made reports produce near-zero engagement or unlock intent, revisit the product promise before investing in the automated research system

The full agent system is only justified once Phase 0 shows the reports themselves are wanted. Phase 0 artifacts (report UI, event tracking, payment boundary) are all reused, so this work is not throwaway.

### Days 1–3: instrumentation and source validation

- Test 20 known legitimate stores and 20 suspicious or failed-store examples
- Verify that every report claim has a source
- Log agent latency and cost
- Manually review all reports

### Days 4–10: report quality

- Process 50 additional real product/store URLs
- Compare reports with human research
- Fix false positives, unsupported claims, and missing citations
- Add an “insufficient evidence” path

### Days 11–20: user behavior

- Recruit real shoppers considering purchases
- Measure decision-change rate
- Test the free versus paid report boundary
- Capture user questions and reasons for abandoning the report

### Days 21–30: outcome feedback

- Ask users for purchase, delivery, product-match, and refund outcomes
- Compare predicted risks with observed outcomes
- Identify which signals were predictive
- Produce a 30-day experiment readout

## Success thresholds

Continue if all of the following are reasonably close or better:

- 100 completed reports
- 25% or more report a changed or reconsidered decision
- 5% or more pay for the detailed report
- 20% or more return to check another product
- Less than 10% serious factual errors
- At least 70% of major claims judged supported by a human reviewer
- Average report cost stays below 25% of the detailed-report price

Strong validation:

- 10%+ paid conversion
- 30%+ decision-change rate
- 25%+ repeat use
- 20+ users voluntarily share a report
- Evidence of accurate predictions from later purchase outcomes

Kill or pivot if:

- Users find reports interesting but do not change behavior
- Fewer than 5% pay after seeing the value
- Reports require too much manual work
- Users cannot understand the evidence
- False positives make the product untrustworthy
- Most users only want a free safety check

## Required dashboard

Build an internal dashboard showing:

- 30-day experiment clock
- Funnel from URL submission to paid report
- Decision-change rate
- Report quality and error flags
- Average cost per report
- Time to report
- Repeat users
- Reports by country and category
- Top risk signals
- Sources most often used
- Human-review queue
- Outcome feedback queue

Include CSV export for experiment analysis.

## AI safety and quality controls

- Never present unsupported AI conclusions as facts
- Cite every material claim
- Display uncertainty and missing evidence
- Preserve conflicting evidence
- Never fabricate a source or quote
- Never make a definitive criminal accusation
- Allow users to flag an error
- Allow businesses to submit a correction request
- Keep a full audit trail of agent inputs, sources, prompts, outputs, and report versions
- Require human approval for reports involving regulated categories or serious allegations

## Fable 5 implementation instruction

Build the application in small, testable increments.

First generate:

1. The report UI with realistic seeded data
2. The research-job and evidence schema
3. The event tracking and experiment dashboard
4. The agent interfaces with mock providers
5. The payment boundary in test mode

Then connect real providers through environment variables. Never hard-code API keys.

Use mock data when a provider is unavailable so the full product flow remains testable.

Every agent must have a deterministic test fixture and a human-readable failure state.

Before calling the product “AI researched,” show the sources and the research timestamp.

The first release is successful when a real user can submit a URL, receive a cited report, pay for the detailed version in test mode, submit feedback, and appear in the experiment dashboard.

Do not add features outside this specification until the 30-day experiment has produced a decision-change rate, paid conversion rate, and outcome feedback.
