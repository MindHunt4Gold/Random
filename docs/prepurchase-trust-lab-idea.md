# Saved Idea: Pre-Purchase Trust Lab

## Core idea

An AI-native, self-serve product that helps people decide whether to buy an unfamiliar product or store they discovered through TikTok, Instagram, Facebook, YouTube, or another online source.

The user submits a product or store URL, optionally adds a screenshot and country, and receives an evidence-backed report before purchasing.

## Report contents

- Seller legitimacy signals
- Product-quality evidence
- Review reliability
- Shipping and refund risk
- Price comparison
- Duplicate-product signals
- Safer alternatives
- Country-specific considerations
- Conflicting evidence
- Unknowns and limitations
- Source links, source types, and timestamps
- Confidence by category

## Product principles

- Evidence first, AI second
- Never call a business a scam based only on model judgment
- Preserve conflicting evidence
- Display unknown when evidence is insufficient
- Separate seller risk from product quality
- Do not allow affiliate revenue or seller payments to influence risk scores
- Use permitted data sources and link to original evidence
- Collect user outcomes so the system can improve over time

## Initial test market

- United States and United Kingdom
- English language
- Social-commerce and unfamiliar stores
- Products above approximately $50 or local equivalent
- Electronics, home products, apparel, beauty devices, and consumer gadgets
- Exclude medical products, supplements, financial products, weapons, and safety-critical items initially

## 30-day validation goal

Determine whether the reports:

1. Change or prevent purchase decisions
2. Generate repeat usage
3. Convince users to pay for deeper reports
4. Produce accurate predictions when purchase outcomes become available

## Initial monetization test

- Free basic report
- Detailed report priced around $3.99 in the United States and £2.99 in the United Kingdom
- Test-mode payment first
- No subscription until repeat behavior is demonstrated

## Validation thresholds

Continue if the experiment reaches approximately:

- 100 completed reports
- 25% decision-change or reconsideration rate
- 5% paid conversion for detailed reports
- 20% repeat usage
- Less than 10% serious factual errors
- At least 70% of major claims supported by human review

## Build approach

Use Claude Fable 5 as the long-horizon build and research orchestrator. Use structured agents for intake, seller research, product research, review analysis, contradiction detection, scoring, report writing, verification, feedback learning, and experiment analysis.

Use deterministic code for schemas, arithmetic, event aggregation, source-presence checks, and automated tests. Use Fable 5 for synthesis, coding, debugging, research interpretation, and experiment design.

## Current supporting files

- `C:\Users\Fitne\fable5-kickoff-prompt.md`
- `C:\Users\Fitne\prepurchase-trust-fable5-build-spec.md`
- `C:\Users\Fitne\fable5-capability-playbook.md`

## Current status

Saved for future exploration and validation. Not yet committed to as the only business idea.

