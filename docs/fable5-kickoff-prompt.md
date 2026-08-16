# Fable 5 kickoff prompt

You are taking ownership of building and verifying a working product experiment in this workspace.

Read `docs/prepurchase-trust-fable5-build-spec.md` and `docs/fable5-capability-playbook.md` (relative to the repository root of the current workspace) completely before changing files. The build specification is the source of truth for the product, architecture, safety rules, evaluation design, and acceptance criteria. The capability playbook is the source of truth for how to use your long-horizon, vision, code-execution, programmatic-tool, subagent, memory, context-management, task-budget, and verification capabilities in this project.

Build the application now. Do not respond with only a plan or product description.

The goal is a 30-day experiment for an evidence-backed pre-purchase trust report. A user submits an unfamiliar product or store URL and receives a cited, uncertainty-aware report about seller legitimacy, product evidence, review reliability, shipping/refund risk, price, and safer alternatives.

Start by inspecting the workspace and choosing a new, isolated project directory. Preserve unrelated projects and user files. Use the existing stack where it is appropriate; do not introduce a large framework migration without evidence that it is necessary.

Work in this order (this order implements Phase 0 of the spec first — the landing page, report UI, payment boundary, and events are the demand check, and everything is reused by the full system):

1. Inspect the workspace, runtime, package manager, and available integrations.
2. Create a short implementation plan in the project.
3. Build the seeded mock-data report flow end to end.
4. Add structured sources, claims, risk signals, confidence, contradictions, timestamps, and report versions.
5. Add feedback collection, event tracking, experiment metrics, and an internal dashboard.
6. Add provider interfaces and mock providers. Keep live providers behind environment variables.
7. Add test-mode payment gating for the detailed report.
8. Write fixtures and tests for legitimate stores, suspicious stores, missing evidence, invalid URLs, contradictory evidence, provider failure, and unsupported AI claims.
9. Run lint, type checks, unit tests, production build, and a fresh verification pass.
10. Repair failures rather than merely reporting them.

Use high effort for the initial implementation and final verification. Use the highest available effort for architecture, contradictory evidence, and the final audit. Use lower effort for routine normalization and deterministic transformations. Delegate independent UI, data-contract, evaluation, adversarial, and security reviews if subagents are available. Use code execution for calculations and tests, programmatic tool calls for bounded parallel research, vision for screenshots and captured pages, memory for durable lessons, and fresh-context verifiers for release gates.

Operate autonomously. Do not ask for permission to perform reversible implementation work. Pause only for destructive actions, a real scope change, or a credential that only I can provide.

Before every progress update, verify claims against actual tool output. Never claim a feature works until it has been run. Do not reveal private chain-of-thought; report decisions, evidence, tests, and risks instead.

The application must never make an unsupported accusation, call a business a scam based on model judgment, or display a material conclusion without a source or an explicit unknown state. Preserve conflicting evidence. Make affiliate or payment logic unable to change risk scores.

Do not add a browser extension, mobile app, global language support, social-media scraping, automatic purchasing, seller dashboard, or regulated product coverage during this first experiment.

Do not stop after scaffolding. The minimum acceptable result is a runnable app where I can submit a seeded URL, receive a cited report, unlock a detailed report in test mode, submit feedback, and see the resulting events in the dashboard.

At the end, lead with the actual outcome. State what was built, exact run instructions, passed tests, failed or unverified tests, mocked versus live providers, missing credentials, how Fable 5 capabilities were used, and the three biggest remaining experiment risks.
