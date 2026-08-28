# Texas WC premium-recovery — prospect pool provenance

## Source
- Endpoint: https://data.texas.gov/resource/c4xz-httr.json  (Socrata)
- Dataset: Workers' compensation insurance coverage subscriber information (Texas DWC)
- Row count: 2,170,208  ($select=count(1); portal cachedContents.non_null matches)
- Data last updated: 2026-08-12T07:39:35Z
- Retrieved: 2026-08-28T01:49:22Z
- Access note: Open Data API only. Do NOT scrape TXCOMP (scripted retrieval restricted).

## Query
$where = governing_class_code in (5183,5190,5551,5213,5221,5537,5538,5057,5059,5069,
         6217,6306,6319,6325,5506,5507,5445,5474,5403,3724,5188,6003)
     AND insured_employer_city in (42 metro cities: HOU/DFW/AUS/SAT)
     AND state_standard_premium > 25000
     AND policy_effective_date > '2024-01-01'
$limit = 50000   ->  12,399 rows

## Funnel
12,399 policy rows -> 2,990 distinct policies -> 1,984 businesses
-> 1,110 in $50k-$800k standard premium -> 729 active (analysis_date 2026-08-27)
-> 455 SINGLE/SHARED_ROOT named-insured pattern, no staffing/JV/realty markers
-> 451 enterprises (union-find on SHARED NAMED INSUREDS, not lexical roots)
-> 441 enterprise-unique after verified exclusions -> 50 stratified (15 A / 20 B / 15 C)

## Unit of analysis
POLICY, not named entity. state_standard_premium is policy-level and repeats across
every co-insured. Enterprise = connected component over shared named insureds.

## Field caveats (verified during enrichment)
- state_standard_premium: NCCI "Estimated State Standard Premium Total". An economic-SIZE
  PROXY ONLY. NOT proof of experience-rating eligibility, which turns on TOTAL MANUAL
  PREMIUM during the experience period ($10k in the last year, or $5k avg annual with
  more than 24 months).
- insured_employer_city: policy mailing address, NOT operating HQ. Confirmed wrong for
  Dean Word (New Braunfels), Drymalla (Columbus), Texas Chiller (San Antonio),
  Alterman (San Antonio), RTC (Carrollton).
- governing_class_code: the single GOVERNING class. Does NOT reveal how many classes are
  on the policy. Confirmed misleading for Midwest Steel (5057 steel erection; actually
  demolition/dismantling/scrap).
- named-insured count: NOT ownership complexity. Heterogeneous groups are predominantly
  multi-employer program or leasing policies. PEO indicator read '1' (Non-PEO) on groups
  containing 33 unrelated staffing firms - reliability unresolved.

## Excluded (verified this session)
Shermco (Blackstone ~$1.6bn) | AI Fire (TruArc PE roll-up) | Groundworks (KKR, 33 states)
Takkion (Apollo) | Moss & Associates (~$891M natl GC) | MWH Constructors (Oaktree)
Covestro (global manufacturer) | D'Ambra (501-1000 emp, 5 states) | Waukesha-Pearce
(equipment/parts dealer) | McShane (CRE developer) | Sarens (global heavy lift, 65 countries)
Midwest Steel (demolition, not ICP trade) | Drymalla (GC, work subcontracted)

## Still unknowable before documents
total manual premium | full classification schedule | payroll by class | experience mod
| whether an error exists | recoverable amount | permissible fee structure
