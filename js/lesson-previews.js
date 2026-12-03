/**
 * lesson-previews.js — TaxTami sidebar hover previews
 *
 * Shared data consumed by js/lesson-preview-hover.js. One entry per lesson,
 * keyed by page slug (the href filename without ".html"). Each entry is a
 * short, authored record: a one-line summary, 3–4 learning objectives, and
 * the key terms the lesson introduces.
 *
 * The cross-lesson consistency skill owns this file: it appends/updates the
 * entry for a lesson whenever that lesson is processed. Missing slugs simply
 * get no flyout (graceful fallback).
 */
var LESSON_PREVIEWS = {

  /* ── Value Added Tax ─────────────────────────────────────────────── */
  "vatfoundations": {
    title: "VAT: Foundations and Framework",
    summary: "How VAT works as a self-policing tax on consumption, and the statutory framework that governs it in Zimbabwe.",
    objectives: [
      "Explain the input/output credit mechanism",
      "Identify the VAT Act and its supporting instruments",
      "Distinguish VAT from a simple sales tax"
    ],
    terms: ["output tax", "input tax", "value added", "VAT Act [Chapter 23:12]"]
  },
  "vatimposition": {
    title: "VAT Imposition — the Charge",
    summary: "The section 6 charging provision and the deemed supplies in section 7 that decide what VAT actually bites on.",
    objectives: [
      "State the three charging bases in section 6",
      "Apply the deemed-supply rules in section 7",
      "Locate the rate in the Finance Act"
    ],
    terms: ["section 6", "section 7", "taxable supply", "deemed supply"]
  },
  "vatdefinitions": {
    title: "Interpretation and Key VAT Definitions",
    summary: "Section 2 is the VAT Act's operative dictionary — in VAT the definitions are the law that powers the charge.",
    objectives: [
      "Master the charge-cluster terms that drive section 6",
      "Distinguish taxable, exempt and zero-rated supplies",
      "Apply open market value under section 3"
    ],
    terms: ["registered operator", "supply", "trade", "consideration", "open market value"]
  },
  "vatregistration": {
    title: "VAT Registration Requirements",
    summary: "Who must register, who may register voluntarily, and the US$25,000 threshold that triggers the obligation.",
    objectives: [
      "Apply the compulsory registration triggers (s 23)",
      "Weigh voluntary registration",
      "Handle registration, changes and cancellation"
    ],
    terms: ["section 23", "US$25,000 threshold", "voluntary registration", "registered operator"]
  },
  "vataccountingbasis": {
    title: "VAT Accounting Basis (Invoice vs Cash)",
    summary: "The difference between the invoice (accrual) and payments (cash) bases and who qualifies for each.",
    objectives: [
      "Contrast the invoice and payments bases",
      "Identify who may use the payments basis",
      "See the cash-flow effect of each"
    ],
    terms: ["invoice basis", "payments basis", "tax period"]
  },
  "vattimeofsupply": {
    title: "Time of Supply Rules",
    summary: "The section 8 rules that fix WHEN a supply happens — the trigger for accounting for output tax.",
    objectives: [
      "Apply the general time-of-supply rule",
      "Handle the special rules (connected persons, instalments)",
      "Link timing to the accounting basis"
    ],
    terms: ["section 8", "time of supply", "invoice", "connected persons"]
  },
  "vatvalueofsupply": {
    title: "Value of Supply and Valuation Rules",
    summary: "How the taxable VALUE of a supply is fixed under section 9, and where open market value overrides the price.",
    objectives: [
      "Compute value of supply under section 9",
      "Apply the connected-person value override",
      "Extract VAT using the tax fraction"
    ],
    terms: ["section 9", "open market value", "tax fraction", "consideration"]
  },
  "vatimportexport": {
    title: "VAT on Imports and Exports",
    summary: "Import VAT and the reverse charge on imported services, set against the zero-rating of exports.",
    objectives: [
      "Account for VAT on imported goods and services",
      "Apply export zero-rating and its evidence rules",
      "Handle the reverse charge"
    ],
    terms: ["import VAT", "imported services", "zero-rating", "reverse charge"]
  },

  /* ── Income Tax (course head, shown at top of sidebar) ───────────── */
  "itcsources": {
    title: "Sources of Zimbabwean Tax Law",
    summary: "Where tax law comes from — the Acts, the Finance Act, statutory instruments, case law and ZIMRA practice.",
    objectives: [
      "Rank the sources of Zimbabwean tax law",
      "Explain the two-statute (permanent + charging) design",
      "Use case law and practice notes correctly"
    ],
    terms: ["Income Tax Act [Chapter 23:06]", "Finance Act", "statutory instrument", "case law"]
  },
  "itcfoundations": {
    title: "Introduction to Taxation in Zimbabwe",
    summary: "The architecture of the income tax system and the funnel from gross income to tax payable.",
    objectives: [
      "Describe the income tax computation funnel",
      "Distinguish income tax from other taxes",
      "Locate liability, year of assessment and rates"
    ],
    terms: ["gross income", "taxable income", "year of assessment", "charging Act"]
  },
  "itcliablepersons": {
    title: "Persons Liable to Income Tax in Zimbabwe",
    summary: "Which persons the income tax net catches — individuals, companies, trusts, partnerships and representatives.",
    objectives: [
      "Identify the persons liable to income tax",
      "Distinguish taxpayer categories and their rules",
      "Introduce representative taxpayers"
    ],
    terms: ["person", "company", "trust", "representative taxpayer"]
  },

  /* ── VAT lessons referenced by cross-links ───────────────────────── */
  "vatinputtax": {
    title: "Input Tax Deep Dive (Capital Goods & Pre-Reg)",
    summary: "What input tax may be claimed, the documentation that unlocks it, apportionment, and the denials (entertainment, motor vehicles).",
    objectives: ["Identify claimable input tax", "Apply apportionment for mixed use", "Handle pre-registration and capital-goods input tax"],
    terms: ["input tax", "apportionment", "tax invoice", "denied input tax"]
  },
  "vatrates": {
    title: "VAT Rates: Standard, Zero and the Rate Change",
    summary: "The standard rate, the zero rate and the difference from exemption — plus the 15% to 15.5% change from 1 January 2026.",
    objectives: ["Distinguish standard, zero and exempt", "Apply the correct rate to a supply", "Handle the rate-change transition"],
    terms: ["standard rate", "zero-rated supply", "exempt supply", "15.5%"]
  },
  "vatcompliance": {
    title: "VAT Compliance, Audits and Enforcement",
    summary: "Returns, records, fiscalisation and the compliance obligations that keep a registered operator on the right side of ZIMRA.",
    objectives: ["Meet return and record-keeping duties", "Understand fiscalisation", "Anticipate audit focus areas"],
    terms: ["fiscalisation", "tax period", "records", "penalties"]
  },
  "vatdocumentation": {
    title: "VAT Documentation and Record-Keeping",
    summary: "The fiscal tax invoice, credit and debit notes, and the documents that support output and input tax.",
    objectives: ["Produce a valid fiscal tax invoice", "Use credit and debit notes correctly", "Retain the required records"],
    terms: ["tax invoice", "credit note", "debit note", "fiscalised electronic register"]
  },
  "vatantiavoidance": {
    title: "VAT Anti-Avoidance Rules and ZIMRA Powers",
    summary: "How the value rules, connected-person tests and general anti-avoidance provision counter VAT schemes.",
    objectives: ["Apply the connected-person value rules", "Recognise VAT avoidance schemes", "Understand ZIMRA's powers"],
    terms: ["connected persons", "open market value", "anti-avoidance", "scheme"]
  },
  "vatdigital": {
    title: "Digital VAT, Fiscalisation and Technology",
    summary: "VAT on electronic commerce and imported digital services, and the fiscalisation technology behind compliance.",
    objectives: ["Tax digital and e-commerce supplies", "Apply the imported-services reverse charge", "Understand fiscal devices"],
    terms: ["electronic commerce operator", "imported services", "reverse charge", "fiscalisation"]
  },
  "vatindustryrules": {
    title: "Special VAT Rules and Industry Provisions",
    summary: "The industry-specific VAT rules — accommodation, second-hand goods, instalment credit and other special cases.",
    objectives: ["Apply accommodation and rental rules", "Handle second-hand goods input tax", "Value instalment-credit supplies"],
    terms: ["commercial accommodation", "second-hand goods", "instalment credit agreement"]
  },
  "vatobjections": {
    title: "VAT Objections and Appeals",
    summary: "How to dispute a VAT assessment — objection, appeal, and the Fiscal Appeal Court route.",
    objectives: ["File a valid objection", "Follow the appeal ladder", "Meet the deadlines"],
    terms: ["objection", "appeal", "Fiscal Appeal Court", "assessment"]
  },
  "itcresidence": {
    title: "Residence and Source",
    summary: "How residence and source are determined for income tax — the deeming provisions that decide Zimbabwe's taxing reach.",
    objectives: ["Apply the residence tests", "Determine source and deemed source", "See how source drives liability"],
    terms: ["residence", "source", "deemed source", "ordinarily resident"]
  },

  /* ── Generated from each lesson's own headings and authored
     section descriptions. Edit freely; the generator only fills
     slugs that are missing. ───────────────────────────────── */
  "calculationofcapitalgains": {
    title: "Determination of Capital Gain",
    summary: "The arithmetic engine: how a disposal becomes a number, line by line.",
    objectives: [
      "The defining provision and the three that qualify it",
      "The funnel walked top to bottom, with every term defined as it appears",
      "A post-2019 USD investment property — the standard modern case"
    ],
    terms: ["capital amount", "three-stage funnel", "gross capital", "property-company look-through"]
  },
  "cgtadministration": {
    title: "CGT Administration and Practice in Zimbabwe",
    summary: "The machinery that turns a substantive charge into revenue actually collected.",
    objectives: [
      "Two layers: the CGT Act's own sections, and Taxes Act machinery imported wholesale",
      "Five functions, from identifying the taxpayer through to enforcement",
      "The occasional seller meeting the self-service platform for the first time"
    ],
    terms: ["clearance certificate", "mutatis mutandis", "per disposal", "depositary"]
  },
  "cgtcaselaw": {
    title: "Case Law on Capital Gains Tax in Zimbabwe",
    summary: "A tax that is overwhelmingly statutory — and still shaped decisively by the courts.",
    objectives: [
      "Each leading case tethered to the provision it interprets",
      "The principles taken case by case, each anchored to its section",
      "What each decision translates into as concrete advice, and the number it produces"
    ],
    terms: ["valuation", "fair market price", "Sommer Ranching", "declared price"]
  },
  "cgtcomplianceplanning": {
    title: "CGT Compliance and Risk Management in Zimbabwe",
    summary: "Two disciplines that sit on top of everything else in the course — and are really one.",
    objectives: [
      "No single compliance section — it is an emergent property of the whole Act",
      "Three tiers of legitimacy that must be held apart before any planning begins",
      "The homeowner who plans and the homeowner who does not, side by side"
    ],
    terms: ["avoidance", "records", "rollover", "principal private residence"]
  },
  "cgtcorporaterestructuring": {
    title: "Capital Gains Tax in Corporate Restructuring in Zimbabwe",
    summary: "Companies reorganise; assets move; and each movement is potentially a disposal.",
    objectives: [
      "Not a single section but a system: the reliefs read together with the rules around them",
      "Step one is always the same — identify a disposal of a specified asset",
      "Worked in USD, the currency in which the tax is actually payable"
    ],
    terms: ["rollover", "under the same control", "fair market price", "base cost"]
  },
  "cgtcrossborder": {
    title: "Capital Gains Tax and International Taxation in Zimbabwe",
    summary: "One decisive hinge: the tax follows source, not residence.",
    objectives: [
      "Assembled from provisions scattered across two Acts and the treaties above them",
      "A fixed order: identify the person first, then test the source",
      "The diaspora seller of Zimbabwean property, and the foreign retiree"
    ],
    terms: ["source", "residence", "specified assets", "immovable property"]
  },
  "cgtdeductions": {
    title: "Deductions Allowed in CGT",
    summary: "The final stage of the funnel, and the one that decides how much of the proceeds is actually taxed.",
    objectives: [
      "One governing provision, and the statutory neighbours that limit it",
      "Each deduction built from the ground up, beginning with the cost of acquisition",
      "The deductions behave differently by acquisition date and by currency"
    ],
    terms: ["closed list", "improvements", "property-company look-through", "CPI inflation allowance"]
  },
  "cgtdemedsales": {
    title: "CGT Deemed Sales A study of the deemed disposal provisions under the Capital Gains Tax Act, identifying the circumstances in which a taxable event is deemed to occur in the absence of an actual sale, including death, emigration, and involuntary conversions.",
    summary: "A literal sale for cash is only the most obvious way to trigger the tax.",
    objectives: [
      "The timing rule first, because it sets the baseline the deeming provisions work against",
      "Three families of deemed sale, which is also the order they are best learnt in",
      "Worked against the deeming, valuation and rate provisions together"
    ],
    terms: ["gift", "deemed sale", "fair market price", "two-year replacement rollover"]
  },
  "cgtdisposalofassets": {
    title: "Taxable Events and Disposals",
    summary: "The tax reaches a transaction, not ownership and not rising value.",
    objectives: [
      "The charge and the trigger, read with the provisions that extend both",
      "Starting from the paradigm case: an arm's-length cash sale, and what \"accrual\" means in it",
      "A gift of land, deemed a sale at fair market price"
    ],
    terms: ["non-sale events", "accrual", "deemed sale", "expropriation"]
  },
  "cgtenforcement": {
    title: "Enforcement and Recovery of Capital Gains Tax",
    summary: "A tax is only as good as the machinery that compels payment — and this Act borrows nearly all of it.",
    objectives: [
      "The Act works by cross-application; each imported provision confirmed against its source",
      "A cascade escalating from voluntary compliance to prosecution",
      "Late payment interest, and the transfer chokepoint that makes it bite"
    ],
    terms: ["chokepoint", "additional tax", "Registrar of Deeds", "forced recovery"]
  },
  "cgtexemptions": {
    title: "Exemptions from Capital Gains Tax",
    summary: "Not every disposal of a specified asset produces a liability.",
    objectives: [
      "The exemption provision and the paragraphs it lists",
      "Track the base cost — that is what separates an exemption from a rollover",
      "The retiring homeowner selling a principal private residence and shares together"
    ],
    terms: ["exemption", "specified asset", "rollover", "principal private residence"]
  },
  "cgtintermediaries": {
    title: "Registration and Role of Intermediaries in Zimbabwe Capital Gains Tax",
    summary: "Much of this tax is collected not from the seller but from the professionals holding the money.",
    objectives: [
      "The withholding Part, and the duties it places on each tier",
      "A follow-the-money rule, applied at successive points in the chain",
      "A homeowner selling through a conveyancer, and what the conveyancer must hold back"
    ],
    terms: ["conveyancer", "withholding", "cascade", "depositary"]
  },
  "cgtlegalframework": {
    title: "Legal Framework of Capital Gains Tax in Zimbabwe",
    summary: "A self-contained tax with its own statute, sitting alongside income tax rather than inside it.",
    objectives: [
      "The Act's skeleton, Part by Part — knowing it is how you find any rule quickly",
      "The funnel term by term, each stage narrowing proceeds toward a taxable gain",
      "The capital-revenue gateway in action on a long-held residential stand"
    ],
    terms: ["source-based", "general anti-avoidance rule", "gross capital amount", "of a capital nature"]
  },
  "cgtnonpermissibledeductions": {
    title: "CGT Non-Permissible Deductions",
    summary: "The other half of the deduction story: what the Act refuses to let you subtract.",
    objectives: [
      "The disallowing rules are scattered across two Acts; read together they form a pattern",
      "Six families of disallowed cost, each traceable to a specific provision",
      "Worked in the post-2019 regime, in USD"
    ],
    terms: ["improvements", "closed list", "prohibited", "double-dip"]
  },
  "cgtobjectionsandappeals": {
    title: "Dispute Resolution in Zimbabwe Capital Gains Tax",
    summary: "Disagreement is expected; the route for expressing it is not optional.",
    objectives: [
      "A short provision that imports the income tax dispute code wholesale",
      "A clock-driven pipeline: each stage with an entry condition, a limit and a forum",
      "A dated objection timeline from assessment through to the deadline"
    ],
    terms: ["objection", "appeal", "Fiscal Appeal Court", "grounds"]
  },
  "cgtpaymentandrecoveryoftax": {
    title: "Payment of Capital Gains Tax in Zimbabwe",
    summary: "How the money actually reaches the State, and what happens when it does not.",
    objectives: [
      "The payment deadline provision and the recovery powers behind it",
      "Two clocks run on the same sale, and they do not run for the same length",
      "Where the withholding exceeds the final tax, and the refund that follows"
    ],
    terms: ["depositary", "provisional", "creditable", "refund"]
  },
  "cgtpracticalapplications": {
    title: "Practical Capital Gains Tax Applications in Zimbabwe",
    summary: "The workbench: every component built earlier in the course, assembled and used.",
    objectives: [
      "A practical computation touches a small, fixed set of provisions. These are they",
      "One eight-step algorithm that solves every CGT problem, however it is dressed up",
      "Eleven scenarios, each run through the algorithm end to end"
    ],
    terms: ["specified asset", "acquisition date", "final tax", "rate regime"]
  },
  "cgtreturnsandassessments": {
    title: "CGT Returns and Assessments in Zimbabwe",
    summary: "Every tax turns on one practical question: how does the State find out at all?",
    objectives: [
      "The Act is deliberately economical — it incorporates the income tax code by reference",
      "One continuous lifecycle, with the return at its centre",
      "The dominant case: an individual selling a single immovable property"
    ],
    terms: ["borrowed", "transactional", "depositary", "Special CGT Return"]
  },
  "cgtsharessecurities": {
    title: "CGT and Capital Markets in Zimbabwe",
    summary: "The tax reaches only specified assets — and shares are one of the three classes.",
    objectives: [
      "Assembled from several provisions, each of which must be read in its own words",
      "Step one: is the instrument a marketable security, and is the seller a dealer?",
      "A listed-share investor, where the withholding is final and nothing more is due"
    ],
    terms: ["listed", "unlisted", "marketable security", "loan stock"]
  },
  "cgtspecialrules": {
    title: "Special Capital Gains Tax Transactions in Zimbabwe",
    summary: "Where the ordinary machinery would produce the wrong answer, the Act modifies it.",
    objectives: [
      "Each special rule is a modification, so the ordinary rule has to be in view first",
      "Three of the rules share an identical engine — learn it once",
      "The homeowner trading up, and what the election actually buys"
    ],
    terms: ["base cost", "election", "destruction", "fair market price"]
  },
  "cgtspecifiedassets": {
    title: "Specified Assets Subject to CGT",
    summary: "Not a general tax on gains — a narrow charge that bites only on a defined list.",
    objectives: [
      "The whole base of the tax is set by a single definition",
      "Limb by limb, starting with immovable property — the largest revenue source",
      "Sorting a mixed disposal on retirement: which items are even in scope"
    ],
    terms: ["immovable property", "outside CGT", "beneficial ownership", "marketable security"]
  },
  "cgtsuspensivesales": {
    title: "CGT Suspensive Sales",
    summary: "Most problems assume a clean instantaneous sale. These are the ones that are not.",
    objectives: [
      "Two provisions, each with its own structure and its own baseline",
      "Both begin by deeming the whole price to accrue — the spread is relief from that",
      "The gain isolated on the received portion, using the gain ratio"
    ],
    terms: ["suspensive", "instalment", "credit sale", "spreading"]
  },
  "cgtwth": {
    title: "Capital Gains Withholding Tax Mechanisms",
    summary: "Collecting the tax at the moment the asset changes hands, rather than waiting for a return.",
    objectives: [
      "The charging provision, and the rates that sit in the Finance Act",
      "Provisional or final — the single most important distinction in the lesson",
      "Listed shares where it is final, unlisted where it is not"
    ],
    terms: ["depositary", "final", "provisional", "listed"]
  },
  "customs-appeals": {
    title: "Customs Appeals — Internal Review, Objection to Commissioner, Fiscal Appeal Court",
    summary: "Every classification, valuation, seizure and fine is a decision — and every decision is challengeable.",
    objectives: [
      "No single appeal section — a cluster of instruments, each governing a different decision",
      "Hold the image of a staircase: each tier reached only from the one below it",
      "Uniform in law, very different in practice depending on who is appealing"
    ],
    terms: ["objection to the Commissioner-General", "judicial review", "time limit", "forfeiture"]
  },
  "customs-asycuda": {
    title: "ASYCUDA World — Filing Bills of Entry and Resolving Common Errors",
    summary: "One electronic gateway that every lawful consignment passes through.",
    objectives: [
      "Three layers of law sitting behind an electronic filing",
      "The system and its data model built from the ground up",
      "A universal obligation whose practical weight differs sharply by trader type"
    ],
    terms: ["bill of entry", "direct trader input", "digital signature", "Customs Procedure Code"]
  },
  "customs-audit-techniques": {
    title: "Audit Techniques — Post-Clearance Audit Methodology for Customs Officers",
    summary: "The previous module supplied the power. This one supplies the method.",
    objectives: [
      "Professional method exercised under statutory authority, and the limits that authority carries",
      "A toolkit organised around the audit cycle: select, plan, gather, conclude",
      "Sample design and reconstruction depth tuned to the size of the trader"
    ],
    terms: ["sampling", "reconstruction", "materiality", "sufficient and appropriate"]
  },
  "customs-bonded-warehouses": {
    title: "Bonded Warehouses & Deferred Clearances — Holding Goods Duty-Unpaid",
    summary: "Every earlier lesson assumed the importer wants the goods now. Sometimes they do not.",
    objectives: [
      "The warehousing Part, and the licensing conditions attaching to it",
      "What a bonded warehouse is, and the three species the Act recognises",
      "Largely irrelevant to travellers; central to distributors"
    ],
    terms: ["bonded warehouse", "warehousing port", "general bond", "State warehouse"]
  },
  "customs-border-control": {
    title: "Border Control — Entry Processing, IBM, and the ZIMRA Frontline",
    summary: "Before anything is classified or valued, it has to be lawfully brought in and reported.",
    objectives: [
      "Overwhelmingly a creature of the Act, supplemented by the regulations",
      "Each term defined on first use, tracing the machinery from frontier to entry",
      "Everyone crossing a frontier meets it; the documentary weight varies enormously"
    ],
    terms: ["report", "customs barriers", "uncustomed goods", "removal"]
  },
  "customs-containerisation": {
    title: "Containerisation — Seals, Container Release Orders, Demurrage",
    summary: "Modern customs does not clear loose cargo — it clears boxes.",
    objectives: [
      "A tight cluster of provisions on places, depots and seals",
      "Boxes, depots and seals, each term of art defined before use",
      "Most travellers never touch a container; most commercial importers touch nothing else"
    ],
    terms: ["Container Release Order", "seal", "container depot", "unpacking"]
  },
  "customs-controls": {
    title: "Customs Controls Framework — Channels, Inspection Levels and Your Compliance Profile",
    summary: "Prohibition and restriction are different things, and the customs response to each differs too.",
    objectives: [
      "The powers that let an officer stop, open and detain — and the limits on each",
      "What each channel actually means once a declaration has been routed to it",
      "Profiling at the border: what pushes a trader into a stricter channel"
    ],
    terms: ["channel", "release", "permit", "examination"]
  },
  "customs-deferred-clearances": {
    title: "Deferred Clearances — Bonds, Cash Deposits, RIB, RIT and the 10-Day Acquittal Cycle",
    summary: "Every procedure in which goods move while the duty on them stays unpaid.",
    objectives: [
      "A small set of Act provisions and a tight band of regulations",
      "Duty suspended by movement, secured by bond, extinguished by acquittal",
      "Private travellers rarely bond anything, but transit reaches them anyway"
    ],
    terms: ["bond", "transit", "acquittal", "suspended"]
  },
  "customs-diplomatic-ngo": {
    title: "Diplomatic & NGO Privileged Imports — Vienna Convention, MoU Rebates and the Disposal Rules",
    summary: "Consignments that enter wholly or partly free of duty — and why.",
    objectives: [
      "Four layers, from the Act through to the conventions above it",
      "The three privileged classes built from the ground up",
      "A narrow but high-profile set of importers, with heavy compliance demands"
    ],
    terms: ["rebate", "disposal", "Privileges and Immunities Act", "reciprocity"]
  },
  "customs-documentation": {
    title: "Documentation and Bills of Entry — Form 21 and the Six Core Documents",
    summary: "Nothing moves into the economy until it has been declared on paper.",
    objectives: [
      "The Act as the spine, with the regulations filling in the form",
      "The documentary universe of a clearance, dissected",
      "The documentary burden scales with the importer and the consignment"
    ],
    terms: ["bill of entry", "certificate of origin", "supporting documents", "declaration of value"]
  },
  "customs-duty-calculation": {
    title: "Calculation of Duty, Surtax & VAT — The Four-Step Build-Up",
    summary: "Everything in the chapter has been building toward one number.",
    objectives: [
      "Five layers of law, starting with the sections that create each charge",
      "A ten-step cascade, each step feeding the next",
      "The same cascade for everyone; the inputs and scrutiny differ sharply"
    ],
    terms: ["surtax", "fixed cascade", "customs value", "import VAT"]
  },
  "customs-ecommerce": {
    title: "E-commerce — Amazon, Alibaba, Shein and Cross-Border Online Shopping",
    summary: "Ordering from a foreign platform is importing, whatever it feels like.",
    objectives: [
      "No bespoke statute — the framework is assembled from general provisions",
      "Built so any online order can be reasoned through from first principles",
      "The ordinary buyer of a phone or clothes is the dominant case here"
    ],
    terms: ["courier", "de-minimis", "post office", "value-declaration form"]
  },
  "customs-export-drawback": {
    title: "Export Drawback of Duty — Recovering Duty on Inputs That Left as Exports",
    summary: "Duty correctly paid on entry, refunded when the goods leave again.",
    objectives: [
      "The charging provision and the neighbours that condition the refund",
      "The definition taken element by element",
      "The principal customs-side support for Zimbabwean export manufacturers"
    ],
    terms: ["refund", "Same State", "Industrial Drawback", "Regulations Procedure"]
  },
  "customs-exportation": {
    title: "Exportation of Goods — Documentation, CD1 and Export Bills of Entry",
    summary: "Everything so far followed goods in. This follows them out.",
    objectives: [
      "The export Part, and the charges that attach on the way out",
      "What \"export\" means in law, including the deemed attempt",
      "From a tourist with curios to a container railed to the Far East"
    ],
    terms: ["destination principle", "zero-rating", "export entry", "deemed attempt"]
  },
  "customs-fiscal-appeal": {
    title: "Fiscal Appeal Court — Lodging an Appeal, Time Limits and Procedure",
    summary: "The specialised, independent tribunal for tax and customs disputes.",
    objectives: [
      "Two statutes read together: the court's own Act and the customs one",
      "Built sub-concept by sub-concept, starting with what kind of body this is",
      "How the court reaches a traveller clearing personal effects"
    ],
    terms: ["clearing agent", "Zimbabwe Revenue Authority", "Special Court", "Mining Operations"]
  },
  "customs-form49-pcw": {
    title: "Form 49 & Personal Customs Warrant — Travellers' Allowances and Declarations",
    summary: "The simplified clearance route for travellers and small collections.",
    objectives: [
      "The entry obligation, and the provisions that permit a lighter form of it",
      "The baggage receipt and the warrant, each defined before use",
      "This is the daily core of work at a border post or airport"
    ],
    terms: ["prescribed amount", "motor vehicle", "clearing agent", "Mining Operations"]
  },
  "customs-green": {
    title: "Green Customs — CITES, Basel, Stockholm, Rotterdam and Montreal at the Border",
    summary: "The border has long been a revenue gate and a security gate. This is the third mandate.",
    objectives: [
      "A three-layer stack, from the Act up to the conventions",
      "Each control walked in depth, with every technical term defined on first use",
      "The controls fall very differently on different actors at the border"
    ],
    terms: ["clearing agent", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "customs-imports-air": {
    title: "Imports by Air — Airway Bills, Courier vs Cargo and Airport Clearance",
    summary: "One of five modes of entry, with arrival and timing rules of its own.",
    objectives: [
      "A chain of provisions governing aircraft, reporting and entry",
      "The commercial chain air cargo travels, and where customs attaches to it",
      "The trader who flies in with commercial goods in personal baggage"
    ],
    terms: ["clearing agent", "input tax", "registered operator", "Mining Operations"]
  },
  "customs-imports-post": {
    title: "Imports by Post — Postal Entry, Parcel Notices and the De Minimis",
    summary: "A distinct import stream with its own statutory plumbing.",
    objectives: [
      "A small, tightly connected set of postal provisions",
      "The regime built concept by concept, each term defined before use",
      "The documentary burden differs sharply between sender types"
    ],
    terms: ["clearing agent", "Customs Act", "capital goods", "period of assessment"]
  },
  "customs-imports-rail": {
    title: "Imports by Rail — NRZ Entry and the Rail Bond System",
    summary: "The mode the Act treats most distinctively, with rules found nowhere else.",
    objectives: [
      "The appointed-place and route provisions where all importation begins",
      "What counts as importation \"by rail\", and when the goods are legally here",
      "From passengers on cross-border services to bulk consignors"
    ],
    terms: ["Reserve Bank", "clearing agent", "Mining Operations", "Input Tax"]
  },
  "customs-integrity-ethics": {
    title: "Integrity & Ethics — The Anti-Corruption Framework, Gifts and Hospitality Rules",
    summary: "One of the most corruption-exposed functions in the whole revenue machine.",
    objectives: [
      "A layered framework of offence and conduct provisions",
      "What corruption is, and the specific forms it takes at a border",
      "Every actor in the chain is bound; the temptations differ by position"
    ],
    terms: ["clearing agent", "associate", "Mining Operations", "Input Tax"]
  },
  "customs-judicial-review": {
    title: "Judicial Review — When and How a Customs Decision Can Be Reviewed by the High Court",
    summary: "The High Court's power over the legality, fairness and rationality of a decision.",
    objectives: [
      "A framework that begins outside the customs Act altogether",
      "The cardinal distinction — appeal goes to the merits, review goes to the legality",
      "Each constituency meets review differently, because each meets decisions differently"
    ],
    terms: ["Zimbabwe Revenue Authority", "public authority", "clearing agent", "Mining Operations"]
  },
  "customs-mea": {
    title: "Multilateral Environmental Agreements — Basel, Rotterdam, Stockholm, Montreal and Minamata",
    summary: "Five environmental treaties, and the officer at the border who has to apply them.",
    objectives: [
      "The conventions, and the domestic provisions that enforce them",
      "Which goods are controlled, and what documentation releases them",
      "Environmental agreements reach into customs control at the border"
    ],
    terms: ["mining operations", "Input Tax", "Capital Goods", "Special Mining Lease"]
  },
  "customs-minerals-id": {
    title: "Minerals Identification — Spotting the Common Misdeclarations at the Border",
    summary: "Before anything else in trade terms, this is a mining country.",
    objectives: [
      "The export-control spine, and the mineral-specific instruments beside it",
      "Eleven physical properties, and why identification rests on them",
      "Identification runs continuously at the mineral export points"
    ],
    terms: ["Customs Act", "Reserve Bank", "clearing agent", "Mining Operations"]
  },
  "customs-motor-traffic": {
    title: "Motor Traffic — Vehicle Imports, Beitbridge Workflow and Registration",
    summary: "One vehicle followed from purchase abroad to registration here.",
    objectives: [
      "The statutory framework specific to motor imports",
      "How the duty on a vehicle is built up, component by component",
      "Clearance at Beitbridge, where most of these vehicles actually arrive"
    ],
    terms: ["motor vehicle", "registration number", "clearing agent", "Mining Operations"]
  },
  "customs-offences": {
    title: "Customs Offences & Penalties — Smuggling, Undervaluation and the Sanction Framework",
    summary: "Every rule taught so far needs a consequence attached to breaking it.",
    objectives: [
      "Almost entirely the Act's own penal provisions",
      "Five underlying concepts, starting with the anatomy of an offence",
      "Everyone is exposed; the typical offence differs by role"
    ],
    terms: ["prescribed rate", "clearing agent", "cash value", "Mining Operations"]
  },
  "customs-origin-preference": {
    title: "Origin and Preference — SADC, COMESA and AfCFTA in Practice",
    summary: "Alongside what the goods are and what they are worth: where they are from.",
    objectives: [
      "The domestic statute layered under the regional trade instruments",
      "Why origin is determined at all, then the methods for determining it",
      "Every trader meets origin; the documentary burden varies widely"
    ],
    terms: ["clearing agent", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "customs-pca": {
    title: "Preparing for a Post-Clearance Audit — What to Expect and How to Survive It",
    summary: "Verification after release, not at the border — because holding every consignment is impossible.",
    objectives: [
      "Three provisions carry the whole regime",
      "What the audit actually examines, once the goods are long gone",
      "The same power lands very differently on a large importer and a small one"
    ],
    terms: ["prescribed rate", "clearing agent", "affiliate", "capital goods"]
  },
  "customs-prohibited-restricted": {
    title: "Prohibited & Restricted Goods — What You Cannot Bring In",
    summary: "Some goods can be classified and valued perfectly and still not be allowed across.",
    objectives: [
      "Two gateway provisions, and the instruments that list the goods",
      "Prohibited against restricted — the single most examinable distinction here",
      "The traveller meets this regime more directly than any other"
    ],
    terms: ["customs Act", "clearing agent", "Mining Operations", "Input Tax"]
  },
  "customs-rebates": {
    title: "Rebates & Suspensions — Statutory, Commercial and Time-Limited Relief",
    summary: "Relief allowing specified goods in at less than the full charge.",
    objectives: [
      "The reliefs Part, and the conditions attaching to each",
      "Five reliefs that are constantly confused — telling them apart is the point",
      "The returning resident meets the most familiar rebate of all"
    ],
    terms: ["capital goods", "clearing agent", "Customs Act", "motor vehicle"]
  },
  "customs-refunds-bonds": {
    title: "Refunds, Remissions & Bonds — The Recovery and Security Framework",
    summary: "Duty correctly paid is final — but money does sometimes have to move back.",
    objectives: [
      "The architecture of the Part that carries all three mechanisms",
      "Each mechanism built from the ground up, term by term",
      "The returning resident who overpays at a border post"
    ],
    terms: ["clearing agent", "Customs Act", "capital goods", "Mining Operations"]
  },
  "customs-regional-ftas": {
    title: "SADC, COMESA & AfCFTA — Preferential Origin in Practice",
    summary: "Every preferential rate an importer claims comes from an agreement, not from the tariff.",
    objectives: [
      "No international instrument works here until domestic law lets it",
      "The life-cycle of a preference, from negotiation to the rate column",
      "From the cross-border shopper to the bulk regional importer"
    ],
    terms: ["Customs Act", "clearing agent", "capital goods", "Mining Operations"]
  },
  "customs-registration": {
    title: "Customs Registration and Licensing — BPN, Importer, Clearing Agent, Warehouse Keeper",
    summary: "Before goods are classified or valued, the people handling them must be known.",
    objectives: [
      "The governing architecture, statute first",
      "The identifying number that functions as the entry ticket",
      "The traveller needs nothing; the agent needs everything"
    ],
    terms: ["clearing agent", "prescribed amount", "Mining Operations", "Input Tax"]
  },
  "customs-report-writing": {
    title: "Customs Report Writing — Audit Responses, Tariff Disagreements and Letters of Objection",
    summary: "An officer's actions are only ever as strong as the document recording them.",
    objectives: [
      "A report's strength comes from applying the right provision to the right act",
      "What a report is — and what it is not",
      "The discipline is constant; what it is applied to varies"
    ],
    terms: ["clearing agent", "prescribed rate", "registration number", "cash value"]
  },
  "customs-returning-residents": {
    title: "Returning Residents Rebate — Section 124, Personal Effects and the One-Vehicle Rule",
    summary: "Clearing people rather than cargo — the routine most travellers actually meet.",
    objectives: [
      "A ladder from statute through regulations to published practice",
      "The traveller as importer, from first principles",
      "The everyday border crosser accounts for the overwhelming volume"
    ],
    terms: ["motor vehicle", "prescribed amount", "export processing zone", "child"]
  },
  "customs-risk-management": {
    title: "Risk Management & AEO — How ZIMRA Selects What to Inspect, and How to Earn Trusted-Trader Status",
    summary: "Nobody can examine every consignment, so the question is which ones.",
    objectives: [
      "Unusually, the doctrine here is largely international rather than statutory",
      "The doctrine built up, each concept defined on first use",
      "One framework producing very different experiences by trader"
    ],
    terms: ["clearing agent", "motor vehicle", "Mining Operations", "Input Tax"]
  },
  "customs-searches": {
    title: "Searches — Your Rights and Obligations During a Customs Search",
    summary: "Every rate, valuation and control depends on someone being able to look.",
    objectives: [
      "A cluster of provisions, each with its own trigger and safeguard",
      "Search against physical examination — the doctrinal distinction that comes first",
      "The power reaches everyone who crosses or trades across the border"
    ],
    terms: ["Mining Operations", "Input Tax", "Capital Goods", "Special Mining Lease"]
  },
  "customs-sezs": {
    title: "Free Trade Zones & SEZs — Sunway City, Victoria Falls and the SEZ Framework",
    summary: "A delimited piece of territory treated, for customs purposes, as outside it.",
    objectives: [
      "Four statutes working in concert, with the customs machinery at the centre",
      "The zone concept built up, term by term",
      "Eligibility is narrow, so the regime lands very unevenly"
    ],
    terms: ["Special Economic Zone", "Customs Act", "qualifying degree of export-orientation", "licensed investor"]
  },
  "customs-strategic-cbrn": {
    title: "Strategic Goods & Permits — What You Need Before Importing or Exporting Controlled Items",
    summary: "Control shifts from the fiscal frontier to the security one.",
    objectives: [
      "The law lives in two layers, and knowing which is which is the structural key",
      "A spectrum from munitions through dual-use to the catch-all",
      "Including the traveller who buys a radioactive curiosity as a souvenir"
    ],
    terms: ["Customs Act", "clearing agent", "Mining Operations", "Input Tax"]
  },
  "customs-tariff-classification": {
    title: "Tariff Classification — Reading the Customs & Excise Tariff Notice",
    summary: "Assigning every good a single code — and that code decides almost everything.",
    objectives: [
      "The Act as foundation, with the international nomenclature above it",
      "Why a harmonised system exists at all, then how its architecture works",
      "It sounds like filing. It is not"
    ],
    terms: ["clearing agent", "motor vehicle", "Mining Operations", "Input Tax"]
  },
  "customs-temporary-imports": {
    title: "Temporary Imports & ATA Carnets — Trade Fairs, Equipment and Returnable Packaging",
    summary: "Most of the system turns on the moment goods are entered. This is the exception.",
    objectives: [
      "A core enabling provision with a cluster of supports around it",
      "Built from foundations, every term of art defined on first use",
      "Everyone can use it; the compliance burden differs sharply"
    ],
    terms: ["clearing agent", "capital goods", "export processing zone", "Mining Operations"]
  },
  "customs-tfa-rkc": {
    title: "WTO Trade Facilitation Agreement & RKC — Single Window, Pre-Arrival Processing and the International Framework",
    summary: "The whole lesson in short: what the instruments promise and what local law delivers.",
    objectives: [
      "The conventions and how they are given local effect",
      "Single window and pre-arrival processing, and what each is meant to remove",
      "Facilitation as it is actually experienced by traders"
    ],
    terms: ["clearing agent", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "customs-valuation": {
    title: "Customs Valuation — The Six WTO Methods Applied to Zimbabwean Imports",
    summary: "Establishing the amount on which every ad valorem charge is calculated.",
    objectives: [
      "A tightly interlocking set of domestic provisions over an international agreement",
      "A sequential decision procedure — start at the first method and only move on when you must",
      "Scrutiny is calibrated to the trader, and the lesson says how"
    ],
    terms: ["Reserve Bank", "Customs Act", "clearing agent", "capital goods"]
  },
  "debtassessments": {
    title: "Tax Assessments and Their Role in Debt Collection in Zimbabwe",
    summary: "A debt cannot be collected until it has a number, and this is the instrument that supplies one.",
    objectives: [
      "The deemed assessment as the default instrument, and the others that displace it",
      "Declaratory, not constitutive — and the distinction decides who bears what",
      "Worked with an illustrative interest rate, clearly flagged as illustrative"
    ],
    terms: ["self-assessment return", "assessed loss", "charging Act", "registered operator"]
  },
  "debtattachment": {
    title: "Attachment and Sale of Property",
    summary: "What is left when demand letters and garnishee have both failed.",
    objectives: [
      "The governing Part walked clause by clause, with two earlier lessons kept to hand",
      "The operational sequence from judgment to sale, then the priority framework over the proceeds",
      "A salaried employee with an unregistered side consultancy"
    ],
    terms: ["Zimbabwe Revenue Authority", "trading stock", "registered operator", "prescribed rate"]
  },
  "debtbusinessclosure": {
    title: "Tax Debt and Business Closure",
    summary: "Closing a business — quietly or formally — does not close the tax position.",
    objectives: [
      "Every provision bearing on debt at closure, statute by statute",
      "Whatever the route out, the analysis reduces to three questions",
      "The rules read abstractly until priced — three scenarios, three taxpayer types"
    ],
    terms: ["registered operator", "open market value", "Zimbabwe Revenue Authority", "tax clearance certificate"]
  },
  "debtcasestudies": {
    title: "Practical Debt Management Case Studies",
    summary: "The application lesson: every component built earlier, used on facts that arrive in a mess.",
    objectives: [
      "No new provisions, only the working map the studies draw on",
      "The individual non-filer, and the bundle of displacement issues that follows",
      "Audit, suspension and settlement by agreement, worked through a corporate group"
    ],
    terms: ["affiliate", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "debtcivilrecovery": {
    title: "Civil Recovery Through Courts in Zimbabwean Tax Debt Management",
    summary: "Unpaid tax does not need a prosecution — it is a civil debt, suable like any other.",
    objectives: [
      "The court-recovery machinery mapped across both principal Acts",
      "Step zero is always the same: is the debt actually due and payable?",
      "Worked in USD for 2025 at the company rate"
    ],
    terms: ["Zimbabwe Revenue Authority", "near relative", "registered operator", "imported services"]
  },
  "debtclearance": {
    title: "Tax Clearance Certificates and Debt Status",
    summary: "One certificate, known everywhere by its form number, gating a great deal of commercial life.",
    objectives: [
      "An architecture spanning three statutes, taken provision by provision",
      "Who issues it, who needs it, and what \"up to date\" means in practice",
      "How the certificate plays out differently by taxpayer type, priced in USD"
    ],
    terms: ["tax clearance certificate", "statutory corporation", "registered operator", "mining location"]
  },
  "debtcollection": {
    title: "Debt Collection Strategies in Zimbabwe",
    summary: "The earlier lessons took each instrument alone. This one puts them in an order.",
    objectives: [
      "No Part is headed \"collection strategy\" — the arsenal is scattered and must be assembled",
      "Strip out the statute and a collection decision is an economic one",
      "Worked at the statutory interest rates, with the instrument fixing each one named"
    ],
    terms: ["tax clearance certificate", "charging Act", "Customs Act", "Reserve Bank"]
  },
  "debtcreation": {
    title: "Creation of Tax Debt in Zimbabwe",
    summary: "Not the demand letter, not the final notice, not even the assessment — the debt is born earlier.",
    objectives: [
      "The governing provisions in the order of the three moments",
      "Liability and exigibility — every debt lives two lives, and they start at different times",
      "A consultant with mixed income, worked for the 2025 year in USD"
    ],
    terms: ["taxable supply", "registered operator", "self-assessment return", "tax period"]
  },
  "debtdisputes": {
    title: "Tax Disputes and Debt Collection",
    summary: "The most consequential structural tension in local tax administration, set out plainly.",
    objectives: [
      "The two dispute codes side by side, provision against provision",
      "Everything begins at step zero — a valid assessment",
      "A consultant disputing an assessment, tracked against both clocks at once"
    ],
    terms: ["Special Court", "assessed loss", "mining operations", "Customs Act"]
  },
  "debtenforcement": {
    title: "Tax Debt Enforcement Powers",
    summary: "The enforcement stage: what the State may do once cooperation has run out.",
    objectives: [
      "The powers section by section, beginning with the keystone deemed-debt provision",
      "Rungs applied with increasing severity, not a menu to be picked from freely",
      "An executor's personal exposure where the estate pays the wrong creditors first"
    ],
    terms: ["tax clearance certificate", "charging Act", "Customs Act", "near relative"]
  },
  "debtengagement": {
    title: "Taxpayer Engagement and Compliance Management",
    summary: "Debt management runs on two tracks, and this is the one that does not involve force.",
    objectives: [
      "The instalment power first — the statutory basis for every arrangement that follows",
      "The engagement gradient: instruments arranged by the compliance posture they suit",
      "A landlord who never registered, and the route back into the system"
    ],
    terms: ["tax clearance certificate", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "debtethics": {
    title: "Ethics and Professional Conduct in Debt Management",
    summary: "The corner of practice where everyone handles other people's money under pressure.",
    objectives: [
      "A map by actor: each duty, its provision and its sanction",
      "Starting with the oldest duties of all — those of the revenue officer",
      "A registered accountant, a client, and rentals left off the return"
    ],
    terms: ["tax invoice", "tax period", "registered operator", "Farmer"]
  },
  "debtgarnishee": {
    title: "Garnishee Orders and Third-Party Collection",
    summary: "The most feared instrument in the arsenal, because it reaches past the debtor to whoever holds their money.",
    objectives: [
      "Two parallel appointment powers, one per Act, doing the same work",
      "Four conditions for a lawful garnishee, drawn from statute and case law together",
      "Worked in USD, the currency most of these debts are now denominated in"
    ],
    terms: ["charging Act", "Customs Act", "pension fund", "tax clearance certificate"]
  },
  "debtidentification": {
    title: "Tax Debt Identification and Classification in Zimbabwe",
    summary: "What actually counts as a tax debt — and it is broader than the tax itself.",
    objectives: [
      "The provisions in the order a debt comes into being: definition, charge, quantification",
      "Three legal moments that must be kept apart before anything else makes sense",
      "The consultant who filed on time and paid nothing"
    ],
    terms: ["Zimbabwe Revenue Authority", "self-assessment return", "tax period", "tax clearance certificate"]
  },
  "debtinsolvency": {
    title: "Tax Debt in Insolvency",
    summary: "Two bodies of law collide: one insists the State is paid, the other shares out what is left.",
    objectives: [
      "Every insolvency-facing provision, taken in logical rather than numerical order",
      "An insolvency primer first — the cast and the choreography before the tax rules",
      "Worked in USD for 2025 against the individual table"
    ],
    terms: ["trading stock", "assessed loss", "output tax", "input tax"]
  },
  "debtinterestpenalties": {
    title: "Interest and Penalties on Tax Debt",
    summary: "The figure on the assessment is rarely the figure that has to be paid.",
    objectives: [
      "The charging provisions for interest, taken tax head by tax head",
      "Dismantle the debt into four components before computing anything",
      "Worked at the confirmed statutory rates, with the instrument named"
    ],
    terms: ["output tax", "prescribed rate", "tax period", "charging Act"]
  },
  "debtintroduction": {
    title: "Introduction to Tax Debt Management in Zimbabwe",
    summary: "A system that calculates liability perfectly but cannot collect has achieved nothing.",
    objectives: [
      "Not one statute or one section — an architecture spanning several Acts",
      "The lifecycle model the whole course is built on, with every term defined",
      "The lifecycle stays abstract until it touches money, so here it does"
    ],
    terms: ["Charging Act", "Zimbabwe Revenue Authority", "tax clearance certificate", "specified asset"]
  },
  "debtpaymentliabilities": {
    title: "Payment of Tax Liabilities in Zimbabwe",
    summary: "The management stage: the point at which the money is actually supposed to move.",
    objectives: [
      "The master payment provision: day, place, manner and interest in one section",
      "A correct payment answers five questions simultaneously",
      "An employee whose tax is handled entirely by the employer"
    ],
    terms: ["registered operator", "tax period", "prescribed rate", "imported services"]
  },
  "debtpaymentplans": {
    title: "Payment Plans and Instalment Arrangements in Zimbabwe",
    summary: "The negotiated middle ground between paying in full and being enforced against.",
    objectives: [
      "A discretionary power, exercised on conditions — not a right the taxpayer can demand",
      "The moving parts of a plan, starting with an ascertained debt",
      "Instalments worked on a declining balance, with the rate flagged as assumed"
    ],
    terms: ["registered operator", "Charging Act", "Mining Operations", "Input Tax"]
  },
  "debtspecialsituations": {
    title: "Special Tax Debt Situations",
    summary: "The standard model assumes a living, solvent, present debtor. These are the cases where one is missing.",
    objectives: [
      "The representative catalogue, and the definitions that populate it",
      "Same duties, capped recovery, and a specific trigger for personal liability",
      "The executor's year, from date of death onward"
    ],
    terms: ["registered operator", "trust fund", "output tax", "input tax"]
  },
  "debttaxpayeraccount": {
    title: "Taxpayer Account Management",
    summary: "Every other lesson in this stream ends up as a number on one ledger. This is the ledger.",
    objectives: [
      "The phrase appears nowhere in the Acts — the account is the shadow of a set of rules",
      "One taxpayer, one ledger per currency — and the currency part matters",
      "Worked for the 2025 year at the company rate"
    ],
    terms: ["prescribed amount", "tax period", "Charging Act", "Reserve Bank"]
  },
  "debttechnology": {
    title: "Deep Research: Technology in Tax Debt Management",
    summary: "Debt management now happens inside software — and the software has statutory backing.",
    objectives: [
      "The information-technology Part, inserted specifically to give electronic acts legal effect",
      "The lifecycle mapped onto the platform, module by module",
      "The consultant who never opened her notifications, and what that cost"
    ],
    terms: ["registered operator", "fiscalised electronic register", "tax invoice", "output tax"]
  },
  "debttoolkit": {
    title: "Debt Management Practitioner Toolkit",
    summary: "Every component dismantled in this course, reassembled as a working method.",
    objectives: [
      "The practitioner's working library, grouped by function rather than by Act",
      "Seven phases, beginning with authority, scope and clean hands",
      "Three engagements run end to end, from intake to closure"
    ],
    terms: ["tax clearance certificate", "Customs Act", "Special Court", "tax period"]
  },
  "debtwriteoffs": {
    title: "Write-Offs and Remission of Tax Debt",
    summary: "The extinguishment end of the lifecycle — where a debt stops being pursued.",
    objectives: [
      "No single relief statute — the powers are dispersed across several Acts",
      "Each relief built from the ground up, with the mental model first",
      "Relief priced at each taxpayer scale, using the statutory interest rates"
    ],
    terms: ["prescribed rate", "output tax", "input tax", "taxable supply"]
  },
  "dispute-appeals": {
    title: "Appeals — Special Court & Fiscal Appeal Court",
    summary: "The second and decisive challenge, once the in-house process is exhausted.",
    objectives: [
      "The income tax appeal Part, then across to its VAT counterpart",
      "Five recurring terms fixed before anything is built on them",
      "Worked in USD, every line shown, figures illustrative"
    ],
    terms: ["Special Court", "prescribed rate", "Zimbabwe Revenue Authority", "Mining Operations"]
  },
  "dispute-assessments": {
    title: "Assessments — Original, Additional and Estimated",
    summary: "The formal act by which a liability is fixed in law.",
    objectives: [
      "The statute taken in the order the Part presents it",
      "The original assessment first — liability fixed for the first time",
      "The standard computation order, applied end to end"
    ],
    terms: ["assessed loss", "registered operator", "tax period", "self-assessment return"]
  },
  "dispute-audits-triggers": {
    title: "ZIMRA Audits & Investigations — Selection, Triggers and Powers",
    summary: "A self-assessment system needs a way of checking what was self-assessed.",
    objectives: [
      "The audit and investigation powers, built clause by clause",
      "What risk-based selection actually means — it is neither random nor universal",
      "In USD, the currency the relevant returns are rendered in"
    ],
    terms: ["Zimbabwe Revenue Authority", "Special Court", "mining operations", "self-assessment return"]
  },
  "dispute-objections": {
    title: "The Objection Process",
    summary: "The taxpayer's first formal, legally recognised challenge.",
    objectives: [
      "The income tax Part in its own order, then the VAT equivalent",
      "The anatomy of an objection, element by element — each one can defeat it",
      "Five scenarios in USD, arithmetic shown deliberately in full"
    ],
    terms: ["Special Court", "assessed loss", "mining operations", "registered operator"]
  },
  "dispute-vda-adr": {
    title: "Voluntary Disclosure, Amnesty and Alternative Dispute Resolution",
    summary: "The settlement side: routes that end a dispute without deciding it.",
    objectives: [
      "Assembled from provisions scattered across three Acts",
      "Four routes defined precisely, because in practice they are constantly confused",
      "The arithmetic is where the routes stop being interchangeable"
    ],
    terms: ["Special Court", "prescribed rate", "tax period", "Imported services"]
  },
  "interestcalculation": {
    title: "Calculation of Interest on Tax Debt",
    summary: "Compensation for the State being kept out of its money — not a punishment for anything.",
    objectives: [
      "The master provision for income tax, with the parallel rules for other heads",
      "One formula, and the variables that change between tax heads",
      "Worked in USD, with illustrative rates clearly flagged as such"
    ],
    terms: ["prescribed amount", "prescribed rate", "Mining Operations", "Input Tax"]
  },
  "introductiontocapitalgains": {
    title: "Foundations of Capital Gains Tax in Zimbabwe",
    summary: "The tax that applies when a person sells, or is treated as selling, a specified asset.",
    objectives: [
      "Almost everything sits in two Acts read together, with ZIMRA guidance behind them",
      "The whole tax reduces to one funnel from proceeds to gain to rate",
      "A post-2019 residential property, taxed on the gain rather than the gross"
    ],
    terms: ["specified asset", "marketable security", "trading stock", "Special Court"]
  },
  "inttax-dtas": {
    title: "Double Tax Agreements & Treaty Relief",
    summary: "A bilateral treaty stopping the same income being taxed twice.",
    objectives: [
      "How a treaty acquires domestic force at all",
      "Three allocation patterns, and every distributive article uses one of them",
      "Worked on the Zimbabwe–South Africa rates, domestic rates illustrative"
    ],
    terms: ["Mining Operations", "Input Tax", "Capital Goods", "Special Mining Lease"]
  },
  "inttax-residence-source-pe": {
    title: "Residence, Source & Permanent Establishment",
    summary: "Two questions decide whether Zimbabwe may tax at all.",
    objectives: [
      "The domestic source and residence rules, before any treaty is reached",
      "Source as the originating cause — a common-law idea the statute assumes",
      "Illustrative, structured on the Zimbabwe–South Africa agreement"
    ],
    terms: ["Mining Operations", "Input Tax", "Capital Goods", "Special Mining Lease"]
  },
  "itcadministration": {
    title: "Administration of Income Tax",
    summary: "The substantive law says what is taxed; this is the machinery that turns that into collected revenue.",
    objectives: [
      "The administrative provisions are scattered by function, not gathered in one Part",
      "Five phases, each with a triggering event, a governing provision and an output",
      "The same machinery, but very different touch-points depending on the taxpayer's size and form"
    ],
    terms: ["Zimbabwe Revenue Authority", "tax clearance certificate", "pension fund", "self-assessment return"]
  },
  "itccalculation": {
    title: "Calculation of Income Tax and Tax Credits",
    summary: "The capstone: every earlier building block assembled into an actual tax bill.",
    objectives: [
      "The charge, the calculation mandate, and the annual Act that supplies the rates",
      "One ordered ten-step sequence, used for every taxpayer from employee to company",
      "Full computations for the year of assessment 2025, employment and trade side by side"
    ],
    terms: ["charging Act", "assessed loss", "special mining lease", "self-assessment return"]
  },
  "itccapitalallowances": {
    title: "Capital Allowances under the Fourth Schedule",
    summary: "The structured relief for money spent on assets that earn income over several years.",
    objectives: [
      "The enabling provision and the Schedule that carries the detail",
      "Four questions answered in sequence — the Schedule is built to be read in that order",
      "Worked at the year of assessment 2025 rates across taxpayer types"
    ],
    terms: ["charging Act", "licensed investor", "motor vehicle", "self-assessment return"]
  },
  "itccapitalvsrevenue": {
    title: "Capital vs Revenue Receipts",
    summary: "The most litigated line in the Act, and the one with the most money resting on it.",
    objectives: [
      "The pivot sits in the gross income definition itself, in the words excluding capital",
      "Before classifying anything, confirm it is an \"amount\" at all",
      "An investment stand realised, and the point at which the receipt leaves income tax for CGT"
    ],
    terms: ["Special Court", "trading stock", "specified asset", "marketable security"]
  },
  "itccorporate": {
    title: "Corporate Income Tax in Zimbabwe",
    summary: "The company is taxed as a person in its own right — the charge does not fall on its shareholders.",
    objectives: [
      "Assembled from several statutes — the charge, the definitions, and the annual rates",
      "The corporate position built step by step, against one guiding equation",
      "Worked USD computations at the year of assessment 2025 rates"
    ],
    terms: ["Zimbabwe Revenue Authority", "assessed loss", "mining operations", "special mining lease"]
  },
  "itcdeductions": {
    title: "Allowable Deductions and General Formula",
    summary: "The third stage of the funnel, and the general formula that governs it.",
    objectives: [
      "The opening words of the gateway, and the provisos that ring-fence what passes",
      "What \"expenditure and losses\" actually covers — a voluntary outlay is only half of it",
      "The employee who pays her own professional costs and still cannot deduct them"
    ],
    terms: ["assessed loss", "mining operations", "private business corporation", "trading stock"]
  },
  "itcdigitaltax": {
    title: "Digital Tax Administration Systems in Zimbabwe (ZIMRA TaRMS)",
    summary: "Twentieth-century income tax assumed physical presence. The digital economy removed it.",
    objectives: [
      "The deemed-source rules that reach revenue earned from Zimbabwean customers by suppliers who are not here",
      "One payment to an offshore platform can trigger three separate charges — keep them apart",
      "Worked at the confirmed rates and the US$500,000 threshold"
    ],
    terms: ["electronic commerce operator", "charging Act", "assessed loss", "imported services"]
  },
  "itcdta": {
    title: "Double Taxation Agreements (DTAs)",
    summary: "The same income taxed by the source state and again by the residence state — and what the law does about it.",
    objectives: [
      "Not one section but three concentric rings, starting with the domestic relief",
      "Four ideas that between them explain how relief actually operates",
      "Worked Zimbabwean scenarios in USD for the 2025 year of assessment"
    ],
    terms: ["Special Court", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "itcemploymenttax": {
    title: "Taxation of Employment Income and PAYE",
    summary: "For most taxpayers this is not an annual calculation — it is deducted before the money is ever received.",
    objectives: [
      "Four layers of law working together, from the charge through to the withholding machinery",
      "The whole life of an employment payment, from taxability through to remittance",
      "Computed on the 2025 USD tables, with the AIDS levy added on the income tax"
    ],
    terms: ["Zimbabwe Revenue Authority", "charging Act", "pension fund", "motor vehicle"]
  },
  "itcexemptincome": {
    title: "Exempt Income under Zimbabwean Tax Law",
    summary: "An amount can clear the gross income gate and still escape tax — this is how.",
    objectives: [
      "A short operative provision pointing at a long Schedule that does the real work",
      "Exemption, exclusion and deduction all reduce tax — and are constantly confused",
      "A bonus and a retrenchment package, and the paragraphs that cover each"
    ],
    terms: ["Reserve Bank", "Zimbabwe Revenue Authority", "assessed loss", "motor vehicle"]
  },
  "itcfarming": {
    title: "Taxation of Farmers in Zimbabwe",
    summary: "One of the few trades with its own self-contained code of special provisions.",
    objectives: [
      "It starts with a gateway question: who counts as a farmer at all?",
      "An ordinary trade computation, with a farming overlay laid on top of it",
      "A communal cattle and maize farmer, worked through as a sole trader"
    ],
    terms: ["farmer", "trading stock", "Farm land", "specified asset"]
  },
  "itcfringebenefits": {
    title: "Fringe Benefits Tax",
    summary: "Zimbabwe has no free-standing Fringe Benefits Tax — which is precisely why this needs explaining.",
    objectives: [
      "One paragraph of the gross income definition carries the whole charge",
      "Four questions, asked in order — every fringe-benefit problem yields to them",
      "Worked on the 2025 USD individual PAYE framework, benefit by benefit"
    ],
    terms: ["motor vehicle", "SOFR", "child", "associate"]
  },
  "itcgrossincome": {
    title: "Gross Income Definition and Case Law",
    summary: "Every computation in the Act begins in the same place, and nothing is taxable until it passes through here.",
    objectives: [
      "The controlling provision and the neighbours that qualify it",
      "The general definition dismantled into its building blocks, term by term",
      "Building the actual figure for a real taxpayer, then carrying it down the funnel"
    ],
    terms: ["charging Act", "specified asset", "pension fund", "trade mark"]
  },
  "itclevies": {
    title: "Other Income-Based Levies (IMTT, Carbon Tax, etc.)",
    summary: "Beyond the headline charge sits a family of levies most businesses meet more often than income tax itself.",
    objectives: [
      "Three interlocking pieces per levy: a charging section, a Schedule, and a rate in the Finance Act",
      "The transactions tax in depth, because it is the one a business meets daily",
      "Worked USD computations from a salaried professional upward"
    ],
    terms: ["charging Act", "Trust Fund", "Reserve Bank", "motor vehicle"]
  },
  "itcmining": {
    title: "Taxation of Mining Operations in Zimbabwe",
    summary: "A self-contained regime that displaces much of the ordinary machinery for one industry.",
    objectives: [
      "A gateway provision in three subparagraphs, opening onto a Schedule of its own",
      "The same funnel as any taxpayer, with mining substitutions at specific points",
      "Worked at the 2025 mining company rate, with the AIDS levy on top"
    ],
    terms: ["mining operations", "special mining lease", "mining location", "recoupment from capital expenditure"]
  },
  "itcobjections": {
    title: "Objections and Appeals under Zimbabwean Income Tax",
    summary: "An assessment is not the end of the conversation — but what follows is rigidly prescribed.",
    objectives: [
      "The dispute Part and the two Schedules that carry its procedure",
      "Three concentric gates: what can be attacked, by whom, and within what time",
      "A sole trader's disputed deduction, followed from self-assessment to appeal"
    ],
    terms: ["Special Court", "assessed loss", "mining operations", "self-assessment return"]
  },
  "itcpartnerships": {
    title: "Taxation of Partnerships in Zimbabwe",
    summary: "A vehicle that carries on business but is never itself the taxpayer.",
    objectives: [
      "The transparency rules are scattered rather than collected, so the architecture has to be assembled",
      "The Act never defines \"partnership\" — the common law supplies the essentials",
      "Worked for the 2025 year of assessment at the confirmed individual and company rates"
    ],
    terms: ["registered operator", "private business corporation", "pension fund", "associate"]
  },
  "itcprohibited": {
    title: "Prohibited Deductions under Section 16",
    summary: "Expenditure can be genuine, commercial and properly incurred — and still be disallowed.",
    objectives: [
      "To read a list of prohibitions you must first see the gate they qualify",
      "Each paragraph in turn: what it disallows, why the policy holds, and how it is applied",
      "The prohibitions bite differently by taxpayer type, worked in USD for the 2025 year"
    ],
    terms: ["motor vehicle", "pension fund", "connected persons", "trading stock"]
  },
  "itcrecovery": {
    title: "Tax Recovery and Collection Procedures",
    summary: "An assessed tax that cannot be collected is just a number on paper.",
    objectives: [
      "The collection Part mapped section by section, each with its function",
      "A corporate taxpayer's year traced from first instalment to final settlement",
      "The consultant without a tax clearance certificate, and what it costs him"
    ],
    terms: ["near relative", "tax clearance certificate", "registered operator", "Charging Act"]
  },
  "itcrepresentativetaxpayers": {
    title: "Representative Taxpayers",
    summary: "Tax is charged on persons, but a person cannot always deal with the Commissioner directly.",
    objectives: [
      "The representation Part mapped, provision by provision",
      "Seven categories, taken one at a time, each with its own trigger",
      "A Harare landlord dies mid-year — what his executor inherits along with the estate"
    ],
    terms: ["tax clearance certificate", "minor child", "self-assessment return", "Customs Act"]
  },
  "itcretkeep": {
    title: "Returns and Record Keeping Compliance",
    summary: "Two pillars of compliance that come before any assessment can be raised at all.",
    objectives: [
      "The returns Part, with the instruments that amend and rate it",
      "Two filing models coexist — and which one applies is not the taxpayer's choice",
      "The pure PAYE employee who files nothing, and the point at which that stops being true"
    ],
    terms: ["self-assessment return", "tax clearance certificate", "income from trade and investment", "minor child"]
  },
  "itcspecificdeductions": {
    title: "Specific Allowable Deductions (Section 15(2))",
    summary: "The general formula is only the first paragraph — the rest of the subsection is a list of named deductions.",
    objectives: [
      "The chapeau and the \"save as is otherwise expressly provided\" relationship that governs the list",
      "Each paragraph in the Act's own order: what it deducts, on what conditions, within what limits",
      "The paragraphs reach different taxpayer groups very differently, worked for the 2025 year"
    ],
    terms: ["special mining lease", "tax invoice", "pension fund", "registered operator"]
  },
  "itcspecificinclusions": {
    title: "Specific Inclusions in Gross Income",
    summary: "The definition has two halves — and the second one puts certain amounts beyond argument.",
    objectives: [
      "The paragraphs as they stand in the 27 May 2025 consolidation",
      "The override mechanism: how an inclusion paragraph defeats the capital exclusion",
      "A retrenchment package, and the paragraph that catches it"
    ],
    terms: ["trading stock", "petroleum operations", "special mining lease operations", "pension fund"]
  },
  "itctaxindividuals": {
    title: "Taxation of Individuals in Zimbabwe",
    summary: "Where the system begins and ends — companies and trusts are ultimately owned by natural persons.",
    objectives: [
      "The same chain as any taxpayer, but with the annual table doing more of the work",
      "One person's full computation, with each idea defined before it is used",
      "Worked on the 2025 USD annual table, with the AIDS levy applied after credits"
    ],
    terms: ["minor child", "charging Act", "pension fund", "associate"]
  },
  "itctransferpricing": {
    title: "Transfer Pricing and Anti-Avoidance",
    summary: "The Act's immune system: taxpayers may arrange their affairs, but not without limit.",
    objectives: [
      "A layered code, from the residual catch-all rule down to the targeted provisions",
      "The arm's-length principle as a single counterfactual question",
      "Income splitting through a family company, and how it is reconstructed"
    ],
    terms: ["associate", "near relative", "Mining Operations", "Input Tax"]
  },
  "itctrustsestates": {
    title: "Taxation of Trusts and Deceased Estates",
    summary: "Two related but distinct creatures — one an arrangement, the other a stage in winding up a life.",
    objectives: [
      "It begins in the definitions, because who counts as the taxpayer is the whole question",
      "The conduit principle built from the ground up, starting with rent inside a trust",
      "Worked in USD for the 2025 year at the trust rate, with the AIDS levy"
    ],
    terms: ["beneficiary with a vested right", "trust instrument", "Mining Operations", "Input Tax"]
  },
  "itcwithholding": {
    title: "Withholding Taxes (Residents and Non-Residents)",
    summary: "Tax taken at the moment money moves, by making the payer deduct before paying over.",
    objectives: [
      "Charging section, Schedule and Finance Act rate — the same three-part structure each time",
      "Each withholding charge in turn: what it taxes, on whom, and when it accrues",
      "Computed in USD for the 2025 year across resident and non-resident recipients"
    ],
    terms: ["Zimbabwe Revenue Authority", "special mining lease", "tax clearance certificate", "charging Act"]
  },
  "itczimraprocedures": {
    title: "Tax Administration, Returns and Appeals",
    summary: "Every figure ZIMRA collects rests, in law, on an assessment.",
    objectives: [
      "The returns and assessments Part, read with the instruments that support it",
      "Two routes to a first assessment, and every year ends on one of them",
      "The landlord who does not declare, and the estimated assessment that follows"
    ],
    terms: ["charging Act", "assessed loss", "self-assessment return", "child"]
  },
  "mining-capital-redemption": {
    title: "Capital Redemption Allowances and Unredeemed Capital",
    summary: "The most capital-hungry business there is, and the relief built around that fact.",
    objectives: [
      "The gateway provision that substitutes a mining code for the ordinary one",
      "What counts as capital expenditure for a mine, and what fills the pool",
      "Several small varied computations rather than one large one"
    ],
    terms: ["mining operations", "income derived from mining operations", "mining location", "recoupment from capital expenditure"]
  },
  "mining-fiscal-regime": {
    title: "The Zimbabwe Mining Fiscal Regime",
    summary: "A dedicated regime sitting apart from the ordinary trade rules.",
    objectives: [
      "Three primary statutes and a handful of supporting instruments",
      "Two distinct charges on a producing mine — conflating them is the first error",
      "Round figures used deliberately, to expose the mechanics"
    ],
    terms: ["Charging Act", "mining operations", "special mining lease", "Income derived from mining operations"]
  },
  "mining-royalties": {
    title: "Mining Royalties by Mineral",
    summary: "Not a tax on profit — the price charged for the nation's mineral.",
    objectives: [
      "Four stacked layers, starting with the imposition",
      "Four questions answered in order, beginning with whether there is a disposal",
      "Illustrative USD, every line shown"
    ],
    terms: ["mining location", "Charging Act", "Reserve Bank", "special mining lease"]
  },
  "mining-special-lease-apt": {
    title: "The Special Mining Lease and Additional Profits Tax",
    summary: "Two parallel income tax regimes run for mining, and this is the second one.",
    objectives: [
      "The intersection of three statutes, all of which must be held together",
      "What counts as special lease operations, and why the boundary matters",
      "In USD, consistent with the currency election"
    ],
    terms: ["charging Act", "special mining lease", "special mining lease agreement", "assessed loss"]
  },
  "ratesofcapitalgains": {
    title: "Calculation of Capital Gains Tax",
    summary: "The rate is the moment a gain becomes a tax. Everything else merely produces the figure.",
    objectives: [
      "Charge and calculation-by-reference, pointing outward to the annual Act",
      "Two rates on two different bases — the defining feature of the Zimbabwean charge",
      "Worked against the rate and currency provisions, with figures flagged as illustrative"
    ],
    terms: ["charging Act", "specified asset", "marketable security", "Mining Operations"]
  },
  "saleofprincipalprivateresidenceppr": {
    title: "CGT and Property Transactions in Zimbabwe",
    summary: "The family home is immovable property, and therefore squarely inside the charge.",
    objectives: [
      "The definitional provision first, because the reliefs turn on what counts as a residence",
      "Two reliefs, one asset — and the master distinction between forgiving and deferring",
      "An owner over 55 selling outright, and what the exemption is worth"
    ],
    terms: ["specified asset", "marriage", "marketable security", "Mining Operations"]
  },
  "tarmsagentlicence": {
    title: "Tax Agent Licence Management",
    summary: "Becoming an agent is one thing. Staying one is another.",
    objectives: [
      "Start with what the Acts do not say, then the provision that governs",
      "Three credentials practitioners juggle, and the question each answers",
      "A sole practitioner's renewal calendar across a year"
    ],
    terms: ["tax clearance certificate", "mining location", "Mining Operations", "Input Tax"]
  },
  "tarmsamendcurrent": {
    title: "Amending Current-Period Submitted Returns",
    summary: "Submission is the legal event — so what happens when the figures were wrong?",
    objectives: [
      "What hardens a return, and the point after which correction changes character",
      "Three correction lanes, and which one you are in is not your choice",
      "An SME catching its own error inside the window"
    ],
    terms: ["assessed loss", "output tax", "input tax", "Mining Operations"]
  },
  "tarmsassessmentnotices": {
    title: "Assessment Notices and Reconciliation",
    summary: "The formal determination of what is owed, and the record that proves it issued.",
    objectives: [
      "The assessment and notice provisions, taken in order",
      "A taxonomy of the assessments you will actually meet in the portal",
      "The non-filer who receives an estimated assessment instead"
    ],
    terms: ["tax period", "assessed loss", "self-assessment return", "imported services"]
  },
  "tarmsassignagent": {
    title: "Assigning and Removing Tax Agents",
    summary: "Completing the agency arc: who may act, and how the system knows.",
    objectives: [
      "The authority requirement, and what \"duly authorised\" has to mean",
      "Two appointment channels, with different consequences",
      "An SME handing its compliance to a firm"
    ],
    terms: ["Special Court", "self-assessment return", "registered operator", "Mining Operations"]
  },
  "tarmsaudit": {
    title: "Audit Management — Voluntary Disclosure (VDA01)",
    summary: "The structured re-examination that self-assessment makes necessary.",
    objectives: [
      "An audit is only as lawful as the power exercised at each step",
      "Six stages, each with its own legal basis",
      "Most employees never see one — and why that is not reassurance"
    ],
    terms: ["tax invoice", "output tax", "registered operator", "input tax"]
  },
  "tarmsauditnotices": {
    title: "Audit Assessment Notices",
    summary: "How the taxpayer learns that verification has begun.",
    objectives: [
      "The information-gathering arsenal, section by section",
      "Three portal locations, each mapped back to a legal power",
      "A records request that became an estimated assessment"
    ],
    terms: ["imported services", "registered operator", "tax period", "input tax"]
  },
  "tarmsautoclearance": {
    title: "Automatic Tax Clearance Generation",
    summary: "The single largest practical change the platform made for a compliant taxpayer.",
    objectives: [
      "No provision says \"automatic\" — so what is the automation doing?",
      "The application flow, step by step",
      "The consultant's October ritual, and why October matters"
    ],
    terms: ["Tax Clearance Certificate", "registration number", "Mining Operations", "Input Tax"]
  },
  "tarmsbackfile": {
    title: "Filing Past Returns and Back-Filing",
    summary: "Amendment fixes returns that exist. This deals with the ones that never did.",
    objectives: [
      "The furnishing duties whose breach back-filing is curing",
      "Start with an inventory — build the gap register before touching anything",
      "A dormant company facing twelve nil periods"
    ],
    terms: ["self-assessment return", "assessed loss", "Mining Operations", "Input Tax"]
  },
  "tarmsbalance": {
    title: "Balance Lookup",
    summary: "The previous lesson taught the mechanics. This teaches what the number means.",
    objectives: [
      "What creates the number in the first place — assessments, including your own",
      "Four reading surfaces, each with an accounting analogue",
      "The landlord who paid the principal and stayed non-compliant anyway"
    ],
    terms: ["self-assessment return", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "tarmscase": {
    title: "Case Management — Objections, Appeals, and Schemes",
    summary: "The module where a disagreement becomes a formal dispute.",
    objectives: [
      "The button is a thin skin over a substantial statutory process",
      "The law mapped onto the screens, one to one",
      "A sole trader taking an assessment to objection"
    ],
    terms: ["Special Court", "assessed loss", "mining operations", "prescribed rate"]
  },
  "tarmscertificates": {
    title: "Downloading TIN and VAT Certificates",
    summary: "Where the certificates that prove standing are issued and stored.",
    objectives: [
      "The withholding that follows when no certificate is held",
      "Two pages: the archive, and the application",
      "A sole-trader electrician whose contracts depend on it"
    ],
    terms: ["Tax Clearance Certificate", "tax period", "registration number", "Mining Operations"]
  },
  "tarmschangebank": {
    title: "Changing the Single Account Bank",
    summary: "A record that looks administrative and is not.",
    objectives: [
      "The honest position: the statutory hooks here are thin, and the lesson says so",
      "Where the record lives, and what depends on it",
      "A refund chasing an account that was closed months ago"
    ],
    terms: ["Registered operator", "tax period", "prescribed amount", "Mining Operations"]
  },
  "tarmseagreement": {
    title: "E-Agreement Filings",
    summary: "The third family of instruments a taxpayer lodges, after returns and payments.",
    objectives: [
      "Two layers: the platform that permits it, and the law that gives it effect",
      "Where the page sits, and what \"manage\" is really doing",
      "An SME instalment agreement, priced out"
    ],
    terms: ["Zimbabwe Revenue Authority", "assessed loss", "Mining Operations", "Input Tax"]
  },
  "tarmsebanking": {
    title: "E-Banking and Payment History",
    summary: "The previous lesson taught paying. This dissects the channel it travels down.",
    objectives: [
      "The confirmed procedural layer, and what the guide actually establishes",
      "Four parties, three hops — name them before tracing the money",
      "A consultant choosing between channels, and what turns on the choice"
    ],
    terms: ["revenue Act", "Zimbabwe Revenue Authority", "Reserve Bank", "repealed Act"]
  },
  "tarmsemployees": {
    title: "Employee Management — Employees and Earnings",
    summary: "The procedural heart of the employer's obligation, upstream of the return.",
    objectives: [
      "Not a free-standing Act — a Schedule, and everything follows from it",
      "Building and maintaining the register that everything else derives from",
      "A household employer with two staff and no payroll department"
    ],
    terms: ["Mining Operations", "Input Tax", "Capital Goods", "Special Mining Lease"]
  },
  "tarmsfirsttimereg": {
    title: "Applying for First-Time Taxpayer Registration",
    summary: "The application that turns a person into a taxpayer with a record and a number.",
    objectives: [
      "Who must register, and the Part inserted to say so",
      "What the application actually creates: number, type, profile, revenue heads",
      "The employee whose side business quietly makes her a trader"
    ],
    terms: ["pension fund", "registered operator", "output tax", "Mining Operations"]
  },
  "tarmsintroduction": {
    title: "Introduction to TaRMS and the Self-Service Portal",
    summary: "The system every other lesson in this module runs through.",
    objectives: [
      "The portal has no charging provisions — every screen exists to serve one",
      "User and taxpayer are different things, and the portal is built on that",
      "Who actually uses which part, from employee to large corporate"
    ],
    terms: ["Zimbabwe Revenue Authority", "self-assessment return", "tax period", "tax clearance certificate"]
  },
  "tarmsinvoices": {
    title: "Invoice Management — Invoices and Diplomatic / DP Invoices",
    summary: "Three things beginners keep separate, which the system treats as one.",
    objectives: [
      "Fiscalisation is not in one tidy section — it is woven through several",
      "Three layers that must agree, or the document is not what it claims",
      "The micro-trader below the registration threshold, and what still applies"
    ],
    terms: ["tax invoice", "registered operator", "taxable supply", "fiscalised electronic register"]
  },
  "tarmslogin": {
    title: "Logging In, Navigating the Dashboard, and Switching TINs",
    summary: "The module that stands between a taxpayer and every deadline they must meet.",
    objectives: [
      "Login mechanics are design, not statute — but the design choices carry legal weight",
      "What you need before you can log in at all",
      "The occasional filer against the daily user"
    ],
    terms: ["self-assessment return", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "tarmsmanualclearance": {
    title: "Manual Tax Clearance Application",
    summary: "Every automated gate needs a side door. This is that door.",
    objectives: [
      "No statutory manual route exists — so what authorises this one?",
      "The form itself, section by section",
      "A trader with an objected assessment blocking the automatic check"
    ],
    terms: ["registration number", "Tax Clearance Certificate", "Mining Operations", "Input Tax"]
  },
  "tarmsmessaging": {
    title: "E-Messaging — Communicating with ZIMRA Officers",
    summary: "Every interaction leaves a message, and the messages have legal weight.",
    objectives: [
      "The screens are administrative; their authority is not",
      "Two modules doing two different jobs, constantly confused",
      "A sole trader who missed a notice because she was watching the wrong page"
    ],
    terms: ["Zimbabwe Revenue Authority", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "tarmsnewpayment": {
    title: "New Payment Workflow",
    summary: "The act every other lesson has been leading up to.",
    objectives: [
      "When tax is due, where it is paid, and in what",
      "Three channels by which money actually reaches the authority",
      "A consultant's quarterly payment, worked through"
    ],
    terms: ["revenue Act", "fixed date", "tax period", "Zimbabwe Revenue Authority"]
  },
  "tarmsoldperiod": {
    title: "Old Period Documents",
    summary: "Every taxpayer arrives on the platform carrying history.",
    objectives: [
      "Neither Act deals with \"old periods\" as such — so the case is built from elsewhere",
      "Three lanes of historical work, and which lesson owns each",
      "A landlord whose refund right is quietly expiring"
    ],
    terms: ["registered operator", "Customs Act", "imported services", "tax period"]
  },
  "tarmspassword": {
    title: "Password Management",
    summary: "The full credential life-cycle of a portal account, creation through lock-out.",
    objectives: [
      "There is no Password Act — so where does the legal weight come from?",
      "Four credential events, because the portal treats them as four",
      "The occasional filer who logs in twice a year and has forgotten everything"
    ],
    terms: ["self-assessment return", "tax period", "tax clearance certificate", "Mining Operations"]
  },
  "tarmspayereturn": {
    title: "PAYE Return Submission",
    summary: "The first return-type deep dive: the monthly employer remittance.",
    objectives: [
      "The Schedule that carries the whole scheme, and the sections framing it",
      "The form is two parts on one page — and both are routinely mis-completed",
      "The household employer who does not know they are an employer"
    ],
    terms: ["motor vehicle", "Trust Fund", "prescribed rate", "tax period"]
  },
  "tarmspayeworkflow": {
    title: "End-to-End PAYE Compliance Workflow",
    summary: "The employment-tax counterpart to the VAT capstone.",
    objectives: [
      "Every step in the cycle is commanded by the Schedule",
      "The cycle run once, in the order it is actually lived",
      "A manufacturing SME's payroll worked end to end"
    ],
    terms: ["registered operator", "motor vehicle", "tax period", "Mining Operations"]
  },
  "tarmspitfalls": {
    title: "Common Pitfalls and ZIMRA Audit Triggers in TaRMS",
    summary: "The diagnostic capstone: what actually goes wrong, and what it costs.",
    objectives: [
      "No pitfall here is merely bad practice — each breaches or exposes a provision",
      "Grouped by where they arise, starting with identity and registration",
      "A sole trader accumulating several of them at once"
    ],
    terms: ["tax period", "imported services", "input tax", "tax invoice"]
  },
  "tarmsprofile": {
    title: "Anatomy of the Taxpayer Profile",
    summary: "The record that defines who the taxpayer is, as the system sees them.",
    objectives: [
      "The registration backbone the profile gives effect to",
      "What the profile aggregates, field by field",
      "A consultant registered for more heads than she realises"
    ],
    terms: ["registered operator", "pension fund", "Mining Operations", "Input Tax"]
  },
  "tarmsrefund": {
    title: "Refund Management — Refund Applications and Withdrawal",
    summary: "The system running in reverse.",
    objectives: [
      "No single Refunds Act — the right lives in each taxing statute separately",
      "Two pages, and the difference between what they show",
      "An employee who changed jobs mid-year and overpaid as a result"
    ],
    terms: ["input tax", "output tax", "Mining Operations", "Capital Goods"]
  },
  "tarmsreturnsubmission": {
    title: "Return Submission Fundamentals",
    summary: "The lesson that opens the returns arc — where everything built so far is used.",
    objectives: [
      "The classical return machinery, and the duty it creates",
      "The pending page as compliance radar, before anything is filed",
      "An SME's monthly return under the current deadline"
    ],
    terms: ["self-assessment return", "registered operator", "tax period", "tax invoice"]
  },
  "tarmsroles": {
    title: "Roles and Assignees",
    summary: "Agency explained who may act. This explains what they may do.",
    objectives: [
      "The information-technology Part, and the weight it gives electronic acts",
      "The standard role taxonomy, and what each role can reach",
      "A sole trader with no one to segregate from, and the compensating controls"
    ],
    terms: ["self-assessment return", "input tax", "Mining Operations", "Capital Goods"]
  },
  "tarmsroutine": {
    title: "Your Monthly and Quarterly TaRMS Routine",
    summary: "Everything the course has taught, arranged by when you actually do it.",
    objectives: [
      "The calendar is not arbitrary — every date on it is fixed by a provision",
      "The routine has a natural shape across the month, in four movements",
      "A pure employee has almost nothing to do. Everyone else does"
    ],
    terms: ["self-assessment return", "tax period", "imported services", "registered operator"]
  },
  "tarmssearchtransactions": {
    title: "Searching Single Account Transactions",
    summary: "One ledger in two sealed currencies — and how to interrogate it.",
    objectives: [
      "No statute mentions a search screen; the law governs the records behind it",
      "Each search surface mapped to the question it actually answers",
      "A consultant hunting a quarterly payment that appears to have vanished"
    ],
    terms: ["registered operator", "tax period", "Mining Operations", "Input Tax"]
  },
  "tarmssingleaccount": {
    title: "The Single Account Concept",
    summary: "No more separate accounts per tax — one ledger for everything.",
    objectives: [
      "An administrative construct — no section of either Act creates it",
      "One account, two ledgers, three record types",
      "A consultant invoicing in two currencies across one year"
    ],
    terms: ["Mining Operations", "Input Tax", "Capital Goods", "Special Mining Lease"]
  },
  "tarmssspregistration": {
    title: "SSP Self-Registration",
    summary: "Creating the login — which is not the same as becoming a taxpayer.",
    objectives: [
      "A portal construct rather than a statutory creature — but not weightless",
      "What you are creating, and specifically what you are not",
      "Ten minutes with a national ID, for most people"
    ],
    terms: ["Mining Operations", "Input Tax", "Capital Goods", "Special Mining Lease"]
  },
  "tarmssummaryreport": {
    title: "The Summary Report",
    summary: "One of four accounting pages, and the one that turns numbers into a reconciliation.",
    objectives: [
      "The confirmed portal layer, and what sits behind each page",
      "Step zero: you need something to reconcile against",
      "The fifteen-minute version for a single-head taxpayer"
    ],
    terms: ["tax period", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "tarmstaxagentregistration": {
    title: "Tax Agent Registration",
    summary: "The agency arc opens: who may act for a taxpayer, and on what authority.",
    objectives: [
      "No Part is headed \"Tax Agents\" — the framework is assembled",
      "Five senses of the word \"agent\", kept strictly apart",
      "A sole practitioner setting up to act for clients"
    ],
    terms: ["Special Court", "registered operator", "self-assessment return", "output tax"]
  },
  "tarmstaxtypederegistration": {
    title: "Tax Type Deregistration / Status Change",
    summary: "Removing a revenue head without removing the taxpayer.",
    objectives: [
      "Cancellation as the Act provides for it, head by head",
      "Registration is per head, and so is deregistration",
      "A sole trader losing their last employee, and what that ends"
    ],
    terms: ["tax period", "registered operator", "open market value", "output tax"]
  },
  "tarmstaxtypereport": {
    title: "The Tax Type Report",
    summary: "The deepest reading surface in the portal — the ledger everything else summarises.",
    objectives: [
      "The confirmed portal layer, and where this page sits within it",
      "The line-audit method: walking transactions rather than reading totals",
      "Reading an interest sandwich on a real account"
    ],
    terms: ["Mining Operations", "Input Tax", "Capital Goods", "Special Mining Lease"]
  },
  "tarmstinderegistration": {
    title: "TIN Deregistration",
    summary: "Closing the entire taxpayer record, not just one head of it.",
    objectives: [
      "Ceasing to be registrable, and the provision that governs it",
      "What closure is — and specifically what it is not",
      "The death of a sole trader, and what the estate inherits"
    ],
    terms: ["registered operator", "input tax", "tax period", "output tax"]
  },
  "tarmsuserprofile": {
    title: "SSP User Profile and Session Management",
    summary: "The smallest page in the portal, and one of the easiest to edit by mistake.",
    objectives: [
      "As with passwords, no statute prescribes these fields — but they carry weight",
      "Two classes of particular, doing two different jobs",
      "A sole trader who updated the wrong record and heard nothing again"
    ],
    terms: ["marriage", "self-assessment return", "Mining Operations", "Input Tax"]
  },
  "tarmsvatapplication": {
    title: "Adding a New Tax Type: VAT Application",
    summary: "The registration application, walked as it is actually made.",
    objectives: [
      "The charge to register, walked provision by provision",
      "The standing question: am I liable yet? Build it into a monthly drill",
      "A tuckshop growing into a wholesaler, and the month it crosses"
    ],
    terms: ["prescribed amount", "registered operator", "output tax", "input tax"]
  },
  "tarmsvatworkflow": {
    title: "End-to-End VAT Compliance Workflow",
    summary: "The capstone of the VAT thread running through this course.",
    objectives: [
      "Not an administrative convenience — each step is commanded by a provision",
      "The cycle run once, in the order it is lived",
      "A manufacturing SME's month, worked end to end"
    ],
    terms: ["registered operator", "output tax", "input tax", "tax period"]
  },
  "tarmswithdrawal": {
    title: "Withdrawal and Withdrawal Application History",
    summary: "The direction of travel reverses: money leaving the authority.",
    objectives: [
      "Reduced assessments and refunds, as the Act provides for them",
      "Credit, refundable and withdrawn — three states, not one",
      "Overpaid provisional tax, and the route back"
    ],
    terms: ["input tax", "output tax", "assessed loss", "tax period"]
  },
  "taxfs-current-tax": {
    title: "Current Tax — From Accounting Profit to Tax Payable",
    summary: "Every set of financial statements has to answer to a tax computation.",
    objectives: [
      "The intersection of an accounting standard and a tax statute",
      "Two measures of one year, never to be confused",
      "The bridge worked end to end, simple through to layered"
    ],
    terms: ["Zimbabwe Revenue Authority", "assessed loss", "Mining Operations", "Input Tax"]
  },
  "taxfs-deferred-advanced": {
    title: "Deferred Tax — Losses, Recognition and Measurement",
    summary: "The third lesson in the module, and the one that confronts recognition head-on.",
    objectives: [
      "Two pillars: the recognition paragraphs, and the statutory limits behind them",
      "Recognition and measurement frameworks built from the ground up",
      "In USD at the company rate"
    ],
    terms: ["assessed loss", "mining operations", "private business corporation", "Input Tax"]
  },
  "taxfs-deferred-tax-basics": {
    title: "Deferred Tax — Temporary Differences and the Balance-Sheet Method",
    summary: "Lesson 1 built the current charge. This one asks what happens across years.",
    objectives: [
      "Governed almost entirely by an accounting standard, but fed by the statute",
      "Two ways of thinking about deferred tax, and why the standard chose one",
      "From a single asset up to a combined case"
    ],
    terms: ["Zimbabwe Revenue Authority", "assessed loss", "Special Court", "Mining Operations"]
  },
  "taxfs-etr-reconciliation": {
    title: "The Effective Tax Rate Reconciliation and Tax Disclosures",
    summary: "The three earlier lessons built the numbers. This one explains them to a reader.",
    objectives: [
      "Governed almost entirely by the disclosure paragraphs of the standard",
      "One sentence that the entire reconciliation expands",
      "In USD at the company rate"
    ],
    terms: ["Special Court", "assessed loss", "Mining Operations", "Input Tax"]
  },
  "tp-documentation-penalties": {
    title: "Transfer Pricing — Documentation, the Disclosure Return & Penalties",
    summary: "In practice this is a documentation regime, whatever the substance says.",
    objectives: [
      "The compliance architecture and the obligations it creates",
      "Three obligations, kept strictly distinct",
      "Illustrative USD, quantifying what the documentation is worth"
    ],
    terms: ["affiliate", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "tp-foundations": {
    title: "Transfer Pricing — Foundations & the Arm's Length Principle",
    summary: "Pricing transactions between associated persons, where no market sets the price.",
    objectives: [
      "The controlling provision and the Schedule behind it",
      "Who counts as associated — the rules bite only on those transactions",
      "Illustrative USD at the corporate rate"
    ],
    terms: ["connected persons", "affiliate", "local authority", "Mining Operations"]
  },
  "tp-intangibles-services": {
    title: "Transfer Pricing — Intangibles & Intra-group Services",
    summary: "The hardest cases: royalties and management fees, where value resists observation.",
    objectives: [
      "The same controlling provision, applied to a harder class of transaction",
      "The benefit test — the threshold question before any charge is considered",
      "A management fee that fails the benefit test, worked through"
    ],
    terms: ["affiliate", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "tp-methods": {
    title: "The Five Approved Transfer Pricing Methods",
    summary: "Once the transaction and the comparability analysis are settled, a method must be chosen.",
    objectives: [
      "Method selection is governed, not left to preference",
      "The five methods in turn, beginning with the most direct",
      "Each example showing the method applied end to end"
    ],
    terms: ["affiliate", "Mining Operations", "Input Tax", "Capital Goods"]
  },
  "vatadjustments": {
    title: "VAT Adjustments and Change-in-Use",
    summary: "How VAT corrects itself when goods or services stop being used the way the deduction assumed.",
    objectives: [
      "The deemed-supply gateway that lets the Act charge tax where no ordinary sale ever happened",
      "The symmetry principle, and the three states of use an asset can move between",
      "The diverted asset, the deregistration trap, and what each costs in practice"
    ],
    terms: ["output adjustment", "clawback", "apportionment", "de minimis"]
  },
  "vatassessments": {
    title: "VAT Assessments in Zimbabwe",
    summary: "The moment a contestable liability becomes a definite, legally enforceable sum.",
    objectives: [
      "How the assessment provisions sit inside Part V and flow into the objection and appeal rules",
      "The three elements an assessment must contain, and the types the Act recognises",
      "Worked at 15.5% from 1 January 2026, with the earlier rate applied to earlier periods"
    ],
    terms: ["prescription", "additional assessment", "estimated assessment", "notice of assessment"]
  },
  "vataudits": {
    title: "Compliance, Audits and Enforcement in Zimbabwe",
    summary: "How ZIMRA verifies, audits, assesses and penalises — and the limits on each power.",
    objectives: [
      "Part X and its satellites, and the delegation that lets officers act as the Commissioner",
      "A ladder of escalating intrusion, each rung with its own preconditions and safeguards",
      "The unregistered trader who charges VAT anyway, and what follows"
    ],
    terms: ["self-assessed", "graduated ladder", "additional tax", "reasonable grounds"]
  },
  "vatpractical": {
    title: "Practical VAT Application for Zimbabwean Businesses",
    summary: "The practice ground: where the rules taught earlier are turned into a filed return.",
    objectives: [
      "A quick-reference index to the provisions each scenario uses, not a re-teaching of them",
      "A reusable computation template to lay out before touching any period's figures",
      "Three full case studies worked end to end, plus a strategy walk-through"
    ],
    terms: ["output tax", "input tax", "registered operator", "tax invoice"]
  },
  "vatrefunds": {
    title: "Zimbabwe VAT Refunds: A Comprehensive Lesson",
    summary: "VAT is a net tax, so a period can just as easily end with the fisc owing the operator.",
    objectives: [
      "A tightly interlocking cluster, taken in logical order: first what creates a refund, then what pays it",
      "The life-cycle of a refund from the negative net-tax position through to payment",
      "Final consumers cannot reclaim — so what is the individual-facing refund actually for?"
    ],
    terms: ["tax period", "registered operator", "output tax", "input tax"]
  },
  "vatrepresentative": {
    title: "VAT Representatives and Withholding Agents in Zimbabwe",
    summary: "Artificial and absent persons can be liable for VAT — so the Act names a human who must act for them.",
    objectives: [
      "Each taxpayer type mapped to the person who represents it, and the duties that transfer",
      "Three distinct roles the Part creates — conflating them is the classic error",
      "What happens to a registered sole trader's VAT obligations on death"
    ],
    terms: ["local authority", "trust fund", "registered operator", "output tax"]
  },
  "vatspeciallevies": {
    title: "Special VAT Charges and Statutory Levies",
    summary: "The Act houses charges that are not VAT at all — and treating them as VAT is expensive.",
    objectives: [
      "The imposition Part read together with the Finance Act that sets each rate",
      "Each branch of the family built from first principles, starting with the import-valuation engine",
      "Individuals rarely meet the export taxes but meet the fast-food surcharge constantly"
    ],
    terms: ["output tax", "input tax", "capital goods", "registered operator"]
  },
  "vattoolkit": {
    title: "VAT Exam & Practitioner Toolkit: Common VAT Pitfalls",
    summary: "The capstone: no new tax head, just every rule in the course stitched into one workflow.",
    objectives: [
      "A wiring diagram of how the key provisions interlock, rather than a restatement of each",
      "The master workflow, applied in a fixed order because the order is what prevents the classic errors",
      "A full return worked in miniature for a mixed-supply trader"
    ],
    terms: ["Charging Act", "tax period", "Output tax", "Input tax"]
  },
  "wht-nonresident": {
    title: "Non-resident Withholding Taxes in Zimbabwe — NRST, Fees, Royalties, Remittances and Treaty-Reduced Rates",
    summary: "Tax collected at source, because the recipient is beyond assessment.",
    objectives: [
      "The same three-part structure each time: charge, Schedule, rate",
      "Five questions that every non-resident withholding poses",
      "In USD, the reporting currency for these taxes"
    ],
    terms: ["charging Act", "licensed investor", "trade mark", "Mining Operations"]
  },
  "wht-resident": {
    title: "Resident Withholding Taxes",
    summary: "The duty to collect moves from the recipient to the payer.",
    objectives: [
      "Charging section, Schedule and rate — the structure repeats for each",
      "Three parties, one flow of money, and one obligation attached to it",
      "Illustrative USD at the rates as at 27 May 2025"
    ],
    terms: ["prescribed rate", "Mining Operations", "Input Tax", "Capital Goods"]
  },

  /* ── Generated from each lesson's own headings and authored
     section descriptions. Edit freely; the generator only fills
     slugs that are missing. ───────────────────────────────── */
  "inttax-foreign-tax-credits": {
    title: "Foreign Tax Credits and Double Taxation Relief",
    summary: "Relief for tax already paid abroad — capped, sourced and never refundable.",
    objectives: [
      "The credit is limited to the Zimbabwean tax on that income, computed by formula",
      "A foreign dividend and a foreign branch profit, each relieved to the cap",
      "Source and residence both claim the same income, and relief is how the claim is shared"
    ],
    terms: ["branch", "source", "double taxation", "residence"]
  },
  "inttax-treaty-anti-avoidance": {
    title: "Treaty Anti-Avoidance: Treaty Shopping, the PPT, LOB and the MLI",
    summary: "The reliefs a treaty grants are exactly what treaty abuse is designed to capture.",
    objectives: [
      "Each layer asks a different question, and a structure can fail on any one of them",
      "A holding structure tested against each layer in turn",
      "A conduit company in the right jurisdiction can convert a full charge into a reduced one"
    ],
    terms: ["MLI", "abuse", "treaty shopping", "conduit"]
  },
  "itcbettinggaming": {
    title: "Betting and Gaming Tax",
    summary: "A cash industry taxed at the stake and the payout, because the profit is too fluid to assess.",
    objectives: [
      "Charging section and Schedule in the Income Tax Act, with rates in the Finance Act",
      "Separate charges on the stake, on the winnings and on the operator's gross takings",
      "A betting shop's month reconstructed from stakes and payouts"
    ],
    terms: ["gross takings", "withhold", "winnings", "bookmaker"]
  },
  "itcdigitalservicestax": {
    title: "Digital Services Tax",
    summary: "Taxing a supplier that has customers in Zimbabwe and nothing else here.",
    objectives: [
      "Deemed-source rules plus a dedicated rate, both keyed to non-resident suppliers",
      "The charge falls on gross revenue from Zimbabwean customers, not on profit",
      "A satellite broadcaster and an e-commerce platform, each costed on turnover"
    ],
    terms: ["non-resident", "satellite", "e-commerce", "physical presence"]
  },
  "itcestateduty": {
    title: "Estate Duty",
    summary: "A capital tax on what a person leaves behind, charged once, on the estate rather than the heirs.",
    objectives: [
      "Its own Act supplies the charge; the Finance Act supplies the rate and the threshold",
      "Dutiable estate built up asset by asset, then reduced by the deductions and the abatement",
      "A typical Zimbabwean estate — house, shares, policies — valued and duty computed"
    ],
    terms: ["dutiable estate", "abatement", "executor", "capital tax"]
  },
  "itcincentives": {
    title: "Tax Incentives and Special Economic Zones",
    summary: "The tax system used to steer capital rather than to raise it — reduced rates in exchange for behaviour.",
    objectives: [
      "The concessions sit in one Finance Act section, each with its own qualifying gate",
      "Export manufacture, special economic zones, licensed investors and BOOT arrangements, one by one",
      "The same profit taxed at the standard rate and at each concession, side by side"
    ],
    terms: ["export", "concession", "reduced rate", "incentive"]
  },
  "itcpresumptive": {
    title: "Presumptive Tax",
    summary: "For taxpayers who keep no books, the Act stops asking what they earned and starts charging what they operate.",
    objectives: [
      "One charging section, one Schedule listing the trades, one Finance Act section setting each amount",
      "The charge attaches to a proxy — a vehicle, a chair, a stall — not to a computed profit",
      "The commuter operator, the hairdresser and the cross-border trader, each costed in USD"
    ],
    terms: ["informal", "commuter", "records", "quarterly"]
  },
  "itcstampduty": {
    title: "Stamp Duty",
    summary: "A duty on documents and dealings — the tax that attaches to the instrument, not to the person.",
    objectives: [
      "A single long-standing Act listing each stampable instrument against its own rate",
      "Three heads dominate practice: conveyances, mortgage bonds and share transfers",
      "A property purchase and a share sale costed through to the registrable amount"
    ],
    terms: ["conveyance", "instrument", "duty", "transaction tax"]
  },
  "itctopuptax": {
    title: "Domestic Minimum Top-Up Tax (Pillar Two)",
    summary: "The floor under tax competition: if the group's effective rate falls short, someone collects the difference.",
    objectives: [
      "A single Income Tax Act section importing the OECD global minimum-tax architecture",
      "Effective rate computed jurisdiction by jurisdiction, then topped up to the agreed minimum",
      "A multinational with a Zimbabwean subsidiary, worked through to the top-up amount"
    ],
    terms: ["Pillar", "global minimum", "top-up", "multinational"]
  },
  "itcwealthtax": {
    title: "Wealth Tax",
    summary: "The newest charge on the statute book, and the only one triggered by holding rather than doing.",
    objectives: [
      "A charging section in the Income Tax Act with its rate in the Finance Act, both introduced in 2023",
      "One per cent of the value of a dwelling above the threshold, with the principal residence carved out",
      "Second homes and investment properties valued and charged in USD"
    ],
    terms: ["value", "wealth tax", "ownership", "principal private residence"]
  },
  "mining-asm": {
    title: "Taxing Artisanal and Small-Scale Mining (ASM)",
    summary: "Taxing thousands of small, informal producers by collecting where the mineral is sold.",
    objectives: [
      "The buyer deducts, remits and reports; the miner's obligation is discharged at that moment",
      "A gold delivery to the licensed buyer, priced and reduced to the net payment",
      "Artisanal miners will not file returns, so the system taxes the buyer's payment instead"
    ],
    terms: ["artisanal", "small-scale", "syndicate", "informal"]
  },
  "mining-mineral-marketing-export": {
    title: "Mineral Marketing, Export Levies and the Fiscal Collection Point",
    summary: "Export is the single richest collection point in the whole mining tax system.",
    objectives: [
      "One export, several deductions, applied in a fixed order to a value the seller does not set",
      "A shipment priced on the international benchmark and reduced to net proceeds",
      "Royalty, levy, marketing commission and surrender all attach at the same moment the mineral leaves"
    ],
    terms: ["withheld", "export", "gross fair market value", "MMCZ"]
  },
  "mining-vat-customs": {
    title: "Mining VAT and Customs",
    summary: "The indirect-tax layer of a mine — where most of its cash actually moves.",
    objectives: [
      "Zero-rated exports, deferred import VAT on plant, and the rebates that turn on approved use",
      "A capital import and an export sale, followed through both taxes",
      "Income tax and royalties are annual; VAT and duty touch almost every transaction"
    ],
    terms: ["export", "cash flow", "input tax", "capital equipment"]
  },
  "taxfs-ifric23-uncertain-tax": {
    title: "IFRIC 23: Accounting for Uncertain Tax Positions",
    summary: "How the accounts report a tax position that ZIMRA has not yet agreed.",
    objectives: [
      "Assume full examination, judge whether acceptance is probable, then measure the likely outcome",
      "A disputed deduction and a transfer-pricing position, each carried through to the disclosure",
      "The return says one number, the eventual outcome may say another, and the accounts must choose"
    ],
    terms: ["IAS 12", "probable", "uncertain tax treatment", "detection"]
  },
  "tp-apa-dispute": {
    title: "Advance Pricing Agreements and Transfer-Pricing Dispute Resolution",
    summary: "Buying certainty in advance, and resolving it after the fact when certainty was not bought.",
    objectives: [
      "Each mechanism has its own gateway, timetable and binding effect",
      "The same adjustment pursued through each route, with the costs compared",
      "Arm's length is a range, not a number, so disagreement is structural rather than exceptional"
    ],
    terms: ["Advance Pricing Agreement", "certainty", "adjustment", "objection"]
  }
};
