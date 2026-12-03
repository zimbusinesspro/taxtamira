/**
 * legislation-data.js — TaxTami Legislation Reference Data Store
 *
 * Educational summaries of key Zimbabwean tax law provisions.
 * Summaries are paraphrased for teaching purposes; not verbatim reproductions.
 *
 * Structure:
 *   LEGISLATION_DATA[actKey].provisions[normalisedKey] = {
 *     id, act, chapter, section, title, text, tags
 *   }
 *
 * Page-context keys (derived from filename prefix):
 *   'vat'    → VAT Act default for bare section numbers
 *   'itc'    → Income Tax Act default
 *   'cgt'    → CGT Act default
 *   'debt'   → Income Tax Act default
 *   'estate' → Income Tax Act default
 *   null     → no context; only explicit act references resolved
 *
 * Section data verified against authoritative datasets:
 *   - vat_act_dataset.json (VAT Act [Chapter 23:12])
 *   - income_tax_full_dataset.json (Income Tax Act [Chapter 23:06])
 *   - capital_gains_dataset.json (CGT Act [Chapter 23:01])
 *   - finance_act_dataset.json (Finance Act 2025)
 *   - vat_regs_dataset.json (SI 273/2003 VAT (General) Regulations)
 */

var LEGISLATION_DATA = {

  /* ════════════════════════════════════════════════════════════════════════
   *  VAT ACT [CHAPTER 23:12]
   * ════════════════════════════════════════════════════════════════════════ */
  vat_act: {
    name: 'Value Added Tax Act',
    chapter: 'Chapter 23:12',
    shortName: 'VAT Act',
    aliases: ['vat act', 'chapter 23:12', '[chapter 23:12]', 'vat act [chapter 23:12]'],
    provisions: {

      'overview': {
        section: 'Overview',
        title: 'Value Added Tax Act [Chapter 23:12] — Overview',
        text: 'The Value Added Tax Act [Chapter 23:12] is Zimbabwe\'s primary legislation imposing value added tax on the supply of goods and services and on the importation of goods into Zimbabwe. It replaced the Sales Tax Act [Chapter 23:08] and came into operation in 2004. The Act establishes the registration framework for operators, the mechanism for levying output tax and claiming input tax credits, and the administrative machinery for returns, assessments, objections and refunds. The Finance Act (the "Charging Act") sets the applicable VAT rate alongside the Act\'s provisions.',
        tags: ['vat act', 'chapter 23:12', 'value added tax act']
      },

      's2': {
        section: 'Section 2',
        title: 'VAT Act s 2 — Interpretation (Definitions)',
        text: 'Section 2 contains the principal definitions of the VAT Act. Key defined terms include: "registered operator" (a person registered or required to register under section 23); "taxable supply" (any supply of goods or services in the course of carrying on a trade, other than an exempt supply); "input tax" (tax charged on supplies or imports acquired for the purpose of making taxable supplies); "output tax" (tax charged on taxable supplies made by a registered operator); and "trade" (any economic activity carried on continuously or regularly, whether or not for profit). The definition of "trade" is broad and captures most commercial activities.',
        tags: ['s2', 'section 2', 'definitions', 'registered operator', 'taxable supply', 'input tax', 'output tax', 'trade']
      },

      's3': {
        section: 'Section 3',
        title: 'VAT Act s 3 — Determination of Open Market Value',
        text: 'Section 3 prescribes how to determine the open market value (OMV) of a supply for VAT purposes. OMV is required where a supply is made between connected persons for a consideration that is less than the open market value, or where consideration is not in money. The OMV is the price at which the supply would be made in an arm\'s length transaction between independent parties in the open market. Section 3 works in conjunction with the value of supply rules in section 9.',
        tags: ['s3', 'section 3', 'open market value', 'omv', 'arm\'s length', 'connected persons']
      },

      's6': {
        section: 'Section 6',
        title: 'VAT Act s 6 — Value-Added Tax (Levy and Rate)',
        text: 'Section 6 is the primary charging provision of the VAT Act. It levies value-added tax for the benefit of the Consolidated Revenue Fund on: (a) every taxable supply of goods or services made by a registered operator in Zimbabwe; (b) every importation of goods into Zimbabwe by any person; and (c) every supply of imported services. The rate of VAT is prescribed in section 6 read together with the Finance Act, which serves as the Charging Act. The Finance Act 2025 set the standard VAT rate at 15% (with the Finance Bill 2026 proposing further adjustments). The Supreme Court in Afritrade (Pvt) Ltd v Zimbabwe Revenue Authority confirmed that section 6 creates separate and distinct charging bases for domestic supplies and importations.',
        tags: ['s6', 'section 6', 'levy', 'charging provision', 'taxable supply', 'importation', 'vat rate', 'afritrade']
      },

      's7': {
        section: 'Section 7',
        title: 'VAT Act s 7 — Certain Supplies Deemed Made or Not Made',
        text: 'Section 7 specifies particular categories of supplies that are either deemed to be taxable supplies or deemed NOT to be supplies for VAT purposes. This includes self-supplies (where a registered operator appropriates goods from their business for private use — deemed a supply), the supply of employment fringe benefits, and certain inter-branch transactions. Section 7 is a deeming provision that closes potential gaps in the charging provision (section 6) by bringing economically equivalent transactions within the scope of VAT, even where they might not ordinarily be characterised as a supply of goods or services.',
        tags: ['s7', 'section 7', 'deemed supply', 'self-supply', 'fringe benefits', 'not a supply', 'deeming']
      },

      's8': {
        section: 'Section 8',
        title: 'VAT Act s 8 — Time of Supply',
        text: 'Section 8 determines when a supply is deemed to take place for VAT purposes — the "tax point". The general rule is the earlier of: (a) the date of delivery of goods or performance of services; (b) the date a tax invoice is issued; or (c) the date any payment is received. Special rules apply to instalment sales, lay-bys, and rental agreements. Correct identification of the tax point is critical for determining which VAT return period the supply falls into and which rate applies.',
        tags: ['s8', 'section 8', 'time of supply', 'tax point', 'tax invoice', 'delivery']
      },

      's9': {
        section: 'Section 9',
        title: 'VAT Act s 9 — Value of Supply of Goods or Services',
        text: 'Section 9 provides the rules for determining the value (tax base) on which VAT is calculated for supplies of goods or services. For standard supplies, the value is the consideration paid or payable, excluding VAT. Where the consideration is not in money (barter) or is between connected persons and is below the open market value, the value is determined by reference to the open market value (as determined under section 3). For example, where a registered operator supplies goods to a connected person at below-market prices, section 9 requires VAT to be computed on the open market value rather than the discounted price. The Finance Act 2025 introduced clarifications on the valuation of digital services supplied by non-residents.',
        tags: ['s9', 'section 9', 'value of supply', 'consideration', 'open market value', 'connected persons', 'customs value']
      },

      's10': {
        section: 'Section 10',
        title: 'VAT Act s 10 — Zero Rating',
        text: 'Section 10 provides that certain specified supplies are zero-rated — VAT is charged at a rate of 0%, rather than at the standard rate. Zero-rating applies to: exports of goods from Zimbabwe; certain basic foodstuffs (mealie-meal, bread, milk, salt, sugar, cooking oil); specified medical goods; certain agricultural inputs; and certain services supplied to non-residents. Although VAT is technically charged at 0%, zero-rated supplies retain their character as taxable supplies — the registered operator making zero-rated supplies is therefore entitled to claim full input tax deductions in respect of costs incurred in making those supplies. This distinguishes zero-rated supplies from exempt supplies under section 11, where input tax credits are blocked. Zero-rating is the mechanism by which VAT achieves the "destination principle" for exports, ensuring that Zimbabwean exports are not burdened with domestic VAT.',
        tags: ['s10', 'section 10', 'zero rating', 'zero-rated', 'exports', 'basic foodstuffs', 'zero rate', 'input tax deduction']
      },

      's11': {
        section: 'Section 11',
        title: 'VAT Act s 11 — Exempt Supplies',
        text: 'Section 11 lists the categories of supplies that are exempt from VAT. A registered operator making exempt supplies is not permitted to charge VAT on those supplies, and — critically — cannot claim input tax deductions for expenditure incurred in making exempt supplies. Key exempt supplies include: financial services; the letting of residential accommodation in a dwelling; educational services provided by recognised educational institutions; medical and dental services; certain funeral services; and certain public transport services. Where a registered operator makes both taxable and exempt supplies (mixed supplies), the input tax incurred on common costs must be apportioned, and only the portion attributable to taxable supplies is deductible. This fundamental distinction between zero-rated supplies (section 10) and exempt supplies (section 11) is one of the most examined areas in Zimbabwean VAT law.',
        tags: ['s11', 'section 11', 'exempt supplies', 'exempt', 'exemption', 'financial services', 'education', 'medical', 'apportionment', 'input tax block']
      },

      's12': {
        section: 'Section 12',
        title: 'VAT Act s 12 — Collection of Tax on Importation of Goods',
        text: 'Section 12 governs the collection of VAT on the importation of goods into Zimbabwe. Where goods are imported, VAT is levied on the importer at the port of entry and is typically collected by the Zimbabwe Revenue Authority (ZIMRA) alongside customs duty. The value on which VAT is computed for imported goods is based on the customs value (generally the cost, insurance and freight — CIF — value) plus any applicable customs duty. Section 12 also provides certain exemptions from VAT on importation (for example, goods imported for diplomatic use or by approved organisations). Importation VAT is distinct from the VAT on domestic supplies charged under section 6.',
        tags: ['s12', 'section 12', 'importation', 'import vat', 'customs value', 'cif', 'port of entry']
      },

      's12a': {
        section: 'Section 12A',
        title: 'VAT Act s 12A — Deferment of VAT on Capital Goods',
        text: 'Section 12A allows the deferment of the collection of VAT on the importation of certain capital goods. Where a registered operator imports qualifying capital goods (such as plant, machinery, and equipment used exclusively in the production of taxable supplies), the Commissioner may allow the VAT payable on importation to be deferred and accounted for in the operator\'s periodic VAT return rather than being payable at the point of entry. This cash-flow benefit reduces the upfront cost burden on investors and manufacturers importing capital equipment.',
        tags: ['s12a', 'section 12a', 'deferment', 'capital goods', 'import vat', 'deferral', 'machinery']
      },

      's13': {
        section: 'Section 13',
        title: 'VAT Act s 13 — Collection of VAT on Imported Services',
        text: 'Section 13 imposes VAT on imported services — services supplied by a non-resident to a registered operator in Zimbabwe for use in Zimbabwe. The registered operator receiving the imported service is required to account for VAT on a reverse-charge basis: the operator treats themselves as both the supplier and recipient of the service, charging output tax and simultaneously claiming the corresponding input tax deduction (where the services are acquired for taxable purposes). Section 13 ensures that services supplied cross-border are subject to VAT in Zimbabwe on a par with domestically supplied services, preventing a competitive disadvantage for local service providers.',
        tags: ['s13', 'section 13', 'imported services', 'reverse charge', 'non-resident', 'cross-border services']
      },

      's13a': {
        section: 'Section 13A',
        title: 'VAT Act s 13A — Certain Imported Services Deemed Locally Supplied',
        text: 'Section 13A deems certain categories of imported services to be locally supplied in Zimbabwe for VAT purposes. This deeming provision captures digital and electronic services supplied by non-resident providers to consumers (non-registered operators) in Zimbabwe. As substituted by Finance Act amendments effective 1 January 2026, designated intermediaries (banks, payment platforms) are required to withhold the applicable VAT amount and remit it directly to ZIMRA, addressing the challenge of collecting VAT from non-resident digital suppliers who may not be registered in Zimbabwe.',
        tags: ['s13a', 'section 13a', 'digital services', 'imported services deemed local', 'withholding', 'non-resident', 'electronic services', 'finance act 2025']
      },

      's14': {
        section: 'Section 14',
        title: 'VAT Act s 14 — Accounting Basis',
        text: 'Section 14 sets out the accounting basis on which a registered operator must account for VAT. The default basis is the invoice basis (accrual basis), under which VAT on a supply is accounted for in the period in which the tax invoice is issued (or should have been issued). The Commissioner may, in certain circumstances, permit a registered operator to account for VAT on the payments basis (cash basis), where VAT is only accounted for when payment is actually received or made. Smaller operators and certain service providers may qualify for the payments basis, which provides a cash-flow advantage by deferring VAT liability until payment is received.',
        tags: ['s14', 'section 14', 'accounting basis', 'invoice basis', 'payments basis', 'cash basis', 'accrual']
      },

      's15': {
        section: 'Section 15',
        title: 'VAT Act s 15 — Calculation of Tax Payable',
        text: 'Section 15 is the core mechanism for calculating the net VAT payable by a registered operator. The net amount payable is computed as: output tax charged on taxable supplies made in the period MINUS the input tax deductions permitted under section 16. Output tax is the VAT charged on all taxable supplies (including zero-rated supplies at 0%) made during the tax period. Input tax is the VAT paid on goods and services acquired for use in making taxable supplies. Where input tax exceeds output tax in a period, the difference represents a refundable excess. Section 15 reads together with section 16 (permissible input tax deductions) and section 17 (adjustments).',
        tags: ['s15', 'section 15', 'calculation', 'net vat', 'output tax', 'input tax', 'tax payable', 'refund']
      },

      's16': {
        section: 'Section 16',
        title: 'VAT Act s 16 — Permissible Deductions in respect of Input Tax',
        text: 'Section 16 sets out the input tax deductions that a registered operator may make in computing the net VAT payable under section 15. A deduction is permitted where: (a) the supply was made to the operator or the goods were imported by the operator; (b) the operator holds a valid tax invoice (as required by section 20) or the relevant customs entry; and (c) the goods or services were acquired for the purpose of making taxable supplies. Input tax on certain items is specifically blocked from deduction — notably: passenger motor vehicles (unless acquired by a motor dealer); entertainment expenses; club subscriptions and entrance fees. Where acquisitions are used for both taxable and exempt purposes, a fair and reasonable apportionment of input tax must be made, and only the portion attributable to taxable supplies is deductible.',
        tags: ['s16', 'section 16', 'input tax', 'deductions', 'permissible deductions', 'blocked input tax', 'apportionment', 'motor vehicles', 'entertainment']
      },

      's17': {
        section: 'Section 17',
        title: 'VAT Act s 17 — Adjustments',
        text: 'Section 17 requires VAT adjustments in specified circumstances where the original accounting for VAT was subsequently rendered incorrect — for example, where a supply is cancelled, the consideration is altered, or a supply was erroneously recorded. Adjustments are made by the issue of credit notes (reducing output tax previously charged) or debit notes (increasing it). Section 17 also addresses adjustments arising from changes in the use of assets between taxable and exempt activities (the "change of use" adjustment), which requires an operator to make a deemed supply or to claim additional input tax depending on the direction of the change.',
        tags: ['s17', 'section 17', 'adjustments', 'credit note', 'debit note', 'change of use', 'cancellation']
      },

      's18': {
        section: 'Section 18',
        title: 'VAT Act s 18 — Adjustments: Acquisition of Going Concern for Mixed Use',
        text: 'Section 18 provides for VAT adjustments where a registered operator acquires a going concern (under the zero-rated going concern provisions) but then uses the acquired enterprise wholly or partly for the purpose of making exempt supplies. In such a case, the operator is required to make an adjustment — effectively accounting for the input tax that would have been blocked had the acquisition been subject to VAT at the standard rate. This prevents the zero-rated going concern mechanism from being exploited to obtain an unintended input tax benefit where the acquired business is used for exempt activities.',
        tags: ['s18', 'section 18', 'going concern', 'adjustment', 'exempt use', 'zero rating', 'mixed use']
      },

      's20': {
        section: 'Section 20',
        title: 'VAT Act s 20 — Tax Invoices',
        text: 'Section 20 requires a registered operator making a taxable supply (other than a zero-rated supply to a non-registered person) to issue a valid tax invoice. The tax invoice must contain prescribed information, including: the words "tax invoice"; the supplier\'s name and VAT registration number; a unique invoice number and date; the recipient\'s name and address; a description of the goods or services supplied; the consideration excluding VAT; the VAT charged; and the VAT-inclusive total. A valid tax invoice is the primary document that entitles the recipient to claim an input tax deduction under section 16. ZIMRA has issued guidance on the requirements for electronic (fiscal) tax invoices under the fiscalisation regime. A pro-forma invoice, delivery note, or statement does not constitute a valid tax invoice.',
        tags: ['s20', 'section 20', 'tax invoice', 'fiscalisation', 'invoice requirements', 'input tax', 'prescribed information']
      },

      's21': {
        section: 'Section 21',
        title: 'VAT Act s 21 — Credit and Debit Notes',
        text: 'Section 21 permits registered operators to issue credit notes and debit notes to adjust VAT that has previously been accounted for. A credit note is issued where the original supply is cancelled or the consideration is reduced after a tax invoice was issued (reducing the recipient\'s input tax claim and the supplier\'s output tax). A debit note is issued where the consideration is subsequently increased. Both credit and debit notes must contain prescribed information and must reference the original tax invoice. The issuing of credit and debit notes is a common audit focus area for ZIMRA.',
        tags: ['s21', 'section 21', 'credit note', 'debit note', 'adjustment', 'cancellation', 'consideration change']
      },

      's22': {
        section: 'Section 22',
        title: 'VAT Act s 22 — Irrecoverable Debts',
        text: 'Section 22 provides relief where a registered operator has accounted for output VAT on a supply but the consideration becomes irrecoverable (i.e., the debt is written off as a bad debt). The operator may deduct the VAT previously accounted for on the irrecoverable portion from the output tax of the period in which the debt is written off. The deduction is subject to conditions: the debt must be genuinely irrecoverable, it must have been included in the operator\'s turnover and the corresponding VAT must have been paid to ZIMRA. If a debt is subsequently recovered, output tax must be accounted for again.',
        tags: ['s22', 'section 22', 'bad debt', 'irrecoverable debt', 'output tax relief', 'bad debt deduction']
      },

      's23': {
        section: 'Section 23',
        title: 'VAT Act s 23 — Registration of Persons Making Supplies',
        text: 'Section 23 sets out the obligation to register for VAT. A person carrying on a trade in Zimbabwe becomes liable to register as a registered operator when the value of taxable supplies made in any consecutive 12-month period exceeds (or is likely to exceed) the registration threshold (currently USD 40,000 or the ZiG equivalent as published by ZIMRA). Registration must be effected within 30 days of becoming liable. Voluntary registration is available to persons whose supplies fall below the threshold. The Commissioner may also register a person where they have failed to register despite being liable. Once registered, the operator receives a VAT registration number which must appear on all tax invoices issued.',
        tags: ['s23', 'section 23', 'registration', 'threshold', 'liability to register', 'voluntary registration', 'registered operator']
      },

      's24': {
        section: 'Section 24',
        title: 'VAT Act s 24 — Cancellation of Registration',
        text: 'Section 24 provides for the cancellation (deregistration) of a registered operator\'s VAT registration. Cancellation may occur where: the operator has ceased to carry on a trade; the value of taxable supplies has fallen and remained below the registration threshold for the prescribed period; or the Commissioner determines that the operator should no longer be registered. Importantly, on cancellation the operator must account for output tax on all trading stock and capital assets on hand at the time of deregistration (a "deemed supply"). The operator must also notify customers who hold tax invoices bearing the operator\'s registration number. The Commissioner may also cancel registration where an operator has persistently failed to comply with the Act.',
        tags: ['s24', 'section 24', 'cancellation', 'de-registration', 'deemed supply', 'deregistration', 'assets on hand']
      },

      's27': {
        section: 'Section 27',
        title: 'VAT Act s 27 — Tax Period',
        text: 'Section 27 defines the "tax period" — the period in respect of which a registered operator is required to account for VAT and submit a return. The standard tax period is one calendar month. However, registered operators with lower annual taxable supplies may be permitted to account for VAT on a longer period (e.g., two months or six months), subject to the Commissioner\'s approval. The tax period determines the due date for VAT returns and payments. Where a registered operator ceases trading, the period from the last return date to the cessation date constitutes a final tax period.',
        tags: ['s27', 'section 27', 'tax period', 'monthly', 'return period', 'accounting period']
      },

      's28': {
        section: 'Section 28',
        title: 'VAT Act s 28 — Returns and Payments of Tax',
        text: 'Section 28 requires every registered operator to submit a VAT return for each tax period and to pay any net VAT due to ZIMRA by the prescribed due date (generally the 25th day of the month following the tax period). Returns are submitted electronically via the TaRMS (Tax and Revenue Management System) platform. A VAT return must disclose: total output tax for the period; all permissible input tax deductions; and the resulting net VAT payable or refundable excess. Where input tax exceeds output tax, the excess constitutes a refund claim under section 44. Penalties and interest apply under sections 39 and 46 for late filing or late payment.',
        tags: ['s28', 'section 28', 'returns', 'payment', 'tarms', 'due date', 'refund claim', 'electronic filing']
      },

      's31': {
        section: 'Section 31',
        title: 'VAT Act s 31 — Assessments',
        text: 'Section 31 empowers the Commissioner-General to raise VAT assessments where a registered operator has: failed to submit a return; submitted an incorrect return; understated output tax; or overstated input tax. Where no return is available, the Commissioner may raise an assessment based on their best judgment of the tax due (a "best-judgment assessment"). A registered operator may object to an assessment within 30 days of receipt under section 32. The burden of proof in any objection or appeal lies on the taxpayer (section 37) to show that the assessment is excessive. Interest accrues on unpaid assessed amounts from the original due date.',
        tags: ['s31', 'section 31', 'assessment', 'commissioner', 'best judgment', 'objection', 'additional assessment']
      },

      's32': {
        section: 'Section 32',
        title: 'VAT Act s 32 — Objections to Decisions or Assessments',
        text: 'Section 32 confers on a registered operator the right to object to a decision or assessment made by the Commissioner under the VAT Act. An objection must be made in writing, in the prescribed form, and submitted within 30 days of the assessment or decision (extendable in appropriate circumstances). The objection must set out the grounds on which the taxpayer disputes the assessment or decision. The Commissioner must consider the objection and either allow it (in whole or in part) or disallow it. A taxpayer dissatisfied with the outcome of an objection may appeal to the Fiscal Appeal Court under section 33.',
        tags: ['s32', 'section 32', 'objection', 'dispute', 'assessment challenge', 'fiscal appeal court', '30 days']
      },

      's44': {
        section: 'Section 44',
        title: 'VAT Act s 44 — Refunds',
        text: 'Section 44 governs the refund of excess input tax to registered operators. Where a registered operator\'s input tax for a period exceeds output tax, the excess is a refundable amount. ZIMRA is required to refund the excess within a prescribed period after verification of the refund claim. However, ZIMRA may first apply the refund against any other outstanding tax liability of the operator before making a payment. Exporters, diplomatic missions, and developers of new commercial property are common claimants of VAT refunds. ZIMRA verifies refund claims through a risk-based review process. Where ZIMRA delays payment of a valid refund beyond the prescribed period, interest is payable to the registered operator under section 45.',
        tags: ['s44', 'section 44', 'refund', 'excess input tax', 'exporter', 'refund claim', 'interest on refund']
      },

      's47': {
        section: 'Section 47',
        title: 'VAT Act s 47 — Persons Acting in a Representative Capacity',
        text: 'Section 47 sets out the obligations and liabilities of persons who act in a representative capacity on behalf of a registered operator — for example, a liquidator of an insolvent company, an executor of a deceased estate, a trustee in bankruptcy, or an agent conducting a trade on behalf of a principal. Such persons are required to comply with all obligations imposed on the registered operator under the VAT Act (including the obligation to submit returns and pay tax) to the same extent as the registered operator would be required to do. Section 47 ensures that the VAT obligations of a trade do not fall away merely because the principal is incapacitated or the control of the enterprise has passed to a representative.',
        tags: ['s47', 'section 47', 'representative', 'agent', 'liquidator', 'executor', 'trustee', 'representative capacity']
      },

      's48': {
        section: 'Section 48',
        title: 'VAT Act s 48 — Power to Appoint Agent',
        text: 'Section 48 empowers the Commissioner to appoint any person as an agent of a registered operator for the purpose of paying VAT due. This is a powerful enforcement tool: where a registered operator has an outstanding VAT liability, the Commissioner may appoint the operator\'s banker, debtor, or other person holding funds belonging to the operator as an agent, and require that person to pay the outstanding VAT directly to ZIMRA out of the funds held. The appointed agent who complies with the Commissioner\'s instruction is indemnified against any claim from the registered operator for the payment made to ZIMRA.',
        tags: ['s48', 'section 48', 'agent', 'appointment', 'enforcement', 'debt collection', 'third party agent']
      },

      's50a': {
        section: 'Section 50A',
        title: 'VAT Act s 50A — VAT Withholding Tax Agents',
        text: 'Section 50A empowers the Commissioner to appoint designated persons as "value added withholding tax agents" who are required to withhold a specified portion of the VAT component of payments made to registered operators and remit it directly to ZIMRA. This mechanism — sometimes referred to as VAT withholding — is used to improve VAT compliance and collections, particularly in sectors prone to misreporting. Designated agents are typically large companies, government entities, or State-owned enterprises. The registered operator receiving a payment net of withholding VAT claims the withheld amount as a credit against their VAT liability.',
        tags: ['s50a', 'section 50a', 'withholding', 'vat withholding', 'withholding agent', 'compliance', 'designated agent']
      },

      's57': {
        section: 'Section 57',
        title: 'VAT Act s 57 — Records',
        text: 'Section 57 requires every registered operator to keep proper records of all transactions and dealings affecting their VAT liability for a minimum period (generally five years). Records must be retained in Zimbabwe and must be available for inspection by ZIMRA officers. Required records include: tax invoices issued and received; credit and debit notes; contracts; bank statements; inventory records; and VAT returns and supporting calculations. Failure to maintain adequate records is both a criminal offence and a basis on which ZIMRA may raise a best-judgment assessment. With the advent of fiscalisation, electronic records maintained on approved fiscal devices also form part of the required record set.',
        tags: ['s57', 'section 57', 'records', 'record keeping', 'five years', 'retention', 'books of account']
      },

      's62': {
        section: 'Section 62',
        title: 'VAT Act s 62 — Offences',
        text: 'Section 62 creates criminal offences for contraventions of the VAT Act. Offences under section 62 include: failure to register for VAT when required; failure to submit returns by the due date; failure to issue a tax invoice; failure to maintain records; and obstruction of ZIMRA officers exercising their powers of inspection or audit. Section 62 offences are generally less serious than the evasion offences under section 63 and typically attract fines. Conviction of an offence under section 62 does not relieve the operator of the underlying tax liability.',
        tags: ['s62', 'section 62', 'offences', 'criminal', 'non-compliance', 'fine', 'registration failure']
      },

      's63': {
        section: 'Section 63',
        title: 'VAT Act s 63 — Offences and Penalties: Tax Evasion',
        text: 'Section 63 creates the most serious VAT offences: those involving dishonesty and deliberate tax evasion. Tax evasion offences under section 63 include: knowingly making a false statement in a VAT return or document submitted to ZIMRA; issuing false or fraudulent tax invoices; fraudulently claiming input tax deductions to which one is not entitled; and wilfully concealing taxable supplies. Penalties include substantial fines and imprisonment. In addition to criminal penalties, section 66 allows the Commissioner to impose additional tax (a civil penalty) in cases of evasion. Section 63 offences are treated with particular seriousness by the courts given their deliberate nature.',
        tags: ['s63', 'section 63', 'evasion', 'tax evasion', 'fraud', 'false statement', 'fraudulent invoice', 'criminal', 'imprisonment']
      },

      's63a': {
        section: 'Section 63A',
        title: 'VAT Act s 63A — Offences and Penalties: Fiscalisation',
        text: 'Section 63A creates specific offences relating to the fiscalisation requirements. These include: failure to install, operate, or maintain a fiscal device as required; tampering with or disabling a fiscal device; and issuing receipts that do not comply with fiscalisation requirements. With Zimbabwe\'s ongoing rollout of the virtual fiscalisation system (section 68CC), section 63A offences are becoming increasingly relevant. Penalties include fines and, for repeat offenders, imprisonment.',
        tags: ['s63a', 'section 63a', 'fiscalisation', 'fiscal device', 'offence', 'virtual fiscalisation']
      },


      's1': {
        section: 'section 1',
        title: 'VAT Act s 1 — Short Title and Commencement',
        text: 'Section 1 provides the citation and commencement date of the Act. The Act is cited as the Value Added Tax Act [Chapter 23:12]. It came into operation on a date fixed by the Minister by statutory instrument, replacing the Sales Tax Act [Chapter 23:08]. The Act has been substantially amended since its commencement through successive Finance Acts — including Finance Acts 1/2009, 10/2009, 2/2010, 3/2012, 10/2014, 7/2015, 7/2019, 8/2022, and the Finance (No. 2) Act 7/2024 — each updating its provisions to reflect Zimbabwe\'s evolving fiscal environment. Section 1 is the anchor provision that establishes the statutory identity of the Act, and all references to the "VAT Act" throughout the legislation framework mean the Act as cited in this section.',
        tags: ['s1', 'section 1', 'short title', 'commencement', 'citation', 'chapter 23:12']
      },
      's4': {
        section: 'section 4',
        title: 'VAT Act s 4 — Administration by Commissioner',
        text: 'Section 4 vests the administration of the VAT Act in the Commissioner, who is the Commissioner-General of the Zimbabwe Revenue Authority (ZIMRA) established under the Revenue Authority Act [Chapter 23:11]. The Commissioner is responsible for all aspects of VAT administration including registration, collection, refunds, assessments, and enforcement. This section establishes the constitutional and statutory basis for ZIMRA\'s authority to administer the Act. All binding decisions, rulings, and administrative actions taken under the VAT Act derive their legal authority from section 4. The Commissioner acts through designated officers who exercise delegated powers under section 5.',
        tags: ['s4', 'section 4', 'commissioner', 'zimra', 'administration', 'revenue authority']
      },
      's5': {
        section: 'section 5',
        title: 'VAT Act s 5 — Delegation of Functions by Commissioner',
        text: 'Section 5 empowers the Commissioner to delegate any function or power under the VAT Act to an officer of ZIMRA, except the power of delegation itself. This ensures that the day-to-day administration of the Act — including the processing of returns, issuing of rulings, conducting of audits, and handling of objections — can be performed by designated ZIMRA officers throughout the country. Delegation does not divest the Commissioner of the power; the Commissioner may still exercise any delegated function. The section ensures operational efficiency in a large revenue administration without compromising accountability, as all delegated actions are treated as actions of the Commissioner. Taxpayers dealing with ZIMRA officers may rely on the authority of those officers as validly delegated under section 5.',
        tags: ['s5', 'section 5', 'delegation', 'commissioner', 'zimra officers', 'authority']
      },
      's12b': {
        section: 'section 12B',
        title: 'VAT Act s 12B — Export Tax on Unbeneficiated Lithium',
        text: 'Section 12B was inserted to impose a tax on the exportation of unbeneficiated lithium from Zimbabwe. The provision was subsequently repealed and later substituted by successive Finance Acts to align with Zimbabwe\'s broader mineral beneficiation policy — the overarching objective being to discourage the export of raw minerals without value addition within Zimbabwe. The section requires exporters of unbeneficiated lithium to pay a specified tax (in addition to any customs duty) before the goods are released for export. ZIMRA administers this export tax at the point of export. The Finance Act 2025 reviewed the applicable rates and exemptions to reflect global lithium demand trends and Zimbabwe\'s ambition to develop a domestic battery and electric vehicle supply chain, positioning lithium processing as a strategic national industry.',
        tags: ['s12b', 'section 12b', 'lithium', 'unbeneficiated', 'export tax', 'mineral beneficiation', 'mining']
      },
      's12c': {
        section: 'section 12C',
        title: 'VAT Act s 12C — Export Tax on Unbeneficiated Hides',
        text: 'Section 12C was inserted in 2014 to impose a tax on the exportation of unbeneficiated hides from Zimbabwe. It mirrors the policy rationale of section 12B in relation to lithium — the desire to encourage domestic tanning and leather processing industries rather than exporting raw animal hides. The section specifies the rate of export tax and the conditions under which it applies, with ZIMRA responsible for collection at the border. Operators in the cattle and wildlife sectors who export hides must ensure compliance with both section 12C and any additional licensing requirements under the Customs and Excise Act. Failure to pay the section 12C export tax is treated as a failure to pay VAT and attracts equivalent penalties.',
        tags: ['s12c', 'section 12c', 'hides', 'export tax', 'leather', 'beneficiation', 'customs']
      },
      's12d': {
        section: 'section 12D',
        title: 'VAT Act s 12D — Export Tax on Unbeneficiated Platinum',
        text: 'Section 12D imposes a tax on the export of unbeneficiated platinum from Zimbabwe, forming part of the same framework as sections 12B and 12C. Platinum is one of Zimbabwe\'s most valuable mineral resources, and this provision incentivises in-country refining and processing by making raw platinum exports fiscally more expensive. The export tax is imposed at a rate set by the Finance Act and is collected at the point of export by ZIMRA. Mining companies with export licences are directly affected by section 12D. The interplay between section 12D and Zimbabwe\'s special mining lease obligations and beneficiation-level commitments requires careful planning by platinum-sector operators. Any entitlement to exemption from the export tax must be formally applied for and approved by the relevant authorities.',
        tags: ['s12d', 'section 12d', 'platinum', 'export tax', 'mining', 'beneficiation', 'zimra']
      },
      's12e': {
        section: 'section 12E',
        title: 'VAT Act s 12E — Export Tax on Uncut and Cut Dimensional Stone',
        text: 'Section 12E deals with the collection of export tax on uncut and cut dimensional stone including granite, marble and other natural stone products. The section has been repealed and substituted at various points by Finance Acts, reflecting the ongoing policy tension between export revenues from raw stone and the desire to develop a domestic stone processing industry. The current version (as amended) specifies the applicable tax rates, the definition of "dimensional stone," and the procedure for calculating and remitting the tax. Stone exporters and quarry operators must ensure that section 12E tax is paid before any dimensional stone is permitted to leave Zimbabwe\'s borders.',
        tags: ['s12e', 'section 12e', 'dimensional stone', 'granite', 'marble', 'export tax', 'quarrying', 'beneficiation']
      },
      's12f': {
        section: 'section 12F',
        title: 'VAT Act s 12F — Export Tax on Medicinal Cannabis',
        text: 'Section 12F was inserted by Finance Act 1/2020 to impose an export tax on medicinal cannabis exported from Zimbabwe. Zimbabwe licensed medicinal cannabis cultivation as a regulated industry, and this section ensures that the export of medicinal cannabis products (including cannabis sativa and related derivatives) attracts a fiscal levy designed both to capture revenue and to incentivise domestic pharmaceutical processing. The export tax is administered by ZIMRA in conjunction with the Medicines Control Authority of Zimbabwe (MCAZ) and the Ministry of Health. Only licence holders under the applicable medical cannabis regulations may legally export, and compliance with section 12F is a prerequisite to export clearance.',
        tags: ['s12f', 'section 12f', 'medicinal cannabis', 'export tax', 'pharmaceutical', 'zimra', 'mcaz']
      },
      's12g': {
        section: 'section 12G',
        title: 'VAT Act s 12G — Surcharge on Sale Value of Certain Fast Foods',
        text: 'Section 12G was introduced by the Finance (No. 2) Act 7/2024 and imposes a surcharge on the sale value of specified fast-food items. The provision targets fast-food operators — particularly franchised and branded fast-food chains — and requires them to charge an additional levy on top of VAT on qualifying sales. The surcharge is intended both as a revenue measure and as a public health intervention, consistent with global trends towards fiscal instruments targeting highly processed and calorie-dense foods. Registered operators in the fast-food sector must configure their point-of-sale systems to separately identify and collect the section 12G surcharge, and must account for it in their VAT returns. The Finance Act sets the applicable surcharge rate and the list of qualifying food items.',
        tags: ['s12g', 'section 12g', 'fast food', 'surcharge', 'levy', 'fast food chains', 'finance act 2024', 'public health']
      },
      's12h': {
        section: 'section 12H',
        title: 'VAT Act s 12H — Surcharge on Disposable Plastic Bags',
        text: 'Section 12H was also introduced by the Finance (No. 2) Act 7/2024 and imposes a surcharge on the sale value of disposable plastic bags supplied by retailers. The surcharge reflects Zimbabwe\'s environmental policy objectives to reduce single-use plastic waste, mirroring similar fiscal measures adopted in South Africa, Kenya, and other African jurisdictions. Retailers who supply disposable plastic bags at the point of sale must collect and remit the surcharge to ZIMRA. The section defines what constitutes a "disposable plastic bag" and provides exemptions for certain industrial packaging. The surcharge is distinct from VAT: VAT may still apply to the supply of the bags, and the surcharge is calculated on the sale price (inclusive of VAT or exclusive, depending on the Regulations). Non-compliance with section 12H exposes retailers to the penalties under Part VII.',
        tags: ['s12h', 'section 12h', 'plastic bags', 'disposable plastic', 'surcharge', 'environmental levy', 'retailers', 'finance act 2024']
      },
      's19': {
        section: 'section 19',
        title: 'VAT Act s 19 — Goods or Services Acquired Before Incorporation',
        text: 'Section 19 allows a company to claim input tax deductions in respect of goods or services acquired before the company was formally incorporated, provided those goods or services are used in the company\'s taxable activities after incorporation. Without this provision, pre-incorporation input tax would be permanently irrecoverable. Section 19 effectively deems the company to have acquired the goods or services at the time it is registered for VAT. The provision is practically important for start-up businesses, project companies, and special purpose vehicles that incur significant expenditure on capital goods, feasibility studies, or construction activities before they are legally incorporated. Proper documentation of pre-incorporation expenditure — receipts, tax invoices, and proof of subsequent use in taxable activities — is essential to substantiate claims under section 19.',
        tags: ['s19', 'section 19', 'pre-incorporation', 'input tax', 'start-up', 'new company', 'vat claim', 'incorporation']
      },
      's25': {
        section: 'section 25',
        title: 'VAT Act s 25 — Registered Operator to Notify Change of Status',
        text: 'Section 25 requires a registered VAT operator to notify the Commissioner in writing within 21 days of any change in the nature of its business operations that affects its VAT registration status. Such changes include: cessation of the trade; significant changes in the types of supplies made (for example, a shift from taxable to exempt supplies); the operator ceasing to meet the minimum registration threshold; or any other material change prescribed by the Regulations. Failure to comply with the notification obligation in section 25 is a criminal offence under section 62 and may also attract civil penalties. The 21-day notification period is strictly applied by ZIMRA, and operators who delay notification may find themselves in technical breach of the Act even if they subsequently comply. In practice, tax practitioners advise clients to treat section 25 compliance as a matter of routine corporate governance — building review triggers into business change processes.',
        tags: ['s25', 'section 25', 'change of status', 'notification', 'registration', 'cessation', '21 days', 'compliance']
      },
      's26': {
        section: 'section 26',
        title: 'VAT Act s 26 — Liabilities Not Affected by Cessation of Registration',
        text: 'Section 26 provides that the cancellation or cessation of a person\'s VAT registration does not extinguish any VAT obligations that arose while the person was registered. Liabilities for output tax on supplies made during the registration period remain due and payable; input tax claims that were incorrectly made remain subject to recovery; and any outstanding returns or assessments remain enforceable. Section 26 is an important anti-avoidance provision that prevents operators from using deregistration as a mechanism to escape outstanding VAT liabilities. The Commissioner may therefore assess a deregistered operator for VAT in respect of any taxable period during which the operator was registered, subject only to the applicable time limits for assessment under section 31.',
        tags: ['s26', 'section 26', 'deregistration', 'liabilities continue', 'cessation', 'outstanding tax', 'anti-avoidance']
      },
      's29': {
        section: 'section 29',
        title: 'VAT Act s 29 — Special Returns',
        text: 'Section 29 provides for the submission of special VAT returns in circumstances where goods are deemed to be supplied under the deeming provisions of section 7 — for example, where a registered operator is wound up, placed under receivership, or ceases to trade. In those circumstances, the liquidator, receiver, or the operator must file a special return reflecting the deemed supply of any trading stock and capital goods on hand at the time of cessation. The special return is submitted in the prescribed form and within the prescribed period. Section 29 works together with section 8 (time of supply) and section 9 (value of supply) to ensure that the final VAT consequences of cessation are properly accounted for. The Finance Act 2022 clarified the interaction between section 29 and the insolvency provisions of the Insolvency Act.',
        tags: ['s29', 'section 29', 'special returns', 'liquidation', 'insolvency', 'deemed supply', 'winding up', 'cessation']
      },
      's30': {
        section: 'section 30',
        title: 'VAT Act s 30 — Other Returns',
        text: 'Section 30 grants the Commissioner a broad power to require any person to submit a VAT return or provide information relevant to the administration of the Act, even if that person is not a registered VAT operator. This power is exercised by written notice specifying the information required and the deadline for submission. Section 30 is used in practice where ZIMRA requires information from a third party in the course of an audit or investigation — for example, requiring a bank to provide details of payments made to a registered operator, or requiring a commercial landlord to provide details of rental income received from tenants. The section must be read together with the general information-gathering powers in Part X (sections 58 to 61). Non-compliance with a section 30 notice is a criminal offence.',
        tags: ['s30', 'section 30', 'other returns', 'commissioner power', 'third party information', 'audit', 'information gathering']
      },
      's33': {
        section: 'section 33',
        title: 'VAT Act s 33 — Appeals to Fiscal Appeal Court',
        text: 'Section 33 provides that any person aggrieved by a decision of the Commissioner following an objection under section 32 may appeal to the Fiscal Appeal Court. The Fiscal Appeal Court is a specialised tax tribunal established to hear tax disputes independently of the Commissioner. The appeal must be lodged within the prescribed period following notification of the Commissioner\'s determination on objection. The Fiscal Appeal Court may confirm, reduce, increase, or vary the assessment or decision appealed against. Section 33 is the primary judicial review mechanism for VAT disputes in Zimbabwe and is heavily used in practice. Practitioners appearing before the Fiscal Appeal Court must be familiar with the Rules of the Fiscal Appeal Court and the evidential requirements for VAT appeals.',
        tags: ['s33', 'section 33', 'appeal', 'fiscal appeal court', 'tax tribunal', 'objection', 'dispute resolution']
      },
      's34': {
        section: 'section 34',
        title: 'VAT Act s 34 — Appeals Against Decisions of Fiscal Appeal Court',
        text: 'Section 34 provides a further right of appeal from decisions of the Fiscal Appeal Court to the Supreme Court of Zimbabwe. An appeal to the Supreme Court lies only on questions of law, not on findings of fact. This limitation reflects the specialist fact-finding function of the Fiscal Appeal Court and ensures that the Supreme Court is not used as a forum for re-litigating factual disputes. The Supreme Court\'s role is therefore confined to determining whether the Fiscal Appeal Court correctly applied the law to the facts as found. Section 34 is the apex of Zimbabwe\'s domestic VAT dispute resolution process, and Supreme Court decisions on VAT law constitute binding precedent for all lower courts and ZIMRA.',
        tags: ['s34', 'section 34', 'supreme court', 'appeal', 'question of law', 'fiscal appeal court', 'precedent']
      },
      's35': {
        section: 'section 35',
        title: 'VAT Act s 35 — Members of Fiscal Appeal Court Not Disqualified',
        text: 'Section 35 provides that members of the Fiscal Appeal Court are not disqualified from hearing VAT appeals merely because they are subject to VAT liability as registered operators themselves. This provision addresses a potential conflict-of-interest argument that might otherwise disqualify court members who have personal or business interests as VAT operators. The legislature recognised that any suitably qualified tax expert in Zimbabwe is likely to be involved in commerce and therefore likely to be a registered operator, making blanket disqualification unworkable. Section 35 ensures that the Fiscal Appeal Court can function as intended by removing this technical impediment to membership and service.',
        tags: ['s35', 'section 35', 'fiscal appeal court', 'disqualification', 'members', 'conflict of interest', 'court members']
      },
      's36': {
        section: 'section 36',
        title: 'VAT Act s 36 — Payment of Tax Pending Decision on Objection and Appeal',
        text: 'Section 36 (as substituted by Finance Act 8/2022) establishes the "pay now, argue later" principle for VAT: a registered operator who has lodged an objection or appeal against an assessment or decision is not entitled to withhold payment of the disputed tax pending the resolution of the dispute. The full amount of tax assessed (or such portion as determined by the Commissioner) remains due and payable notwithstanding the pending objection or appeal. The section 36 obligation may be suspended only where the operator obtains a formal order from the Fiscal Appeal Court or Supreme Court granting a stay of payment. In practice, the "pay now, argue later" rule places significant cash-flow pressure on operators in dispute with ZIMRA and makes early pre-assessment dispute resolution strategically important.',
        tags: ['s36', 'section 36', 'pay now argue later', 'payment pending appeal', 'objection', 'stay of payment', 'cash flow']
      },
      's37': {
        section: 'section 37',
        title: 'VAT Act s 37 — Burden of Proof',
        text: 'Section 37 places the burden of proof in VAT disputes on the registered operator or taxpayer. Where the issue is whether a supply is zero-rated (section 10) or exempt (section 11), the burden falls on the operator to demonstrate entitlement to the favoured treatment. Where the issue is the quantum of VAT payable or the correctness of an assessment, the operator bears the onus of showing that the assessment is wrong. This is a reversal of the ordinary civil law position, where the party asserting a fact bears the onus of proving it. In practical terms, section 37 means that ZIMRA\'s assessments are presumed correct until the taxpayer disproves them — making proper record-keeping and documentation of taxable and exempt supplies essential to any successful challenge of a ZIMRA VAT assessment.',
        tags: ['s37', 'section 37', 'burden of proof', 'onus', 'taxpayer', 'zero-rated', 'exempt', 'assessment presumed correct']
      },
      's38': {
        section: 'section 38',
        title: 'VAT Act s 38 — Manner in Which Tax Shall Be Paid',
        text: 'Section 38 prescribes how VAT must be paid to ZIMRA. Payment must be made by the due date specified in section 28 (generally the 15th of the month following the end of the tax period). The section specifies the acceptable modes of payment — including electronic transfer, RTGS, or such other methods as ZIMRA may prescribe from time to time through its administrative notices. Section 38 also includes subsection (4a), the breach of which triggers the civil penalty under section 38A where operators misuse fiscal devices (electronically certified point-of-sale registers and fiscalised devices). ZIMRA\'s fiscalisation requirements, which are extensively enforced under section 38 and section 38A, are among the most operationally demanding compliance obligations for retail businesses in Zimbabwe.',
        tags: ['s38', 'section 38', 'payment', 'due date', 'electronic payment', 'fiscal devices', 'rtgs', 'tarms']
      },
      's38a': {
        section: 'section 38A',
        title: 'VAT Act s 38A — Civil Penalty for Breach of Section 38(4a)',
        text: 'Section 38A was inserted in 2019 to address the misuse of fiscal devices by registered operators. A "fiscal device" is an electronically certified point-of-sale register or other electronic receipt-generating device approved by ZIMRA for use in the collection and recording of VAT on retail transactions. Section 38A imposes a specific civil penalty where an operator breaches section 38(4a) — which requires the correct use and non-tampering of approved fiscal devices. The penalty is in addition to any criminal sanction under section 63A and any outstanding VAT. Zimbabwe\'s fiscalisation rollout (phased in from 2010 onwards) has made section 38A a frequently invoked enforcement tool, particularly in the informal retail sector and in cash-intensive businesses such as restaurants, supermarkets, and service stations.',
        tags: ['s38a', 'section 38a', 'fiscal device', 'civil penalty', 'fiscalisation', 'point of sale', 'electronic receipt']
      },
      's39': {
        section: 'section 39',
        title: 'VAT Act s 39 — Penalty and Interest for Failure to Pay Tax When Due',
        text: 'Section 39 provides for the automatic imposition of a penalty and interest where a registered operator fails to pay VAT by the due date under section 28. The penalty is a percentage of the unpaid tax (typically 10% under current Finance Act provisions) and accrues from the date the tax was due. Interest is calculated in accordance with section 46 of the Act. Both the penalty and interest are recoverable as if they were VAT. Section 39 is one of the most practically significant provisions in the Act, as late payment of VAT is extremely common and the cumulative effect of penalty and interest can be substantial. Operators experiencing cash-flow difficulties are strongly advised to engage with ZIMRA before the due date to negotiate payment plans rather than incur automatic section 39 charges.',
        tags: ['s39', 'section 39', 'penalty', 'interest', 'late payment', 'due date', 'automatic penalty', '10 percent']
      },
      's41': {
        section: 'section 41',
        title: 'VAT Act s 41 — Liability for Tax on Certain Past Supplies',
        text: 'Section 41 ensures that VAT remains payable on supplies made in previous tax periods notwithstanding the provisions of any other section of the Act. It is a general saving provision for the Revenue: where any calculation, assessment, or provision might otherwise operate to extinguish a VAT liability on past supplies, section 41 preserves the liability. This provision is important in the context of business restructurings, mergers, and deregistrations, where it might otherwise be argued that the VAT obligations attaching to past supplies have been assumed or extinguished by the restructuring. Section 41 confirms that historical VAT liabilities follow the registered operator and cannot be shed through corporate transactions.',
        tags: ['s41', 'section 41', 'past supplies', 'liability', 'historical vat', 'restructuring', 'anti-avoidance']
      },
      's42': {
        section: 'section 42',
        title: 'VAT Act s 42 — Evidence as to Assessments',
        text: 'Section 42 provides that a copy of any VAT assessment issued by the Commissioner, certified by the Commissioner or an authorised officer, shall be admissible in evidence and shall be prima facie proof of the facts stated in it. This evidential rule significantly assists ZIMRA in recovery proceedings: once a certified copy of the assessment is produced in court, the burden shifts to the taxpayer to rebut its contents. Section 42 must be read together with section 37 (burden of proof) and section 31 (assessments), reinforcing the legal presumption that ZIMRA\'s assessments are correct until challenged and displaced by the taxpayer.',
        tags: ['s42', 'section 42', 'evidence', 'assessment', 'prima facie', 'certified copy', 'court proceedings']
      },
      's43': {
        section: 'section 43',
        title: 'VAT Act s 43 — Security for Tax',
        text: 'Section 43 empowers the Commissioner to require a registered operator to lodge security — such as a bank guarantee, surety bond, or cash deposit — where the operator has been convicted of a VAT offence or has repeatedly failed to pay VAT on time. The security serves as a financial assurance that future VAT obligations will be met. The amount and form of security are determined by the Commissioner having regard to the operator\'s compliance history and the quantum of VAT at risk. Section 43 is a risk-management tool allowing ZIMRA to protect the Revenue without immediately deregistering a persistent non-complier. However, failure to provide the required security within the specified period may result in deregistration under section 24.',
        tags: ['s43', 'section 43', 'security', 'guarantee', 'bond', 'non-compliant operator', 'risk management', 'zimra']
      },
      's45': {
        section: 'section 45',
        title: 'VAT Act s 45 — Interest on Delayed Refunds',
        text: 'Section 45 authorises the Minister to prescribe by regulation the rate of interest payable by the Commissioner on VAT refunds that are not paid within the statutory period. Where ZIMRA fails to pay a refund to which a registered operator is entitled within the prescribed time (generally 30 days after the refund claim has been verified), interest accrues on the outstanding refund amount at the rate prescribed. This provision is an important taxpayer protection mechanism ensuring that the government does not indefinitely defer refunds at no cost. In practice, ZIMRA\'s refund processing times have historically exceeded statutory deadlines, making section 45 interest a significant issue for exporters and other consistently net-refund-position operators.',
        tags: ['s45', 'section 45', 'interest', 'delayed refund', 'refund period', 'taxpayer protection', 'exporters']
      },
      's45a': {
        section: 'section 45A',
        title: 'VAT Act s 45A — Refunds to Exempted Persons',
        text: 'Section 45A was inserted in 2005 to allow certain persons who are exempt from the requirement to register for VAT — such as government departments, approved charities, diplomatic missions, and certain listed organisations — to claim refunds of VAT paid on their acquisitions in Zimbabwe. Unlike registered operators who claim input tax deductions in their VAT returns, exempted persons under section 45A must apply for refunds using the prescribed form, providing details of the VAT paid and the purpose for which the goods or services were acquired. The section reflects the policy that certain public-interest entities should not bear the final economic burden of VAT, but administrative procedures ensure that only qualifying persons and qualifying expenditures receive the refund.',
        tags: ['s45a', 'section 45a', 'exempt persons', 'refund', 'diplomatic', 'charity', 'government department', 'non-registered']
      },
      's46': {
        section: 'section 46',
        title: 'VAT Act s 46 — Calculation of Interest Payable Under This Act',
        text: 'Section 46 provides the formula and methodology for calculating interest on VAT amounts (whether outstanding tax, penalties, or refunds) under the Act. Interest is generally calculated on a compound basis at the rate prescribed by the Minister or the Finance Act. The section ensures uniformity in interest calculations across all provisions of the Act that require interest to be charged or paid — including sections 39 (late payment interest), 44 (refund interest), and 45 (delayed refund interest). Understanding section 46 is important for practitioners who need to quantify the total VAT exposure of a client in a debt-review or audit context, and for ZIMRA officers calculating recovery amounts.',
        tags: ['s46', 'section 46', 'interest calculation', 'compound interest', 'late payment', 'refund interest', 'formula']
      },
      's49': {
        section: 'section 49',
        title: 'VAT Act s 49 — Liability of Agent or Trustee',
        text: 'Section 49 establishes the liability of agents and trustees for VAT obligations. Where a person acts as agent or trustee for a registered operator and withholds VAT collected on the operator\'s behalf, that agent or trustee is personally liable for remitting the tax to ZIMRA. The section is particularly relevant in agency supply chains — where one person supplies goods or services as agent for a disclosed or undisclosed principal — and in trusts where the trustee carries on a trade through the trust. Section 49 works in conjunction with section 50 (liability of principal and agent) and section 52 (assessment of agents) to create a comprehensive framework for VAT responsibility in agency relationships.',
        tags: ['s49', 'section 49', 'agent', 'trustee', 'liability', 'withheld tax', 'agency supply', 'trust']
      },
      's51': {
        section: 'section 51',
        title: 'VAT Act s 51 — Agent May Recover Tax Paid',
        text: 'Section 51 provides a right of recovery to an agent or trustee who has paid VAT to ZIMRA on behalf of a principal. The agent or trustee is entitled to recover the amount of VAT paid from the principal as a debt. This provision ensures that agents are not left out of pocket where they have properly discharged their VAT obligations but the principal has not reimbursed them. Section 51 is important in practice because it clarifies the legal basis for recovery — particularly in disputes between principals and agents about who bears the ultimate economic burden of VAT in agency transactions. It also ensures agents do not delay VAT remittances to ZIMRA for fear of non-recovery from the principal.',
        tags: ['s51', 'section 51', 'agent recovery', 'trustee', 'principal', 'reimbursement', 'agency transaction']
      },
      's52': {
        section: 'section 52',
        title: 'VAT Act s 52 — Assessment of Agent or Trustee',
        text: 'Section 52 empowers the Commissioner to assess an agent or trustee directly for any VAT obligations arising from their role as agent or trustee, whether or not the Commissioner has already assessed the principal. This permits ZIMRA to pursue either or both of an agent and their principal for VAT, which is particularly important where the principal is non-resident, insolvent, or otherwise beyond effective reach of ZIMRA\'s enforcement. Section 52 must be read in conjunction with sections 49 and 50, and reflects the pragmatic enforcement objective of ensuring the Revenue is not prejudiced by the interposition of an agent between ZIMRA and the ultimate economic actor in a supply chain.',
        tags: ['s52', 'section 52', 'assessment', 'agent', 'trustee', 'direct assessment', 'non-resident principal']
      },
      's53': {
        section: 'section 53',
        title: 'VAT Act s 53 — Personal Liability of Public Officer',
        text: 'Section 53 makes the public officer of a company — typically the company secretary or a nominated director — personally liable for the VAT obligations of the company where the company fails to pay VAT and the public officer failed to take all reasonable steps to ensure payment. This personal liability provision is a powerful enforcement tool for ZIMRA and a significant personal risk for directors and company secretaries who allow a company\'s VAT obligations to fall into arrears. The "reasonable steps" standard requires the public officer to demonstrate active compliance management — simply being unaware of non-payment is not a defence if the public officer had the means and opportunity to discover and remedy the default.',
        tags: ['s53', 'section 53', 'public officer', 'personal liability', 'company officer', 'director', 'company secretary', 'default']
      },
      's54': {
        section: 'section 54',
        title: 'VAT Act s 54 — Documents to Be Kept',
        text: 'Section 54 requires every registered operator to keep proper books of account and records sufficient to enable ZIMRA to verify the operator\'s VAT liability. The required records include: all tax invoices issued and received; all credit and debit notes; import entry documents; export documentation; contracts; bank statements; and any other records relevant to the determination of VAT liability. Section 54 is supplemented by section 55 (retention period) and section 57 (computer-based records). ZIMRA has published guidance on the specific records that must be maintained in various industry sectors. In practice, inadequate record-keeping is one of the leading causes of adverse VAT assessments, as ZIMRA may estimate liability under section 31 where records are inadequate.',
        tags: ['s54', 'section 54', 'records', 'books of account', 'documentation', 'tax invoices', 'record keeping', 'compliance']
      },
      's55': {
        section: 'section 55',
        title: 'VAT Act s 55 — Time for Keeping Records',
        text: 'Section 55 specifies the minimum period for which VAT records must be retained by a registered operator. The general rule is that records must be kept for at least six years from the end of the tax period to which they relate. This retention period corresponds to the time limits for ZIMRA to raise assessments under section 31 and to investigate VAT fraud under Part X. Records relating to capital goods, land transactions, and going-concern acquisitions may need to be retained for longer given the extended adjustment periods under sections 17 and 18. Operators who destroy or fail to retain records within the prescribed period commit an offence under section 62 and may face additional penalties under section 66.',
        tags: ['s55', 'section 55', 'retention period', 'six years', 'records', 'time limit', 'assessment period', 'destruction']
      },
      's56': {
        section: 'section 56',
        title: 'VAT Act s 56 — Obligation to Produce Records',
        text: 'Section 56 requires registered operators to produce their VAT records on demand by an authorised ZIMRA officer. The obligation to produce extends to all books, accounts, documents, and electronic records that are relevant to the operator\'s VAT liability. Failure to produce records when demanded is a criminal offence under section 62 and may also result in a ZIMRA estimate assessment under section 31. Section 56 works together with the search and seizure powers in section 61 to give ZIMRA comprehensive access to records during audits and investigations. Operators who store records off-site or with third parties (accountants, data centres) should ensure they can access and produce those records promptly when required.',
        tags: ['s56', 'section 56', 'produce records', 'demand', 'zimra officer', 'audit', 'obligation', 'electronic records']
      },
      's58': {
        section: 'section 58',
        title: 'VAT Act s 58 — General Provisions Regarding Information',
        text: 'Section 58 sets out the general framework for information gathering under Part X of the Act. It defines key concepts including "administration of the Act" (broadly construed to cover all ZIMRA functions relating to VAT) and specifies the standards of confidentiality applicable to information obtained by ZIMRA officers. The section establishes that information obtained in administering the Act may only be used for the purposes of the Act (or as otherwise required by law), and imposes a duty of secrecy on ZIMRA officers who receive confidential taxpayer information. Breach of the secrecy obligation is a criminal offence. Section 58 provides the interpretive foundation for all the information-gathering and access provisions that follow in sections 59 to 61.',
        tags: ['s58', 'section 58', 'information', 'confidentiality', 'secrecy', 'zimra officer', 'taxpayer information', 'part x']
      },
      's59': {
        section: 'section 59',
        title: 'VAT Act s 59 — Furnishing of Information, Documents or Items',
        text: 'Section 59 empowers the Commissioner to issue a formal notice requiring any person to furnish information, documents, or physical items that are relevant to the administration of the Act. The notice must specify what is required and the deadline for compliance. The power is not limited to registered operators — ZIMRA may require information from banks, insurance companies, commercial landlords, freight forwarders, or any other third party who holds relevant information. This broad third-party information power is a cornerstone of ZIMRA\'s audit and anti-evasion strategy. Recipients of section 59 notices who fail to comply commit a criminal offence and may also be subject to a fine under section 65. Legal professional privilege may protect communications between lawyers and clients, but does not protect commercial documents.',
        tags: ['s59', 'section 59', 'information notice', 'third party', 'bank', 'document production', 'anti-evasion', 'compliance']
      },
      's60': {
        section: 'section 60',
        title: 'VAT Act s 60 — Obtaining Information at Certain Premises',
        text: 'Section 60 permits authorised ZIMRA officers to attend at any premises where a registered operator or any relevant person carries on business and to obtain information, inspect records, and examine goods and equipment on those premises. Unlike the general search and seizure powers under section 61 (which require a warrant or special authorisation), section 60 inspections may be conducted during normal business hours without a warrant, provided the officer produces their official identity document. Section 60 inspections are a routine tool in ZIMRA\'s VAT audit programme and are frequently used for compliance checks at retail premises, warehouses, and manufacturing facilities. Operators who obstruct or interfere with a section 60 inspection commit a criminal offence under section 62.',
        tags: ['s60', 'section 60', 'premises inspection', 'zimra officer', 'access', 'business hours', 'audit', 'inspection']
      },
      's61': {
        section: 'section 61',
        title: 'VAT Act s 61 — Powers of Entry, Search, etc.',
        text: 'Section 61 sets out the more extensive enforcement powers of ZIMRA officers including the power to enter and search premises (with a warrant issued by a magistrate), to seize documents and other items, and to take copies of records. A warrant is required before ZIMRA can conduct a search and seizure outside normal business hours or in circumstances where the taxpayer does not consent to the inspection. Section 61 is invoked in cases of suspected serious VAT fraud or evasion, where ZIMRA has reason to believe that evidence might be destroyed or removed if advance notice were given. The exercise of section 61 powers must comply with the constitutional protections against unreasonable searches and seizures under the Constitution of Zimbabwe 2013.',
        tags: ['s61', 'section 61', 'search and seizure', 'warrant', 'magistrate', 'criminal investigation', 'fraud', 'anti-evasion']
      },
      's64': {
        section: 'section 64',
        title: 'VAT Act s 64 — Offences: Increased Penalty on Subsequent Conviction',
        text: 'Section 64 provides for increased criminal penalties where a person is convicted of a VAT offence under the Act for a second or subsequent time. The section reflects the deterrence principle: repeat offenders face a more severe sentencing range than first-time offenders. The increased penalties apply to all offences under Part X including failure to register, failure to submit returns, failure to pay, and failure to produce records. Section 64 is read in conjunction with the specific penalty provisions in sections 62, 63, and 63A to determine the applicable range of penalties for repeat offenders. In practice, a history of VAT convictions significantly increases the risk of deregistration and additional tax assessments under section 66.',
        tags: ['s64', 'section 64', 'repeat offender', 'subsequent conviction', 'increased penalty', 'criminal', 'deterrence']
      },
      's65': {
        section: 'section 65',
        title: 'VAT Act s 65 — Imposition of Fine by Commissioner',
        text: 'Section 65 provides an administrative fine procedure allowing the Commissioner to propose a fine in lieu of criminal prosecution for certain VAT offences. The Commissioner issues a written proposal specifying the offence committed and the amount of the proposed fine. If the person pays the fine within the specified period, they are not liable to be prosecuted for the offence. This administrative settlement mechanism is used for less serious technical offences — such as isolated failures to submit returns or minor irregularities in tax invoices — where prosecution would be disproportionate. Section 65 provides an important compliance incentive by allowing first-time or minor offenders to regularise their position without the stigma and cost of criminal proceedings.',
        tags: ['s65', 'section 65', 'administrative fine', 'settlement', 'in lieu of prosecution', 'compliance', 'minor offence']
      },
      's66': {
        section: 'section 66',
        title: 'VAT Act s 66 — Additional Tax in Case of Evasion',
        text: 'Section 66 empowers the Commissioner to impose additional tax — separate from and in addition to the primary tax liability and any criminal penalties — where it is established that a person has evaded VAT or failed to perform a duty under the Act. The additional tax under section 66 is a civil administrative penalty and may be up to 100% (or such percentage as prescribed) of the unpaid tax where evasion is established. The standard for imposing section 66 additional tax is lower than for criminal prosecution: ZIMRA does not need to prove the offence beyond reasonable doubt. Section 66 is therefore a powerful revenue protection tool and is frequently imposed in audit settlements where ZIMRA has identified suppression of income, falsification of invoices, or under-declaration of output tax.',
        tags: ['s66', 'section 66', 'additional tax', 'evasion', 'civil penalty', 'administrative penalty', '100 percent', 'audit settlement']
      },
      's67': {
        section: 'section 67',
        title: 'VAT Act s 67 — Recovery of Tax from Recipient',
        text: 'Section 67 allows the Commissioner to recover VAT directly from the recipient of a supply where the supplier has evaded or failed to pay the tax charged on that supply. This provision effectively makes the recipient of a supply a secondary target for VAT recovery where the supplier is in default. The rationale is that the recipient has already received the economic benefit of the supply (including any input tax deduction claimed on the basis of the supplier\'s invoice) and it would be inequitable for ZIMRA to bear the loss of the supplier\'s default while the recipient retains the benefit. Section 67 is used primarily in anti-fraud contexts — particularly carousel fraud and missing trader fraud — where suppliers charge VAT to recipients, who claim the input tax, but the suppliers then fail to remit the output tax.',
        tags: ['s67', 'section 67', 'recovery from recipient', 'supplier default', 'carousel fraud', 'missing trader', 'anti-evasion']
      },
      's68': {
        section: 'section 68',
        title: 'VAT Act s 68 — Reporting of Unprofessional Conduct',
        text: 'Section 68 requires ZIMRA officers who become aware of unprofessional conduct by a tax practitioner, accountant, or other professional in the course of administering the VAT Act to report that conduct to the relevant professional body or controlling authority. "Unprofessional conduct" includes advising a client to evade VAT, assisting in the preparation of fraudulent returns, or deliberately providing false information to ZIMRA. Section 68 reflects the policy that professional bodies — such as the Institute of Chartered Accountants of Zimbabwe (ICAZ), the Zimbabwe Institute of Tax Professionals (ZITP), and the Public Accountants and Auditors Board (PAAB) — should be informed of and should sanction misconduct by their members that involves VAT fraud or evasion.',
        tags: ['s68', 'section 68', 'unprofessional conduct', 'tax practitioner', 'icaz', 'zitp', 'reporting', 'professional body']
      },
      's68a': {
        section: 'section 68A',
        title: 'VAT Act s 68A — Interpretation in Part XA (Electronic Tax Administration)',
        text: 'Section 68A is the interpretation provision for Part XA of the Act, which deals with electronic tax administration. It defines key terms used in the electronic administration framework including: "access" (logging onto or using a computer system); "computer" (any electronic data processing system); "digital signature" (a secure electronic identifier); "electronic communication" (any communication transmitted by electronic means); and "user" (any person authorised to use ZIMRA\'s electronic systems). Part XA was inserted to provide the legal framework for ZIMRA\'s e-filing systems including the Tax Administration and Revenue Management System (TaRMS), through which registered operators submit VAT returns and make payments electronically.',
        tags: ['s68a', 'section 68a', 'electronic administration', 'digital signature', 'part xa', 'tarms', 'e-filing', 'definitions']
      },
      's68b': {
        section: 'section 68B',
        title: 'VAT Act s 68B — Use of Electronic Data as Evidence',
        text: 'Section 68B provides that electronic data obtained by ZIMRA in the course of administering the Act is admissible as evidence in any proceedings notwithstanding any other law requiring documents to be in writing or signed. This is essential for the effective use of electronic tax systems in enforcement: ZIMRA\'s TaRMS database records, electronic return data, and digital audit trails can all be produced as evidence in VAT assessments, prosecutions, and civil recovery proceedings. Section 68B resolves any tension between electronic evidence and provisions of the Evidence Act that might otherwise require original paper documents.',
        tags: ['s68b', 'section 68b', 'electronic evidence', 'admissibility', 'tarms', 'data', 'digital records', 'proceedings']
      },
      's68c': {
        section: 'section 68C',
        title: 'VAT Act s 68C — Establishment of Computer Systems',
        text: 'Section 68C authorises the Commissioner to establish, maintain, and operate computer systems for the administration of the Act. This includes the Tax Administration and Revenue Management System (TaRMS) used for e-filing, the fiscalisation system for point-of-sale electronic devices, and any other electronic infrastructure used in tax collection, audit, and compliance monitoring. The section provides the statutory basis for ZIMRA\'s investment in and management of information technology systems. It also allows the Commissioner to enter into agreements with technology service providers for the supply and maintenance of these systems.',
        tags: ['s68c', 'section 68c', 'computer systems', 'tarms', 'e-filing', 'fiscalisation system', 'it infrastructure', 'zimra']
      },
      's68d': {
        section: 'section 68D',
        title: 'VAT Act s 68D — User Agreements',
        text: 'Section 68D permits the Commissioner to prescribe user agreements governing the terms and conditions under which registered operators and other users may access and use ZIMRA\'s electronic systems. User agreements may specify permitted uses, prohibited uses, confidentiality obligations, and the consequences of misuse. All users of TaRMS and other ZIMRA electronic platforms are bound by these agreements. Section 68D ensures that ZIMRA\'s electronic infrastructure is used only for authorised tax purposes and provides a legal framework for addressing misuse or unauthorised access.',
        tags: ['s68d', 'section 68d', 'user agreements', 'tarms', 'terms and conditions', 'access', 'electronic systems']
      },
      's68e': {
        section: 'section 68E',
        title: 'VAT Act s 68E — Registration of Users; Suspension or Cancellation',
        text: 'Section 68E regulates who may register as a user of ZIMRA\'s electronic systems and provides for the suspension or cancellation of user registrations where a user misuses the system or fails to comply with the applicable user agreement or the requirements of the Act. The Commissioner may suspend or cancel a user registration on grounds including: security breaches; misuse of the system to file fraudulent returns; failure to maintain the confidentiality of login credentials; or any other conduct prejudicial to the integrity of the electronic tax administration system. Section 68E is an important cyber-security and data-integrity provision in the context of Zimbabwe\'s ongoing digital tax transformation.',
        tags: ['s68e', 'section 68e', 'user registration', 'suspension', 'cancellation', 'electronic system', 'security', 'tarms']
      },
      's68f': {
        section: 'section 68F',
        title: 'VAT Act s 68F — Digital Signatures',
        text: 'Section 68F sets out the requirements and legal effect of digital signatures used in communications with ZIMRA\'s electronic systems. A digital signature that complies with the requirements of section 68F has the same legal effect as a wet-ink signature on a paper document. The section specifies the standards for the creation, use, and verification of digital signatures, ensuring that electronically submitted VAT returns and other documents are authenticated and non-repudiable. Section 68F must be read together with the Electronic Transactions and Electronic Commerce Act to determine the full legal framework for digital signatures in Zimbabwe\'s tax administration.',
        tags: ['s68f', 'section 68f', 'digital signature', 'electronic signature', 'authentication', 'e-filing', 'legal effect']
      },
      's68g': {
        section: 'section 68G',
        title: 'VAT Act s 68G — Production and Retention of Electronic Documents',
        text: 'Section 68G provides that the production and retention of records in electronic form satisfies any requirement under the Act for documents to be kept in writing or produced to the Commissioner. This clarifies that operators who maintain their VAT records exclusively in electronic form — using accounting software, ERP systems, or cloud-based platforms — are in compliance with the record-keeping obligations under sections 54 to 56. The section also provides rules for the printing and certification of electronic records when they need to be produced as evidence or submitted to ZIMRA in paper form.',
        tags: ['s68g', 'section 68g', 'electronic records', 'retention', 'accounting software', 'erp', 'cloud', 'document production']
      },
      's68h': {
        section: 'section 68H',
        title: 'VAT Act s 68H — Sending and Receipt of Electronic Communications',
        text: 'Section 68H provides rules for when electronic communications to and from ZIMRA are deemed to have been sent and received. Communications to ZIMRA (such as e-filed returns and payment instructions) are generally deemed received when they enter ZIMRA\'s computer system. Communications from ZIMRA (such as assessments and notices) are deemed received when they enter the taxpayer\'s designated electronic address or system. Section 68H resolves potential disputes about whether a return was filed on time or whether a notice was validly served in the context of electronic administration, providing certainty for both ZIMRA and taxpayers.',
        tags: ['s68h', 'section 68h', 'electronic communication', 'deemed received', 'e-filing', 'notice', 'assessment', 'time of receipt']
      },
      's68i': {
        section: 'section 68I',
        title: 'VAT Act s 68I — Obligations, Indemnities and Presumptions re Digital Signatures',
        text: 'Section 68I sets out the obligations of users of digital signatures in communications with ZIMRA, including the duty to keep signing keys confidential and to immediately notify ZIMRA of any suspected compromise of a digital signature. The section also provides indemnities: ZIMRA is not liable for consequences of unauthorised use of a digital signature where the user failed to comply with their security obligations. Presumptions are also established: a document bearing a valid digital signature is presumed to have been sent by the registered signatory, and the signatory cannot deny sending a communication bearing their valid digital signature.',
        tags: ['s68i', 'section 68i', 'digital signature obligations', 'indemnity', 'presumption', 'security', 'user obligations']
      },
      's68j': {
        section: 'section 68J',
        title: 'VAT Act s 68J — Alternatives to Electronic Communication',
        text: 'Section 68J provides that where ZIMRA\'s computer systems are inoperative or inaccessible, the Commissioner may specify alternative means by which taxpayers may comply with their obligations (for example, by submitting paper returns or making manual payments). This provision ensures continuity of compliance obligations even in the event of system failures, cyberattacks, or infrastructure outages. ZIMRA is required to publish notification of system outages and any approved alternative compliance procedures, and taxpayers who comply with those alternatives within the prescribed period are not in default under the Act.',
        tags: ['s68j', 'section 68j', 'system outage', 'alternative communication', 'paper return', 'manual payment', 'continuity']
      },
      's68k': {
        section: 'section 68K',
        title: 'VAT Act s 68K — Unlawful Uses of Computer Systems',
        text: 'Section 68K establishes specific criminal offences relating to the misuse of digital signatures and ZIMRA\'s computer systems. Offences include: using another person\'s digital signature without authorisation; accessing ZIMRA\'s systems without permission; interfering with or altering data in ZIMRA\'s systems; and using fraudulent digital signatures to file false returns or claims. The penalties for section 68K offences are severe — they overlap with and are in addition to any penalties under section 63 (tax evasion) and may attract both imprisonment and substantial fines. Section 68K reflects the global trend towards criminalising cybercrime in the tax administration context.',
        tags: ['s68k', 'section 68k', 'unlawful use', 'computer crime', 'digital signature fraud', 'cybercrime', 'unauthorised access']
      },
      's69': {
        section: 'section 69',
        title: 'VAT Act s 69 — Prices Deemed to Include Tax',
        text: 'Section 69 provides a default rule that any price or consideration charged by a registered operator for a supply is deemed to include VAT unless the parties expressly agree otherwise or unless the VAT Act otherwise provides. This means that if a registered operator quotes a price without specifying whether VAT is included or excluded, the price is treated as VAT-inclusive, and the operator must account for the VAT component embedded in that price. Section 69 protects consumers from being surprised by additional VAT charges on top of quoted prices and ensures that the final price paid includes the full VAT cost. Registered operators who wish to quote VAT-exclusive prices must clearly disclose this on their invoices and contracts.',
        tags: ['s69', 'section 69', 'prices include vat', 'vat inclusive', 'default rule', 'consumer protection', 'price quotation']
      },
      's70': {
        section: 'section 70',
        title: 'VAT Act s 70 — Prices Advertised or Quoted to Include Tax',
        text: 'Section 70 extends the section 69 principle specifically to advertised and publicly quoted prices: any price advertised or quoted for goods or services by a registered operator must include VAT. Operators may not advertise prices exclusive of VAT unless explicitly permitted by ZIMRA guidance. This provision is particularly important for retailers, restaurants, service providers, and any business that publicly displays pricing. Advertising VAT-exclusive prices is a criminal offence under section 62 and exposes the operator to ZIMRA enforcement action. The objective is to ensure full price transparency for consumers, preventing any confusion or deception about the total cost of goods and services.',
        tags: ['s70', 'section 70', 'advertised price', 'vat inclusive', 'consumer protection', 'pricing', 'retail compliance']
      },
      's71': {
        section: 'section 71',
        title: 'VAT Act s 71 — Rounding-Off Tables',
        text: 'Section 71 requires that VAT amounts be calculated and rounded to the nearest cent using ZIMRA\'s prescribed rounding tables. The use of standardised rounding ensures consistency in VAT calculations across all transactions and minimises disputes between operators and ZIMRA over rounding differences. ZIMRA publishes official VAT rounding tables (available in the Government Gazette and on the ZIMRA website) that specify the rounded VAT amount for each unit of sale price. Section 71 is a practical administrative provision that simplifies compliance for cash-register operators and point-of-sale systems, particularly in high-volume retail environments.',
        tags: ['s71', 'section 71', 'rounding', 'rounding tables', 'vat calculation', 'cents', 'point of sale', 'retail']
      },
      's72': {
        section: 'section 72',
        title: 'VAT Act s 72 — Contract Price Variation Due to Change in VAT Rate',
        text: 'Section 72 provides that where the rate of VAT changes after a contract for the supply of goods or services has been concluded, the contract price may be varied to reflect the new rate. This protects both suppliers and recipients from being adversely affected by post-contract VAT rate changes. The section sets out the mechanism for calculating the adjusted price and requires the adjusted price to be reflected in a revised tax invoice. Section 72 was particularly relevant during the periods of VAT rate changes in Zimbabwe (such as the move from 15% to different rates under successive Finance Acts) and continues to be important for long-term supply contracts.',
        tags: ['s72', 'section 72', 'contract variation', 'rate change', 'vat rate', 'price adjustment', 'long-term contract']
      },
      's73': {
        section: 'section 73',
        title: 'VAT Act s 73 — Application of Increased or Reduced Tax Rate',
        text: 'Section 73 provides transitional rules for when a changed VAT rate applies to goods and services where the time of supply (section 8) and the rate change do not coincide neatly. The section clarifies which rate applies where, for example, an invoice is issued before the rate changes but payment is received after, or where goods are partially delivered straddling the rate change. The time-of-supply rules in section 8 normally determine the applicable rate, but section 73 addresses ambiguous cases. This is an important provision in any period of VAT rate change and is frequently examined in professional tax examinations.',
        tags: ['s73', 'section 73', 'rate change', 'transitional', 'time of supply', 'applicable rate', 'rate increase', 'rate decrease']
      },
      's74': {
        section: 'section 74',
        title: 'VAT Act s 74 — Tax Relief to Diplomats and Missions',
        text: 'Section 74 provides for tax relief for diplomatic missions, consular posts, and qualifying international organisations operating in Zimbabwe, and for their diplomatic staff. Qualifying entities and individuals may obtain relief from VAT either by way of a refund under section 45A or by direct exemption under arrangements agreed between the Government of Zimbabwe and the relevant foreign government or international organisation. ZIMRA administers these arrangements and issues guidance on the categories of expenditure for which diplomatic VAT relief may be claimed. Section 74 implements Zimbabwe\'s obligations under the Vienna Convention on Diplomatic Relations and the Vienna Convention on Consular Relations.',
        tags: ['s74', 'section 74', 'diplomats', 'diplomatic missions', 'consular', 'tax relief', 'vienna convention', 'international organisations']
      },
      's75': {
        section: 'section 75',
        title: 'VAT Act s 75 — Forms and Authentication and Service of Documents',
        text: 'Section 75 provides for the prescribing of forms to be used in the administration of the Act, and sets out the rules for authentication and service of documents (notices, assessments, demands) by ZIMRA. Documents may be served personally, by registered post, by electronic transmission, or by such other method as the Commissioner may prescribe. Service by registered post is deemed effective on the day following posting. Section 75 is an administrative provision of significant practical importance, as many VAT obligations depend on the valid service of ZIMRA documents — including assessments (section 31), objection decisions (section 32), and demands for payment (section 38).',
        tags: ['s75', 'section 75', 'forms', 'service of documents', 'notice', 'authentication', 'registered post', 'electronic service']
      },
      's76': {
        section: 'section 76',
        title: 'VAT Act s 76 — Arrangements to Overcome Difficulties or Anomalies',
        text: 'Section 76 grants the Commissioner a broad discretionary power to make such administrative arrangements as may be necessary to overcome practical difficulties or anomalies arising in the application of the Act that the Act does not expressly address. This power is exercised by written arrangement (published as ZIMRA guidance or administrative notice) and is used to provide interpretive certainty in areas where the Act\'s provisions may produce unintended or anomalous results. Section 76 is the source of much of ZIMRA\'s operational guidance on VAT administration and has been used to address issues arising from currency changes, digitisation, new business models, and the introduction of new fiscal devices.',
        tags: ['s76', 'section 76', 'commissioner discretion', 'anomalies', 'administrative arrangement', 'zimra guidance', 'practical difficulty']
      },
      's77': {
        section: 'section 77',
        title: 'VAT Act s 77 — Schemes for Obtaining Undue Tax Benefits',
        text: 'Section 77 is the VAT general anti-avoidance provision. It empowers the Commissioner to disregard any arrangement or transaction (or series of transactions) that has been entered into primarily or wholly for the purpose of obtaining an undue VAT benefit. Where section 77 applies, the Commissioner may determine the VAT liability as if the arrangement had not been entered into, or as if the arrangement had been entered into on terms that reflect the commercial substance of the parties\' relationship. Section 77 captures VAT avoidance schemes including artificial zero-rating arrangements, sham going-concern sales, and invoice manipulation schemes. It works in tandem with section 98 of the Income Tax Act (general anti-avoidance) and gives ZIMRA powerful tools to counteract aggressive VAT planning.',
        tags: ['s77', 'section 77', 'anti-avoidance', 'general anti-avoidance', 'scheme', 'undue benefit', 'sham', 'tax planning']
      },
      's78': {
        section: 'section 78',
        title: 'VAT Act s 78 — Regulations',
        text: 'Section 78 empowers the Minister of Finance to make regulations under the Act by statutory instrument. Regulations made under section 78 include the Value Added Tax (General) Regulations, 2003 (SI 273/2003) and its amendments, which govern the detailed procedural aspects of VAT compliance. The power to make regulations is constrained: regulations must be consistent with the Act and may not impose obligations or penalties not authorised by the Act itself. Key areas governed by Regulations include: the prescribed forms for returns and refund applications; documentation requirements for zero-rated exports; fiscalisation technical standards; and the conditions for voluntary registration. Regulations are gazetted and become law when published in the Government Gazette.',
        tags: ['s78', 'section 78', 'regulations', 'minister', 'si 273/2003', 'statutory instrument', 'delegated legislation']
      },
      's79': {
        section: 'section 79',
        title: 'VAT Act s 79 — Tax Agreements',
        text: 'Section 79 authorises the President of Zimbabwe to conclude tax agreements or conventions with foreign governments or international organisations for the purposes of avoiding double taxation of supplies and providing mutual administrative assistance in VAT administration. This section mirrors section 91 of the Income Tax Act (double taxation agreements for income tax) but applies specifically to indirect taxes. Zimbabwe\'s network of tax agreements under section 79 has grown in line with increased cross-border trade and the need for coordinated VAT administration in the SADC region and beyond. Section 79 agreements may override or supplement the Act\'s provisions in relation to cross-border transactions.',
        tags: ['s79', 'section 79', 'tax agreements', 'double taxation', 'international', 'cross-border', 'sadc', 'president']
      },
      's80': {
        section: 'section 80',
        title: 'VAT Act s 80 — President May Suspend Tax Under Agreement',
        text: 'Section 80 empowers the President to suspend the application of VAT (in whole or in part) in respect of supplies or transactions governed by a tax agreement concluded under section 79. This power is exercised where the terms of an agreement require Zimbabwe to grant VAT relief or exemption to the other contracting state. Suspension orders are published by statutory instrument and take effect when gazetted. Section 80 is an important mechanism for implementing Zimbabwe\'s international tax treaty obligations and ensuring compliance with the terms of economic cooperation agreements with trading partners.',
        tags: ['s80', 'section 80', 'president', 'suspend tax', 'tax agreement', 'international', 'treaty', 'exemption']
      },
      's81': {
        section: 'section 81',
        title: 'VAT Act s 81 — Notice of Variation of Rate of Tax',
        text: 'Section 81 enables the Minister of Finance to publish a notice in the Government Gazette giving effect to a variation in the VAT rate, with the notice taking immediate legal effect from the date of publication pending the passing of the relevant Finance Act. This provision allows the government to implement budget-day rate changes immediately without waiting for the Finance Bill to complete its parliamentary passage — an essential facility in Zimbabwe\'s budget cycle. The notice under section 81 must be confirmed by a Finance Act within a prescribed period; if the Act is not passed, the notice lapses and the prior rate is restored.',
        tags: ['s81', 'section 81', 'rate variation', 'notice', 'budget day', 'minister', 'gazette', 'vat rate change']
      },
      's81a': {
        section: 'section 81A',
        title: 'VAT Act s 81A — Measures to Protect Value Chain Integrity',
        text: 'Section 81A was inserted in 2023 and introduces measures aimed at protecting the integrity and transparency of VAT supply chains and countering unfair competition in the marketplace. It empowers the Commissioner to impose conditions or requirements on registered operators in specific sectors where value chain manipulation or informal competition is a particular risk. The provision enables ZIMRA to implement sector-specific compliance programmes — such as the electronic track-and-trace systems for tobacco, beverages, and other high-risk commodities — that monitor the movement of goods from production to sale and verify that VAT has been correctly charged and paid at each stage of the supply chain.',
        tags: ['s81a', 'section 81a', 'value chain', 'integrity', 'transparency', 'track and trace', 'unfair competition', '2023']
      },
      's81b': {
        section: 'section 81B',
        title: 'VAT Act s 81B — Civil Penalty Orders',
        text: 'Section 81B was inserted in 2023 and introduces a civil penalty order regime, allowing the Commissioner to impose administrative civil penalties (separate from criminal prosecution) for infringements of the Act identified through ZIMRA\'s compliance programmes. Civil penalty orders may be issued for a range of offences including failure to fiscalise, non-compliance with supply chain reporting requirements, and failure to register. The civil penalty is recoverable as a debt due to the State. Section 81B represents a modernisation of ZIMRA\'s enforcement toolkit by providing a fast-track civil enforcement pathway for minor to moderate infringements, reducing the burden on the criminal justice system and enabling swifter resolution of compliance issues.',
        tags: ['s81b', 'section 81b', 'civil penalty order', 'administrative penalty', 'compliance', '2023', 'infringement', 'fiscal device']
      },
      's82': {
        section: 'section 82',
        title: 'VAT Act s 82 — Transitional Matters',
        text: 'Section 82 contains the transitional provisions that governed the changeover from the Sales Tax Act [Chapter 23:08] to the VAT Act. These provisions addressed: the treatment of stocks held on commencement day; input tax credits for pre-commencement purchases; the treatment of contracts concluded under the Sales Tax Act that continued into the VAT era; and the transfer of registration numbers. Although the immediate transitional period has long passed, section 82 retains historical relevance for any disputes involving pre-VAT transactions or for understanding the legislative evolution from sales tax to value added tax in Zimbabwe.',
        tags: ['s82', 'section 82', 'transitional', 'sales tax act', 'commencement', 'historical', 'chapter 23:08', 'pre-vat']
      },
      's83': {
        section: 'section 83',
        title: 'VAT Act s 83 — Act Binding on State; Effect of Exemptions',
        text: 'Section 83 provides that the VAT Act binds the State — meaning that government departments and state entities are subject to VAT on their taxable supplies unless specifically exempted. It also clarifies that exemptions granted under other laws (for example, exemptions from taxes generally) do not automatically operate as exemptions from VAT unless the VAT Act itself grants the exemption or unless the other law expressly states that it applies to VAT. This provision ensures that the scope of VAT is not inadvertently narrowed by general exemption clauses in other legislation.',
        tags: ['s83', 'section 83', 'binding on state', 'government', 'exemption', 'state entities', 'other laws']
      },
      's84': {
        section: 'section 84',
        title: 'VAT Act s 84 — Repeal of Sales Tax Act and Savings',
        text: 'Section 84 repealed the Sales Tax Act [Chapter 23:08] upon the commencement of the VAT Act, but preserved certain rights and obligations that had arisen under the repealed Act. Savings provisions ensure that: assessments issued under the Sales Tax Act remain enforceable; proceedings commenced under that Act may be continued under the VAT Act; and any rights of appeal or objection under the Sales Tax Act are preserved. Section 84 is primarily of historical interest but may be relevant in very old disputes or in academic discussions about the development of Zimbabwe\'s indirect tax system.',
        tags: ['s84', 'section 84', 'repeal', 'sales tax act', 'savings', 'chapter 23:08', 'historical', 'transitional']
      },
      's85': {
        section: 'section 85',
        title: 'VAT Act s 85 — Amendment of Acts',
        text: 'Section 85 is a consequential amendment provision that lists and gives effect to amendments made to other Acts of Parliament as a result of the introduction of VAT. These amendments updated other legislation to replace references to "sales tax" with "value added tax" and to make the necessary consequential adjustments to the legislative framework. Section 85 is a legislative housekeeping provision of historical significance, tracing the ripple effects of the VAT Act across Zimbabwe\'s broader statute book.',
        tags: ['s85', 'section 85', 'amendment', 'consequential', 'other acts', 'legislative', 'statutory reform']
      },
      'first_schedule': {
        section: 'First Schedule',
        title: 'VAT Act — First Schedule (Exemptions from VAT)',
        text: 'The First Schedule to the VAT Act lists goods, services, and certain importations that are exempt from VAT. Exempt supplies include: financial services (banking, insurance, money lending); the letting of residential accommodation in a dwelling; educational services provided by recognised educational institutions; medical and dental services and pharmaceutical products; certain funeral services; basic foodstuffs as listed; and certain public transport services. A registered operator making supplies falling within the First Schedule cannot charge VAT on those supplies and cannot claim input tax deductions in respect of costs incurred exclusively in making those exempt supplies. This is the definitive list of VAT exemptions under the Act — it must not be confused with the Third Schedule (which lists VAT administrative forms) or the zero-rating provisions under section 10.',
        tags: ['first schedule', 'exempt supplies', 'exempt', 'exemption', 'financial services', 'education', 'medical', 'residential accommodation']
      },

      'second_schedule': {
        section: 'Second Schedule',
        title: 'VAT Act — Second Schedule (Zero Rating: Gold Supplies)',
        text: 'The Second Schedule previously specified supplies of gold for export as zero-rated supplies. This Schedule has been repealed and partly restored by subsequent statutory instruments in line with Zimbabwe\'s gold and precious minerals policy. The supply of gold to Fidelity Gold Refinery (FGR) and for export under specified conditions has at various times been zero-rated. The current status of specific gold supply zero-rating should be confirmed against the most recent Finance Act amendments and relevant statutory instruments, as this is an area subject to frequent legislative revision.',
        tags: ['second schedule', 'gold', 'zero rating', 'fidelity gold refinery', 'exports', 'precious minerals']
      },

      'third_schedule': {
        section: 'Third Schedule',
        title: 'VAT Act — Third Schedule (List of VAT Forms)',
        text: 'The Third Schedule to the VAT Act is an administrative schedule that provides a list of the standard forms required for VAT administration — for example, the VAT return form, registration forms, objection forms, and so on. It does not contain substantive tax law. This schedule should not be confused with the list of exempt supplies (which is in the First Schedule) or zero-rating (which is governed by section 10). References to the "Third Schedule" in VAT materials generally concern the prescribed administrative forms used in ZIMRA\'s VAT compliance processes.',
        tags: ['third schedule', 'forms', 'vat forms', 'administrative', 'prescribed forms']
      },

      'fourth_schedule': {
        section: 'Fourth Schedule',
        title: 'VAT Act — Fourth Schedule (Prescribed Amounts)',
        text: 'The Fourth Schedule to the VAT Act specifies monetary thresholds, prescribed amounts, and rates applicable under the Act — for example, registration thresholds and other administrative amounts. It does not list zero-rated supplies (zero-rating is governed by section 10) or exempt supplies (governed by section 11 read with the First Schedule). The prescribed amounts in the Fourth Schedule may be amended by the Finance Act from time to time. Care should be taken to distinguish the VAT Act\'s Fourth Schedule from the similarly numbered schedules in other tax acts.',
        tags: ['fourth schedule', 'prescribed amounts', 'thresholds', 'registration threshold', 'administrative amounts']
      },

      'fifth_schedule': {
        section: 'Fifth Schedule',
        title: 'VAT Act — Fifth Schedule (Rate of Interest)',
        text: 'The Fifth Schedule to the VAT Act sets the prescribed rate of interest applicable to: (a) interest on unpaid VAT (section 39/46) — which accrues from the date the tax was due; and (b) interest on delayed refunds (section 45) — which is payable by ZIMRA where a valid refund is not paid within the prescribed period. The rate prescribed in the Fifth Schedule is a key reference point in VAT dispute resolution, as interest often represents a significant component of a taxpayer\'s total liability or of a refund claim.',
        tags: ['fifth schedule', 'interest rate', 'prescribed rate', 'late payment interest', 'delayed refund interest']
      },


      'r1': {
        section: 'regulation 1',
        title: 'VAT Regulations r 1 — Title and Commencement',
        text: 'Regulation 1 provides the official title and commencement date of the Value Added Tax (General) Regulations, 2003 (SI 273/2003). The Regulations were published as Statutory Instrument 273 of 2003 and came into operation simultaneously with the commencement of the VAT Act. As subsidiary legislation made under the Act\'s regulation-making power in section 78, the Regulations must be read together with the VAT Act and may not be applied in a way that is inconsistent with the Act. The Regulations have been comprehensively amended numerous times to keep pace with changes in the Act, ZIMRA\'s electronic filing systems, and Zimbabwe\'s broader economic environment.',
        tags: ['r1', 'regulation 1', 'si 273/2003', 'vat regulations', 'commencement', 'title', 'statutory instrument']
      },
      'r2': {
        section: 'regulation 2',
        title: 'VAT Regulations r 2 — Interpretation',
        text: 'Regulation 2 provides definitions for terms used in the Regulations that supplement and elaborate on the definitions in section 2 of the Act. Key defined terms include: "prescribed form" (any form published by ZIMRA for use under the Regulations); "tax period" (the period for which a registered operator must account for VAT); and specific references to the categories of operators and supplies addressed in the Regulations. The interpretive provisions in regulation 2 must be read together with section 2 of the Act to obtain a complete understanding of the VAT definitional framework. Where a term is defined in both the Act and the Regulations, the Act\'s definition prevails.',
        tags: ['r2', 'regulation 2', 'interpretation', 'definitions', 'si 273/2003', 'vat regulations']
      },
      'r3': {
        section: 'regulation 3',
        title: 'VAT Regulations r 3 — Prescribed Forms',
        text: 'Regulation 3 specifies the forms prescribed for use under the VAT Act and Regulations. ZIMRA publishes a suite of VAT forms covering registration applications (VAT1), tax period returns (VAT7), refund applications, and various notifications. These forms are revised periodically to align with changes in the Act and ZIMRA\'s electronic systems. Since the introduction of TaRMS (ZIMRA\'s online filing platform), most VAT returns and applications are submitted electronically — either through the TaRMS portal or via approved software interfaces — rendering some paper forms largely redundant. However, certain notifications and applications must still be submitted on paper in the prescribed form.',
        tags: ['r3', 'regulation 3', 'prescribed forms', 'vat1', 'vat7', 'registration form', 'return form', 'tarms']
      },
      'r4': {
        section: 'regulation 4',
        title: 'VAT Regulations r 4 — Registration of Suppliers',
        text: 'Regulation 4 prescribes the detailed procedural requirements for applying for VAT registration under section 23 of the Act. The regulation specifies: the form to be used for registration applications (VAT1); the supporting documents required (including proof of taxable turnover, bank statements, business registration documents, and tax clearance certificates); the procedure for ZIMRA to process and approve the application; and the form and content of the certificate of registration issued upon approval. Regulation 4 also prescribes the periods within which ZIMRA must process registration applications. Failure to comply with the registration procedures in regulation 4 may result in refusal of registration and exposure to the section 62 offence of carrying on a trade without being registered.',
        tags: ['r4', 'regulation 4', 'registration', 'application procedure', 'vat1', 'certificate of registration', 'supporting documents']
      },
      'r4a': {
        section: 'regulation 4A',
        title: 'VAT Regulations r 4A — Display of Certificate of Registration',
        text: 'Regulation 4A requires every registered operator to prominently display their ZIMRA certificate of VAT registration at each place of business. The certificate must be displayed in a location that is clearly visible to customers and to ZIMRA officers conducting compliance inspections. Where a registered operator operates from multiple premises, a separate certificate (or a certified copy) must be displayed at each location. Regulation 4A is one of the most straightforward compliance requirements but is frequently observed to be breached in practice — ZIMRA inspectors routinely check for certificate display as part of their routine compliance visits. Failure to display is a criminal offence under section 62.',
        tags: ['r4a', 'regulation 4a', 'certificate display', 'registration certificate', 'premises', 'compliance inspection', 'visible']
      },
      'r4b': {
        section: 'regulation 4B',
        title: 'VAT Regulations r 4B — Duplicate Certificate of Registration',
        text: 'Regulation 4B sets out the procedure for applying for a duplicate VAT registration certificate where the original has been lost, destroyed, or defaced. The operator must submit a written application to ZIMRA explaining the circumstances of the loss or destruction and providing a declaration that the original certificate is no longer in their possession. ZIMRA will issue a duplicate certificate upon being satisfied with the explanation. The duplicate certificate has the same legal effect as the original and must be displayed in accordance with regulation 4A. There is a prescribed fee for duplicate certificates, payable at the time of application.',
        tags: ['r4b', 'regulation 4b', 'duplicate certificate', 'lost certificate', 'replacement', 'application', 'fee']
      },
      'r5': {
        section: 'regulation 5',
        title: 'VAT Regulations r 5 — Voluntary Registration',
        text: 'Regulation 5 prescribes the conditions and procedures for voluntary VAT registration under section 23 of the Act. An operator whose annual taxable turnover does not exceed the compulsory registration threshold may nonetheless apply for voluntary registration if they reasonably expect their turnover to exceed the threshold within the next twelve months, or if they demonstrate that registration would be commercially beneficial (for example, to enable input tax recovery on substantial capital expenditure). The regulation specifies the evidence that must accompany a voluntary registration application and the conditions under which ZIMRA may refuse voluntary registration or impose conditions on it.',
        tags: ['r5', 'regulation 5', 'voluntary registration', 'threshold', 'capital expenditure', 'below threshold', 'input tax recovery']
      },
      'r6': {
        section: 'regulation 6',
        title: 'VAT Regulations r 6 — Cancellation of Registration',
        text: 'Regulation 6 prescribes the detailed procedures for the cancellation of VAT registration under section 24 of the Act. An operator who no longer meets the threshold for compulsory registration, or who has ceased trading, must apply for cancellation using the prescribed form. The application must include details of the final tax period, any outstanding VAT liabilities, and the disposition of any trading stock on hand at the date of deregistration (which may constitute a deemed supply under section 7). ZIMRA will process the cancellation application and issue a notice of deregistration. The operator\'s obligations under section 26 (liabilities not affected by deregistration) continue after cancellation is granted.',
        tags: ['r6', 'regulation 6', 'cancellation', 'deregistration', 'cessation of trade', 'final return', 'deemed supply']
      },
      'r7': {
        section: 'regulation 7',
        title: 'VAT Regulations r 7 — Change of Status',
        text: 'Regulation 7 prescribes the procedure for notifying ZIMRA of a change in the status of a registered operator under section 25 of the Act. The prescribed notification form must be submitted within 21 days of the change. Changes covered by regulation 7 include: change of trading name; change of business address or contact details; change of accounting basis; change in the nature of supplies made (from taxable to exempt or vice versa); change in ownership; and any other material change to the registration details. ZIMRA may update the register accordingly and, where appropriate, require a new registration application or amend the certificate of registration.',
        tags: ['r7', 'regulation 7', 'change of status', 'notification', '21 days', 'change of name', 'address change', 'accounting basis change']
      },
      'r8': {
        section: 'regulation 8',
        title: 'VAT Regulations r 8 — Returns',
        text: 'Regulation 8 prescribes the form, content, and submission procedures for VAT returns under section 28 of the Act. Returns must be submitted by the 25th day of the month following the end of the relevant tax period (or such other date as ZIMRA may prescribe). The return must include: total output tax charged for the period; total permissible input tax deductions; net VAT payable or refundable; details of zero-rated and exempt supplies; and such other information as ZIMRA may require. Since the introduction of TaRMS, electronic filing of returns is mandatory for most categories of registered operator. Regulation 8 also provides for late filing penalties which accrue automatically under section 39.',
        tags: ['r8', 'regulation 8', 'vat return', 'submission', 'due date', '25th', 'tarms', 'electronic filing', 'output tax', 'input tax']
      },
      'r9': {
        section: 'regulation 9',
        title: 'VAT Regulations r 9 — Exempt Supplies: Specified Goods and Services',
        text: 'Regulation 9 supplements the exemptions listed in section 11 of the Act by specifying additional categories of goods and services that are exempt from VAT. These supplementary exemptions are prescribed by the Minister of Finance and may be added to or removed from the list by amendment of the Regulations. Examples of exemptions under regulation 9 include: certain basic agricultural produce supplied by non-registered farmers; specific educational materials; and certain social welfare services provided by approved organisations. Understanding the full scope of exempt supplies requires reference to both section 11 of the Act and regulation 9, as the two provisions together constitute the complete list of exemptions.',
        tags: ['r9', 'regulation 9', 'exempt supplies', 'specified goods', 'services', 'supplementary exemptions', 'minister', 'basic goods']
      },
      'r10': {
        section: 'regulation 10',
        title: 'VAT Regulations r 10 — Exempt Imports',
        text: 'Regulation 10 lists the categories of goods imported into Zimbabwe that are exempt from import VAT under section 12 of the Act. These import exemptions are additional to any customs duty exemptions and are applied at the point of entry by ZIMRA\'s customs division. Qualifying exempt imports include: goods for use by diplomatic missions; certain capital goods imported under approved investment incentive programmes; humanitarian aid consignments for approved organisations; and such other goods as the Minister may prescribe. Importers wishing to claim import VAT exemption under regulation 10 must present the relevant documentation (including approval letters and exemption certificates) at the port of entry.',
        tags: ['r10', 'regulation 10', 'exempt imports', 'import vat exemption', 'customs', 'diplomatic', 'capital goods', 'humanitarian aid']
      },
      'r11': {
        section: 'regulation 11',
        title: 'VAT Regulations r 11 — Zero Rating: Direct Exports',
        text: 'Regulation 11 prescribes the conditions and documentary requirements for zero-rating the direct export of goods from Zimbabwe under section 10 of the Act. A direct export occurs where the registered operator physically exports the goods and is responsible for removing them from Zimbabwe. To qualify for zero-rating, the operator must: declare the export at the point of departure using the prescribed export entry; obtain ZIMRA export confirmation; retain the confirmed export documents for at least six years; and ensure that the goods have actually left Zimbabwe. ZIMRA\'s electronic customs system (ASYCUDA) generates the export confirmation required under regulation 11. Where an operator cannot produce the required export documentation, the export will be treated as a standard-rated domestic supply.',
        tags: ['r11', 'regulation 11', 'direct export', 'zero rating', 'export documents', 'asycuda', 'customs confirmation', 'removal from zimbabwe']
      },
      'r11a': {
        section: 'regulation 11A',
        title: 'VAT Regulations r 11A — Zero Rating: Indirect Exports',
        text: 'Regulation 11A prescribes the conditions for zero-rating indirect exports — where the purchaser of goods, rather than the registered operator (supplier), is responsible for removing the goods from Zimbabwe. In an indirect export, the supplier delivers goods to the purchaser within Zimbabwe (typically a foreign buyer or a freight forwarder acting for a foreign buyer), who then arranges for their export. Regulation 11A requires the supplier to obtain a copy of the export entry confirmed by ZIMRA customs within a prescribed period after delivery. If the goods are not confirmed as exported within that period, the supply is treated as a domestic standard-rated supply and VAT becomes due.',
        tags: ['r11a', 'regulation 11a', 'indirect export', 'zero rating', 'foreign buyer', 'freight forwarder', 'export confirmation', 'time limit']
      },
      'r12': {
        section: 'regulation 12',
        title: 'VAT Regulations r 12 — Zero Rating: Sale of Going Concern',
        text: 'Regulation 12 provides for the zero-rating of the sale of a going concern where both the seller and the purchaser are registered VAT operators and the business being sold is an income-earning activity that will continue to be operated by the purchaser as a going concern. Zero-rating of going-concern sales prevents a cash-flow burden on purchasers who would otherwise have to fund a 15% VAT charge on the full purchase price. The regulation requires the parties to agree in writing that the transaction qualifies as a going-concern sale before the supply takes place; this written agreement is a documentary prerequisite for zero-rating. ZIMRA audits going-concern sales frequently to ensure that regulation 12 is not misused to convert standard-rated supplies into zero-rated transactions.',
        tags: ['r12', 'regulation 12', 'going concern', 'zero rating', 'sale of business', 'written agreement', 'purchaser registered', 'anti-avoidance']
      },
      'r13': {
        section: 'regulation 13',
        title: 'VAT Regulations r 13 — Zero Rating: Specified Goods and Services',
        text: 'Regulation 13 (repealed and later restored) designates additional categories of goods and services beyond those in section 10 of the Act that are zero-rated. These specified zero-rated goods and services are listed in schedules to the Regulations and have historically included: certain agricultural inputs (seeds, fertilizers, pesticides); basic foodstuffs not covered by section 10; certain pharmaceutical and medical supplies; and educational materials. The Finance Act regularly adjusts the list of specified zero-rated items in response to inflationary pressures and social welfare considerations. Zero-rating specified goods reduces the effective cost of living and production costs for priority sectors.',
        tags: ['r13', 'regulation 13', 'zero rating', 'specified goods', 'agricultural inputs', 'foodstuffs', 'pharmaceutical', 'educational materials']
      },
      'r15': {
        section: 'regulation 15',
        title: 'VAT Regulations r 15 — Zero Rating: Tourism Services',
        text: 'Regulation 15 (repealed and later restored) provides for the zero-rating of specified tourism services supplied to foreign tourists visiting Zimbabwe. The objective is to make Zimbabwe a competitive tourism destination by removing VAT from the cost of tourism packages for international visitors. Qualifying services include: accommodation in licensed tourist facilities; game-drive and safari activities; curio sales to foreign visitors; and other approved tourism experiences. Operators in the tourism sector wishing to zero-rate their supplies must maintain documentation proving that the service was supplied to a qualifying foreign visitor — typically a passport or visa document confirming the visitor\'s non-resident status.',
        tags: ['r15', 'regulation 15', 'tourism', 'zero rating', 'foreign tourists', 'safari', 'accommodation', 'non-resident visitor']
      },
      'r16': {
        section: 'regulation 16',
        title: 'VAT Regulations r 16 — Zero Rating: Production of Documentary Proof',
        text: 'Regulation 16 sets out the documentary proof that registered operators must produce and retain to support claims for zero-rating under the Regulations. The general principle is that zero-rating must be substantiated by objective, verifiable documentation before it can be applied. Depending on the category of zero-rating, required documents may include: customs export entries; shipping bills; confirmed carnet de passage documents; written going-concern agreements; proof of buyer registration; or official tourism authority endorsements. Regulation 16 is a critical compliance provision: operators who cannot produce the required documentary proof lose the right to zero-rating and must account for output tax at the standard rate on the affected supplies.',
        tags: ['r16', 'regulation 16', 'documentary proof', 'zero rating', 'evidence', 'customs documents', 'export entry', 'compliance']
      },
      'r17': {
        section: 'regulation 17',
        title: 'VAT Regulations r 17 — Accounting Basis',
        text: 'Regulation 17 prescribes the circumstances in which a registered operator may adopt the payments basis (cash basis) of accounting for VAT, rather than the standard invoice basis. Under the payments basis, VAT is accounted for when payment is actually received (for output tax) or made (for input tax), rather than when an invoice is issued. The payments basis is generally available only to smaller operators (below a specified turnover threshold) and to certain professional services businesses approved by the Commissioner. The regulation specifies the procedures for applying to adopt the payments basis and the conditions under which ZIMRA may revoke the approval. The choice of accounting basis has significant cash-flow implications for businesses.',
        tags: ['r17', 'regulation 17', 'accounting basis', 'payments basis', 'cash basis', 'invoice basis', 'turnover threshold', 'accrual']
      },
      'r18': {
        section: 'regulation 18',
        title: 'VAT Regulations r 18 — Motor Vehicles',
        text: 'Regulation 18 provides detailed rules on the VAT treatment of motor vehicles, supplementing the general blocked input tax rule in section 16 of the Act. The general rule under section 16 is that input tax on the acquisition of a motor vehicle is blocked (not deductible) unless the vehicle is acquired by a motor dealer for resale, or is used exclusively in the carrying on of a taxable activity that does not involve carrying persons for reward. Regulation 18 clarifies the categories of "commercial vehicles" that are not subject to the input tax block, specifying technical criteria (including weight and passenger-seating capacity) that determine whether a vehicle qualifies for unrestricted input tax deduction. This regulation is of great practical importance for businesses with significant vehicle fleets.',
        tags: ['r18', 'regulation 18', 'motor vehicles', 'input tax block', 'commercial vehicle', 'fleet', 'passenger vehicle', 'blocked input tax']
      },
      'r19': {
        section: 'regulation 19',
        title: 'VAT Regulations r 19 — Export Processing Zones',
        text: 'Regulation 19 sets out the VAT treatment for supplies made in, to, and from Export Processing Zones (EPZs) designated under Zimbabwe\'s investment legislation. Supplies to EPZs from the domestic customs territory are generally treated as zero-rated exports for VAT purposes, while supplies within EPZs between EPZ operators may be outside the scope of VAT. Goods supplied from an EPZ into the domestic customs territory are treated as imports and attract import VAT at the point of entry. Regulation 19 must be read together with the Special Economic Zones Act and the investment incentive frameworks applicable to EPZ operators. The objective is to make EPZs internationally competitive by minimising the VAT burden on export-orientated production.',
        tags: ['r19', 'regulation 19', 'export processing zones', 'epz', 'zero rating', 'import vat', 'customs territory', 'investment incentive']
      },
      'r20': {
        section: 'regulation 20',
        title: 'VAT Regulations r 20 — Interest on Delayed Refunds',
        text: 'Regulation 20 prescribes the rate of interest payable by ZIMRA on delayed VAT refunds under section 45 of the Act. The interest rate is set by the Minister by notice in the Government Gazette and is reviewed periodically. Interest accrues from the date on which the refund became due and payable (typically 30 days after verification of the refund claim) until the date of actual payment. Regulation 20 ensures that the interest rate is kept current and appropriate, preventing the government from obtaining an interest-free loan from taxpayers who are owed refunds. In periods of high inflation or high interest rates in Zimbabwe, the regulation 20 interest rate is an important consideration for operators who are in a persistent net-refund position.',
        tags: ['r20', 'regulation 20', 'interest', 'delayed refund', 'interest rate', 'minister', 'gazette', 'refund claim']
      },
      'r21': {
        section: 'regulation 21',
        title: 'VAT Regulations r 21 — Apportionment of Input Tax',
        text: 'Regulation 21 prescribes the methodology for apportioning input tax where a registered operator makes both taxable and exempt supplies (a "mixed trader"). Input tax on costs attributable solely to taxable supplies is fully deductible; input tax on costs attributable solely to exempt supplies is fully blocked; and input tax on mixed (common) costs must be apportioned. The standard apportionment formula under regulation 21 is the "turnover method": the deductible proportion of mixed input tax equals (taxable turnover) divided by (total turnover). Alternative apportionment methods may be approved by the Commissioner where the standard method produces an inequitable result. The apportionment calculation must be done separately for each tax period and reviewed annually.',
        tags: ['r21', 'regulation 21', 'apportionment', 'input tax', 'mixed trader', 'turnover method', 'taxable supplies', 'exempt supplies', 'formula']
      },
      'r22': {
        section: 'regulation 22',
        title: 'VAT Regulations r 22 — Tax Invoices',
        text: 'Regulation 22 supplements section 20 of the Act by prescribing the detailed content requirements for valid VAT tax invoices. A valid tax invoice must contain: the words "Tax Invoice" prominently displayed; the name and address of the supplier; the VAT registration number of the supplier; the date of the invoice; a description of the goods or services supplied; the quantity of goods supplied; the consideration charged (excluding VAT); the VAT charged; and the consideration inclusive of VAT. For supplies to registered operators, the name and VAT registration number of the recipient must also be shown. A simplified tax invoice may be used for supplies below the threshold prescribed in regulation 22, and need not show all the above details. Non-compliant invoices cannot be used to support input tax deduction claims.',
        tags: ['r22', 'regulation 22', 'tax invoice', 'invoice requirements', 'vat registration number', 'description', 'consideration', 'simplified invoice']
      },
      'r22a': {
        section: 'regulation 22A',
        title: 'VAT Regulations r 22A — Use of Cash Registers',
        text: 'Regulation 22A governs the use of electronic cash registers (ECRs) and point-of-sale systems by registered operators in the retail and service sectors. The regulation requires that qualifying operators use ZIMRA-approved electronic cash registers that generate electronically certified receipts showing the VAT component of each sale. This fiscalisation requirement — progressively rolled out by ZIMRA from 2010 onwards — enables real-time monitoring of retail VAT compliance. Regulation 22A specifies the technical standards for approved cash registers, the approval process for ECR models, the programming requirements for ECRs (including mandatory display of VAT registration numbers and separate VAT amount lines on receipts), and the consequences of non-compliance (civil penalties under section 38A and criminal penalties under section 63A).',
        tags: ['r22a', 'regulation 22a', 'cash register', 'ecr', 'electronic cash register', 'fiscalisation', 'point of sale', 'receipt', 'zimra approved']
      },
      'r23': {
        section: 'regulation 23',
        title: 'VAT Regulations r 23 — Requirements for a Cash Register',
        text: 'Regulation 23 prescribes the technical requirements that an electronic cash register or point-of-sale device must meet to qualify as an approved fiscal device for use under the VAT Act. Requirements include: unique device identification codes registered with ZIMRA; GPRS or internet connectivity for real-time data transmission to ZIMRA servers; non-resettable grand total counters; secure memory modules; and the capacity to generate fiscal receipts in a format prescribed by ZIMRA. Manufacturers and suppliers of cash registers and POS systems must obtain ZIMRA\'s technical approval before their devices may be sold to or used by registered operators. Regulation 23 is the technical backbone of Zimbabwe\'s fiscalisation programme.',
        tags: ['r23', 'regulation 23', 'fiscal device requirements', 'technical standards', 'gprs', 'point of sale', 'zimra approval', 'device specification']
      },
      'r23a': {
        section: 'regulation 23A',
        title: 'VAT Regulations r 23A — Deferment of VAT on Capital Goods',
        text: 'Regulation 23A implements the deferred VAT mechanism for capital goods under section 12A of the Act. It specifies the procedure for applying for deferment: operators must submit a prior application to ZIMRA before importing or acquiring the capital goods; the application must include a detailed description of the capital goods and evidence of their planned use in taxable activities. Where approved, VAT on the qualifying capital goods is deferred for the period prescribed by the Commissioner (generally 12 to 36 months), during which time the operator must commence using the goods in their taxable activity. Deferment is a cashflow facility — it does not represent a VAT exemption, and the deferred VAT ultimately becomes payable at the end of the deferment period.',
        tags: ['r23a', 'regulation 23a', 'deferment', 'capital goods', 'import vat', 'deferred vat', 'application', 'cashflow']
      },
      'r23b': {
        section: 'regulation 23B',
        title: 'VAT Regulations r 23B — Qualification for Deferment of Tax',
        text: 'Regulation 23B sets out the qualification criteria that an operator must satisfy to obtain deferment of VAT on capital goods under regulation 23A and section 12A of the Act. Qualifying criteria include: the operator must be a registered VAT operator in good standing (no outstanding returns or undisputed tax debts); the capital goods must be used exclusively or primarily in taxable activities; the goods must meet the minimum threshold value prescribed by ZIMRA; and the operator must be approved under an investment incentive scheme, hold a valid investment licence, or otherwise qualify under criteria published by the Minister. Regulation 23B is updated periodically to align with Zimbabwe\'s investment promotion policies and ZIMRA\'s compliance risk assessments.',
        tags: ['r23b', 'regulation 23b', 'qualification', 'deferment', 'capital goods', 'good standing', 'investment licence', 'criteria']
      },
      'r23c': {
        section: 'regulation 23C',
        title: 'VAT Regulations r 23C — Conditions for Deferment of Tax',
        text: 'Regulation 23C specifies the ongoing conditions that a deferment-approved operator must comply with during the deferment period. These conditions include: maintaining the approved capital goods in operational use in the stated taxable activities; not selling, leasing, or otherwise disposing of the capital goods without prior ZIMRA approval; submitting quarterly progress reports to ZIMRA on the use of the deferred capital goods; and maintaining such records as ZIMRA may require to verify continued compliance. Where an operator breaches the conditions of deferment, ZIMRA may cancel the deferment approval and immediately demand payment of the deferred VAT together with penalty and interest under section 39. The conditions in regulation 23C are strictly enforced as part of ZIMRA\'s large-taxpayer compliance monitoring programme.',
        tags: ['r23c', 'regulation 23c', 'conditions', 'deferment', 'ongoing compliance', 'disposal restriction', 'quarterly report', 'cancellation']
      },
      'r24': {
        section: 'regulation 24',
        title: 'VAT Regulations r 24 — Remission or Refund: Diplomatic Personnel',
        text: 'Regulation 24 prescribes the procedures for diplomatic personnel and their dependants to obtain remission or refund of VAT paid on personal imports and qualifying domestic purchases in Zimbabwe. To obtain relief, the diplomat must present their official diplomatic identity document (issued by the Ministry of Foreign Affairs) and the relevant diplomatic mission\'s letter of endorsement. The refund application must be submitted within the prescribed period after the purchase. ZIMRA processes diplomatic VAT refunds through a dedicated diplomatic services desk and may require original tax invoices to support the claim. Regulation 24 implements the VAT relief obligations under section 74 of the Act and Zimbabwe\'s obligations under the Vienna Convention on Diplomatic Relations.',
        tags: ['r24', 'regulation 24', 'diplomatic refund', 'diplomat', 'refund procedure', 'vienna convention', 'foreign affairs', 'personal imports']
      },
      'r25': {
        section: 'regulation 25',
        title: 'VAT Regulations r 25 — Refund: Goods for Diplomatic Personnel',
        text: 'Regulation 25 provides for further refund provisions for goods purchased in Zimbabwe by or for diplomatic missions and their personnel, extending the relief framework established in regulation 24. This regulation addresses goods purchased by the mission itself (as opposed to individual diplomatic personnel), including office equipment, vehicles, and supplies used in the official activities of the mission. The mission must apply for refund using the prescribed form, supported by original tax invoices and the mission\'s official purchase order. ZIMRA may limit the quantum or frequency of diplomatic VAT refunds in accordance with the reciprocal arrangements agreed with the relevant foreign government.',
        tags: ['r25', 'regulation 25', 'diplomatic mission refund', 'mission purchases', 'office equipment', 'official activities', 'reciprocal arrangement']
      },
      'r26': {
        section: 'regulation 26',
        title: 'VAT Regulations r 26 — Collection of Tax on Imported Services',
        text: 'Regulation 26 prescribes the procedure for registered operators to account for VAT on imported services (services received from non-resident suppliers outside Zimbabwe) under section 13 of the Act. The registered operator who receives imported services must — if the supplier has not charged Zimbabwean VAT — self-account for the VAT by including it in their VAT return as both an output tax charge and (subject to normal input tax rules) an input tax deduction. This "reverse charge" mechanism ensures that imported services are subject to the same VAT treatment as domestically supplied services. Regulation 26 specifies the prescribed basis for determining the value of the imported services and the period within which they must be declared.',
        tags: ['r26', 'regulation 26', 'imported services', 'reverse charge', 'self-accounting', 'non-resident supplier', 'output tax', 'input tax']
      },
      'r27': {
        section: 'regulation 27',
        title: 'VAT Regulations r 27 — Input Tax Credit for New Registrants',
        text: 'Regulation 27 is a transitional provision that allows persons who become newly registered for VAT to claim input tax credits in respect of goods and services that were acquired before the date of registration but that are used in the operator\'s taxable activities after registration. This transitional input tax claim must be made in the operator\'s first VAT return. The claimable amount is limited to VAT charged on goods still held in stock on the date of registration plus certain pre-registration capital expenditure as prescribed. Original tax invoices are required to support the claim. Regulation 27 prevents new registrants from being permanently disadvantaged by pre-registration expenditure and encourages formalisation into the VAT system.',
        tags: ['r27', 'regulation 27', 'new registrant', 'transitional input tax', 'pre-registration', 'opening stock', 'first return', 'formalisation']
      },
      'r28': {
        section: 'regulation 28',
        title: 'VAT Regulations r 28 — Claim of Input Tax Under Section 15 of the Act',
        text: 'Regulation 28 prescribes the specific procedures and conditions for new registrants to claim input tax credits under section 15 of the Act in their first tax period. The regulation specifies: the documentation required to support the opening input tax claim (original tax invoices, import entry documents, etc.); the format in which the claim must be presented in the first VAT return; and any limitations on the categories of goods or services in respect of which pre-registration input tax may be claimed. Regulation 28 must be read together with regulation 27 to obtain the full picture of the transitional input tax credit framework available to new VAT registrants.',
        tags: ['r28', 'regulation 28', 'input tax claim', 'new registrant', 'first period', 'section 15', 'documentation', 'opening claim']
      },
      'r29': {
        section: 'regulation 29',
        title: 'VAT Regulations r 29 — Claim of Sales Tax Under Repealed Act',
        text: 'Regulation 29 is a historical transitional provision that allowed persons who had paid sales tax under the repealed Sales Tax Act [Chapter 23:08] to claim credit for that sales tax against their VAT obligations in the transitional period following the introduction of VAT. This regulation is now largely spent — the relevant transitional period having passed many years ago — but retains academic significance in understanding how Zimbabwe managed the transition from a sales tax system to a value added tax system. Any residual claims under regulation 29 would be time-barred under the general limitation provisions of the Act.',
        tags: ['r29', 'regulation 29', 'sales tax', 'transitional credit', 'repealed act', 'chapter 23:08', 'historical', 'time-barred']
      },
      'r30': {
        section: 'regulation 30',
        title: 'VAT Regulations r 30 — Registration After Threshold Alteration',
        text: 'Regulation 30 addresses the registration liability of operators whose annual turnover crosses the compulsory registration threshold as a result of the Minister increasing or decreasing that threshold by notice. Where the threshold is raised above a currently registered operator\'s turnover, the operator may apply for deregistration; where the threshold is reduced and an operator previously below the new threshold now exceeds it, they must register within the prescribed period. The regulation also provides schedules of exempt goods and services that supplement the registration threshold framework, ensuring that only genuinely taxable turnover is counted for the purposes of determining registration liability. Regulation 30 ensures that threshold changes are implemented smoothly and that operators respond appropriately to changes in their registration status.',
        tags: ['r30', 'regulation 30', 'threshold', 'registration liability', 'threshold change', 'minister notice', 'compulsory registration', 'turnover']
      },
      'si273': {
        section: 'SI 273/2003',
        title: 'SI 273/2003 — VAT (General) Regulations',
        text: 'Statutory Instrument 273/2003 (Value Added Tax (General) Regulations, 2003) is the principal set of regulations made under the regulation-making powers of the VAT Act. It prescribes: the form and content of VAT returns; the prescribed period for submitting returns; requirements for tax invoices, credit notes, and debit notes; record-keeping obligations; the procedure for voluntary registration; zero-rating rules for exports and going concern sales; and other administrative requirements. The Regulations have been amended several times to align with ZIMRA\'s electronic filing (TaRMS) and fiscalisation requirements.',
        tags: ['si 273/2003', 'si 273', 'regulations', 'vat regulations', 'general regulations', '273/2003']
      }
    }
  },

  /* ════════════════════════════════════════════════════════════════════════
   *  INCOME TAX ACT [CHAPTER 23:06]
   * ════════════════════════════════════════════════════════════════════════ */
  income_tax_act: {
    name: 'Income Tax Act',
    chapter: 'Chapter 23:06',
    shortName: 'ITA',
    aliases: ['income tax act', 'chapter 23:06', '[chapter 23:06]', 'income tax act [chapter 23:06]', 'ita'],
    provisions: {

      'overview': {
        section: 'Overview',
        title: 'Income Tax Act [Chapter 23:06] — Overview',
        text: 'The Income Tax Act [Chapter 23:06] is Zimbabwe\'s primary legislation imposing income tax on the gross income of every person (individual, company, trust, and partnership) who is ordinarily resident in Zimbabwe or who derives income from a Zimbabwean source. The Act defines gross income, lists permissible deductions, and establishes the framework for PAYE (Pay As You Earn), withholding taxes, the presumptive tax regime, and corporate tax. The Finance Act amends the ITA annually to adjust rates, introduce new provisions, and repeal outdated ones.',
        tags: ['income tax act', 'chapter 23:06', 'ita', 'income tax']
      },

      's6': {
        section: 'Section 6',
        title: 'ITA s 6 — Levy of Income Tax',
        text: 'Section 6 is the primary charging provision of the Income Tax Act. It establishes that income tax is levied under the Act on the taxable income of every taxpayer — individual, company, trust, or partnership — who is ordinarily resident in Zimbabwe or who derives income from a Zimbabwean source. The rate of income tax is set by the Finance Act (the Charging Act), which amends section 6 annually through the Third Schedule to set the individual tax rates and through the corporate tax rate applicable to companies.',
        tags: ['s6', 'section 6', 'levy', 'charging provision', 'income tax', 'taxable income']
      },

      's7': {
        section: 'Section 7',
        title: 'ITA s 7 — Calculation of Income Tax',
        text: 'Section 7 provides the rules for calculating the income tax due from a taxpayer. Income tax is calculated by applying the applicable rates (set by the Finance Act, expressed through the tax tables in the Thirteenth Schedule for individuals and a flat rate for companies) to the taxable income of the taxpayer. For individuals, a sliding scale of rates applies under the PAYE and individual assessment framework. Section 7 also provides for tax credits, rebates, and offsets that may be applied to reduce the gross tax liability to the final tax payable.',
        tags: ['s7', 'section 7', 'calculation', 'income tax computation', 'tax rates', 'tax credits', 'rebates']
      },

      's8': {
        section: 'Section 8',
        title: 'ITA s 8 — Interpretation of Terms (including Gross Income)',
        text: 'Section 8 is the interpretation section for the income tax charging provisions. It defines the key terms used in the Act, including the foundational concept of "gross income". Gross income means the total amount received by or accrued to a person from any source, in cash or otherwise, during the year of assessment, excluding amounts of a capital nature. The definition is comprehensive and includes: employment income (salary, wages, fees, commissions, bonuses); business income; investment income (interest, dividends, rent); and deemed income under specific provisions. The critical distinction between revenue receipts (which constitute gross income) and capital receipts (which do not) is established by this section and has been extensively considered in Zimbabwean case law, including in Stannard v Commissioner of Taxes and numerous subsequent decisions.',
        tags: ['s8', 'section 8', 'gross income', 'interpretation', 'accrued', 'received', 'revenue', 'capital', 'year of assessment', 'definitions']
      },

      's10': {
        section: 'Section 10',
        title: 'ITA s 10 — Special Circumstances: Income Deemed to Have Accrued',
        text: 'Section 10 addresses special circumstances in which income is deemed to have accrued to a taxpayer, even where it might not ordinarily be regarded as having been received or accrued in the ordinary sense. Deeming provisions include: income accrued to a trust beneficiary; income retained by a controlled foreign company attributable to a resident shareholder; and certain other constructive receipt scenarios. Section 10 deeming provisions are important anti-avoidance tools that prevent taxpayers from deferring income recognition through the use of intermediary entities or by declining to exercise rights to income.',
        tags: ['s10', 'section 10', 'deemed accrual', 'deemed income', 'trust', 'cfc', 'constructive receipt']
      },

      's14': {
        section: 'Section 14',
        title: 'ITA s 14 — Exemptions from Income Tax',
        text: 'Section 14 lists categories of amounts received or accrued that are exempt from income tax, despite otherwise qualifying as gross income. Key exemptions include: certain government grants and allowances; certain pensions and lump sum payments (supplemented by the First Schedule); interest income of certain qualifying entities; dividends (where otherwise subject to resident shareholders\' tax or non-resident shareholders\' tax, which represent a final withholding tax); and income of approved exempt organisations (such as charitable organisations and public benefit organisations). The Third Schedule to the Act provides a detailed list of further exemptions. Understanding section 14 alongside the Third Schedule is essential for correctly computing taxable income.',
        tags: ['s14', 'section 14', 'exemptions', 'exempt income', 'government grants', 'pensions', 'charitable organisations', 'dividends']
      },

      's15': {
        section: 'Section 15',
        title: 'ITA s 15 — Deductions Allowed in Determination of Taxable Income',
        text: 'Section 15 sets out the general deduction formula and specific permissible deductions for computing taxable income. Expenditure and losses are deductible from gross income if: (1) they are actually incurred; (2) they are in the production of income; and (3) they are not of a capital nature. Section 15 also contains specific permissible deductions (listed in the accompanying schedules), including: capital allowances (wear and tear, initial allowances, special initial allowances); bad debts written off; research and development expenditure; contributions to approved pension and medical aid funds; and repairs to business assets. The Finance Act 2025 amended certain capital allowance rates applicable to qualifying new investments.',
        tags: ['s15', 'section 15', 'deduction', 'general deduction formula', 'production of income', 'capital nature', 'expenditure', 'capital allowances']
      },

      's15_2_a': {
        section: 'Section 15(2)(a)',
        title: 'ITA s 15(2)(a) — Specific Deductions',
        text: 'Section 15(2)(a) lists specific items of expenditure that are deductible in computing taxable income, in addition to the general deduction formula under section 15(1). These include: rent paid for business premises; repairs to business assets; bad debts written off (proved to be bad); contributions to approved pension and medical aid funds; and capital allowances (wear and tear, initial allowances, and special initial allowances for qualifying investments). Each specific deduction has its own conditions and limitations. Section 15(2)(a) must be read together with section 16 (prohibited deductions) to determine the net deductible amount.',
        tags: ['s15(2)(a)', 'section 15(2)(a)', 's15 2 a', 'specific deductions', 'bad debts', 'capital allowances', 'wear and tear', 'pension']
      },

      's16': {
        section: 'Section 16',
        title: 'ITA s 16 — Cases in which No Deduction shall be Made (Prohibited Deductions)',
        text: 'Section 16 contains an exhaustive list of expenditure and losses that are specifically prohibited from deduction, even if they would otherwise satisfy the general deduction formula in section 15. Prohibited deductions include: domestic or private expenditure; expenses relating to the production of exempt income; capital expenditure (except where specifically authorised by section 15); penalties and fines paid to government bodies; income tax itself; expenditure of a capital nature in connection with patents, designs, trade marks or copyrights; and entertainment expenditure beyond the limits permitted by the Act. Understanding section 16 is essential because it overrides section 15 — if an item falls within the prohibition in section 16, it cannot be deducted regardless of its connection to income production.',
        tags: ['s16', 'section 16', 'prohibited deductions', 'domestic expenditure', 'private expenditure', 'fines', 'penalties', 'capital expenditure', 'no deduction']
      },

      's23': {
        section: 'Section 23',
        title: 'ITA s 23 — Transfer Pricing (Non-Arm\'s Length Transactions)',
        text: 'Section 23 addresses the determination of taxable income in circumstances where transactions are conducted at non-arm\'s length prices — notably transactions between associated enterprises (related parties) where the price is above or below the fair market price, and transactions involving certain non-resident exporters of Zimbabwean products. Where the Commissioner considers that such arrangements have the effect of reducing Zimbabwean taxable income, the Commissioner is empowered to substitute the arm\'s length (fair market) price for the actual price in computing taxable income. This is Zimbabwe\'s primary transfer pricing provision, supplemented by the Thirty-Fifth Schedule (Transfer Pricing) introduced by Finance Act amendments to provide detailed transfer pricing rules aligned with OECD guidelines.',
        tags: ['s23', 'section 23', 'transfer pricing', 'arm\'s length', 'non-arm\'s length', 'related party', 'fair market price', 'non-resident exporter']
      },

      's25': {
        section: 'Section 25',
        title: 'ITA s 25 — Deduction of Tax from Dividends (Resident Shareholders\' Tax / Non-Resident Shareholders\' Tax)',
        text: 'Section 25 requires the deduction of tax from dividends paid by Zimbabwean companies. When a company declares a dividend, it must deduct resident shareholders\' tax (RST) or non-resident shareholders\' tax (NRST) — as applicable — from the dividend before payment and remit the withheld tax to ZIMRA. RST and NRST are final withholding taxes: they fully discharge the shareholder\'s income tax liability on the dividend. The applicable rates for RST and NRST are set by the Finance Act in the Ninth Schedule (NRST) and Fifteenth Schedule (RST). Reduced NRST rates may apply under applicable double taxation agreements (DTAs). Companies must submit dividend withholding tax returns to ZIMRA.',
        tags: ['s25', 'section 25', 'dividends', 'resident shareholders tax', 'rst', 'non-resident shareholders tax', 'nrst', 'withholding tax', 'final tax', 'dta']
      },

      's47': {
        section: 'Section 47',
        title: 'ITA s 47 — Additional Assessments',
        text: 'Section 47 empowers the Commissioner-General to raise additional assessments of income tax where a taxpayer has been under-assessed — for example, where income was omitted from a return, where a deduction was incorrectly claimed, or where the Commissioner obtains information that was not reflected in the original assessment. Additional assessments may be raised within the prescribed limitation period (generally six years from the date of the original assessment, extended to indefinitely where fraud or wilful default is involved). A taxpayer may object to an additional assessment within the prescribed period under the objection provisions in the Eleventh Schedule.',
        tags: ['s47', 'section 47', 'additional assessment', 'under-assessment', 'limitation period', 'fraud', 'wilful default', 'commissioner']
      },

      's48': {
        section: 'Section 48',
        title: 'ITA s 48 — Trusts',
        text: 'Section 48 provides for the taxation of trusts in Zimbabwe. Where income is distributed to a beneficiary, it retains its character and is included in the beneficiary\'s gross income. Undistributed trust income (income accumulated or retained by the trustee) is taxed in the hands of the trustee at the applicable rate. Section 48 also addresses vested trusts (where beneficiaries have a right to income) versus discretionary trusts (where the trustee has discretion over distribution). Anti-avoidance provisions prevent the use of trusts to shift income to lower-taxed beneficiaries.',
        tags: ['s48', 'section 48', 'trust', 'trustee', 'beneficiary', 'undistributed income', 'vested trust', 'discretionary trust']
      },

      's63': {
        section: 'Section 63',
        title: 'ITA s 63 — Burden of Proof as to Exemptions, Deductions or Abatements',
        text: 'Section 63 provides that in any proceedings under the Income Tax Act, the burden of proof lies on the taxpayer to establish that any amount is exempt from tax, or that the taxpayer is entitled to any deduction, allowance, or abatement claimed. This reverses the ordinary civil burden of proof (which would require the Commissioner to prove the assessment is correct) and instead requires the taxpayer to affirmatively demonstrate their entitlement to the claimed relief. Section 63 is a fundamental procedural provision: when a taxpayer disputes an assessment or seeks to claim a deduction, they bear the evidentiary burden of proving their case to the satisfaction of the Commissioner or the Fiscal Appeal Court.',
        tags: ['s63', 'section 63', 'burden of proof', 'exemptions', 'deductions', 'abatements', 'onus', 'proof', 'taxpayer burden']
      },

      's69': {
        section: 'Section 69',
        title: 'ITA s 69 — Payment of Tax Pending Decision on Objection and Appeal',
        text: 'Section 69 requires a taxpayer to pay the tax assessed (or such portion as the Commissioner determines) even where an objection or appeal has been lodged and is pending. The lodging of an objection or appeal does not suspend the obligation to pay the assessed tax. However, the taxpayer may apply to the Commissioner (or the Fiscal Appeal Court) for suspension of payment pending the outcome. Where the taxpayer succeeds in an objection or appeal, the overpaid tax is refunded with interest. This provision reflects the general principle that tax collection should not be suspended merely by the lodging of a dispute.',
        tags: ['s69', 'section 69', 'payment pending objection', 'payment pending appeal', 'suspension', 'pay now argue later', 'refund']
      },

      's72': {
        section: 'Section 72',
        title: 'ITA s 72 — Payment of Provisional Tax',
        text: 'Section 72 governs the provisional tax system, under which taxpayers (other than employees subject to PAYE) are required to make advance payments of income tax during the year of assessment rather than paying all tax in arrears at the end of the year. Provisional tax is typically payable in two instalments during the year (the first and second estimates) and a final top-up payment after the end of the year. The instalments are based on the taxpayer\'s estimated taxable income for the year. Failure to pay provisional tax timeously results in the imposition of penalties and interest. Section 72 ensures that the government receives tax revenue throughout the year rather than only after assessment.',
        tags: ['s72', 'section 72', 'provisional tax', 'advance payment', 'instalments', 'estimates', 'ptp']
      },

      's98': {
        section: 'Section 98',
        title: 'ITA s 98 — Tax Avoidance Generally (General Anti-Avoidance)',
        text: 'Section 98 is Zimbabwe\'s general anti-avoidance provision. It empowers the Commissioner-General to disregard, vary, or negate any transaction, operation, scheme, or understanding that has been entered into or carried out solely or mainly for the purpose of avoiding or reducing a tax liability, if it would be just and reasonable to do so. For section 98 to apply, the Commissioner must demonstrate that: (a) there was a transaction; (b) it had the effect of avoiding or reducing tax; and (c) the avoidance was the sole or main purpose. Courts have interpreted "sole or main purpose" restrictively — legitimate commercial arrangements with incidental tax benefits will not ordinarily attract section 98. The section must be distinguished from specific anti-avoidance provisions (such as transfer pricing under section 23) which address particular types of avoidance.',
        tags: ['s98', 'section 98', 'anti avoidance', 'avoidance', 'general anti avoidance', 'gaar', 'scheme', 'tax avoidance', 'sole or main purpose']
      },

      
                's1': {
                    section: 'section 1',
                    title: 'Income Tax Act s 1 — Short Title',
                    text: 'Section 1 of the Income Tax Act [Chapter 23:06] provides the short title of the Act, declaring that it may be cited as the Income Tax Act [Chapter 23:06]. This provision is foundational, as it identifies the legislation by its authoritative name and chapter reference, which all practitioners and taxpayers use when citing the law. Every reference to "the Act" throughout Zimbabwe\'s income tax framework ultimately traces back to this citation provision.',
                    tags: ['s1', 'section 1', 'short title', 'citation', 'income tax act', 'chapter 23:06']
                },
                's2': {
                    section: 'section 2',
                    title: 'Income Tax Act s 2 — Interpretation',
                    text: 'Section 2 is the master interpretation provision of the Income Tax Act, providing definitions for every key term used throughout the legislation. It defines critical concepts such as "affiliate", "agent", "amount", "assessment", "assessed loss", "gross income", "associate", "connected person", and dozens more. The section also establishes cross-referencing rules, incorporating definitions from subsidiary legislation and the Finance Act. Understanding section 2 is indispensable for any analysis of income tax in Zimbabwe, since virtually every operative provision relies on terms defined here.',
                    tags: ['s2', 'section 2', 'interpretation', 'definitions', 'gross income', 'assessed loss', 'affiliate', 'associate']
                },
                's2a': {
                    section: 'section 2A',
                    title: 'Income Tax Act s 2A — When Persons Deemed to be Associates',
                    text: 'Section 2A, inserted in 2014, sets out the circumstances in which one person is treated as an associate of another for income tax purposes. The concept of association is critical because various anti-avoidance and transfer-pricing provisions apply to transactions between associates. The section lists concrete tests: a person acting under another\'s directions, a person who can control the decisions of another, or persons connected through shareholding or family relationships. This provision directly feeds into sections 98A and 98B on income splitting and transfer pricing.',
                    tags: ['s2a', 'section 2A', 'associates', 'associated persons', 'deemed associates', 'anti-avoidance', 'transfer pricing']
                },
                's2b': {
                    section: 'section 2B',
                    title: 'Income Tax Act s 2B — When Person Deemed to Control a Company',
                    text: 'Section 2B provides the deeming tests for when a person, alone or together with associates, is regarded as controlling a company. Control is primarily established through ownership of a majority of voting rights, the ability to appoint a majority of directors, or the ability to direct management. The definition of control is essential to the operation of numerous provisions throughout the Act, including the representative taxpayer rules, the anti-avoidance provisions, and the domestic minimum top-up tax introduced by section 12B.',
                    tags: ['s2b', 'section 2B', 'control', 'company control', 'deemed control', 'associated persons', 'voting rights']
                },
                's5': {
                    section: 'section 5',
                    title: 'Income Tax Act s 5 — Preservation of Secrecy',
                    text: 'Section 5 imposes a strict duty of confidentiality on all officials involved in the administration of the Income Tax Act. Every person employed in tax administration — including ZIMRA officers, assessors, and any person to whom information is disclosed — is bound to keep all taxpayer information confidential. Breach of this secrecy obligation constitutes a criminal offence punishable by fine or imprisonment. This provision underpins the trust relationship between taxpayers and the Revenue Authority and ensures that sensitive financial information disclosed on tax returns and during audits is protected.',
                    tags: ['s5', 'section 5', 'secrecy', 'confidentiality', 'taxpayer information', 'ZIMRA officers', 'privacy']
                },
                's9': {
                    section: 'section 9',
                    title: 'Income Tax Act s 9 — Repealed',
                    text: 'Section 9 of the Income Tax Act has been repealed. The repealed section formerly contained provisions dealing with income accruals in specific circumstances. Where a matter previously governed by section 9 arises, practitioners should refer to the current operative provisions and any transitional savings clauses in the amending legislation. It is important to note the repeal when reviewing historical assessments or disputes that predate the amendment.',
                    tags: ['s9', 'section 9', 'repealed']
                },
                's11': {
                    section: 'section 11',
                    title: 'Income Tax Act s 11 — Special Provisions: Income from Deceased and Insolvent Estates',
                    text: 'Section 11 contains special provisions governing the taxation of income derived from assets forming part of deceased and insolvent estates. It clarifies when such income is to be included in the income of the estate itself rather than the beneficiaries, and how the executor or trustee in insolvency is treated as a representative taxpayer. The section ensures continuity of the tax chain despite the change in legal ownership that follows death or insolvency, preventing income from escaping the tax net during administration of estates.',
                    tags: ['s11', 'section 11', 'deceased estate', 'insolvent estate', 'executor', 'trustee', 'representative taxpayer']
                },
                's12': {
                    section: 'section 12',
                    title: 'Income Tax Act s 12 — Amounts Deemed to Have Accrued from Sources in Zimbabwe',
                    text: 'Section 12 provides the source rules for income tax, setting out the circumstances in which amounts are deemed to accrue from a source within Zimbabwe. This is critical for determining Zimbabwe\'s taxing jurisdiction over non-residents. The section deems income to have a Zimbabwean source when it arises from services rendered in Zimbabwe, property situated in Zimbabwe, or business operations carried on in Zimbabwe. These source rules interact with section 12A and double-taxation agreement provisions in section 92.',
                    tags: ['s12', 'section 12', 'source of income', 'Zimbabwe source', 'deemed accrual', 'non-residents', 'taxing jurisdiction']
                },
                's12a': {
                    section: 'section 12A',
                    title: 'Income Tax Act s 12A — Taxation of Certain Income Deemed to be from a Source in Zimbabwe',
                    text: 'Section 12A, inserted in 2019, extends the source rules to cover certain digital and cross-border service transactions. It ensures that income from services whose economic benefit accrues to persons in Zimbabwe is deemed to have a Zimbabwean source, even where the service provider is located outside the country. This provision is particularly relevant to the digital economy, platform services, and intellectual property licences, addressing the challenge of taxing value created in Zimbabwe by foreign entities operating electronically.',
                    tags: ['s12a', 'section 12A', 'digital economy', 'source of income', 'cross-border services', 'non-residents', '2019 amendment']
                },
                's12b': {
                    section: 'section 12B',
                    title: 'Income Tax Act s 12B — Domestic Minimum Top-Up Tax',
                    text: 'Section 12B, inserted in 2023 in response to the OECD/G20 Pillar Two framework, introduces a Domestic Minimum Top-Up Tax (DMTT) for qualifying multinational enterprise (MNE) groups operating in Zimbabwe. The DMTT ensures that large MNEs pay an effective minimum tax rate of 15% on Zimbabwean-source profits. Where the effective rate falls below 15%, a top-up tax is levied to make up the difference. This provision aligns Zimbabwe with international tax reform efforts to combat base erosion and profit-shifting by large multinational groups.',
                    tags: ['s12b', 'section 12B', 'domestic minimum top-up tax', 'DMTT', 'multinational enterprises', 'pillar two', 'OECD', 'minimum tax', '2023 amendment']
                },
                's13': {
                    section: 'section 13',
                    title: 'Income Tax Act s 13 — Commissioner May Approve Benefit Funds and Medical Aid Societies',
                    text: 'Section 13 grants the Commissioner General of ZIMRA the power to recognise and approve benefit funds and medical aid societies for income tax purposes. Approved funds enjoy favourable tax treatment — contributions made to them by employers and employees may be deductible, and benefits paid out may be exempt or taxed differently. The approval process ensures that only genuine qualifying schemes receive tax concessions. This provision is particularly relevant to employee benefit structures and pension fund planning.',
                    tags: ['s13', 'section 13', 'benefit funds', 'medical aid', 'commissioner approval', 'pension', 'employee benefits', 'exemption']
                },
                's17': {
                    section: 'section 17',
                    title: 'Income Tax Act s 17 — Special Provisions: Hire-Purchase and Similar Agreements',
                    text: 'Section 17 deals with the tax treatment of hire-purchase transactions and other agreements where the transfer of ownership is postponed until after the first passing of possession. The section ensures that income from such arrangements is recognised for tax purposes in a manner consistent with commercial substance, preventing deferral of income recognition through the structuring of sales as hire-purchase rather than outright transfers. It interacts with the general accrual rules in section 8 and the credit sale provisions in section 18.',
                    tags: ['s17', 'section 17', 'hire purchase', 'instalment sales', 'deferred ownership', 'accrual', 'income recognition']
                },
                's18': {
                    section: 'section 18',
                    title: 'Income Tax Act s 18 — Special Provisions: Credit Sales',
                    text: 'Section 18 governs the taxation of credit sales — transactions where goods or services are sold but payment is deferred to a later period. The provision determines when and how the income from such sales accrues for tax purposes, ensuring that deferred payment arrangements do not artificially reduce taxable income in the year of sale. This section complements section 17 on hire-purchase agreements and together they form Zimbabwe\'s income-recognition framework for extended credit transactions.',
                    tags: ['s18', 'section 18', 'credit sales', 'deferred payment', 'income recognition', 'accrual basis', 'instalment']
                },
                's19': {
                    section: 'section 19',
                    title: 'Income Tax Act s 19 — Cross-Border Business Income Apportionment',
                    text: 'Section 19 provides rules for determining the taxable income of persons carrying on business operations that extend beyond Zimbabwe\'s borders. It empowers the Commissioner to apportion income and expenses between the Zimbabwean and foreign components of such businesses, ensuring that only the profit attributable to Zimbabwean activities is subjected to local income tax. This provision is relevant to multinationals with Zimbabwean branches, joint ventures spanning multiple jurisdictions, and businesses with activities in both Zimbabwe and neighbouring states.',
                    tags: ['s19', 'section 19', 'cross-border business', 'income apportionment', 'permanent establishment', 'multinational', 'source rules']
                },
                's19a': {
                    section: 'section 19A',
                    title: 'Income Tax Act s 19A — Non-Resident Companies: Basis of Charge',
                    text: 'Section 19A sets out the basis on which non-resident companies are subject to Zimbabwe company tax. It determines what income of a foreign company is chargeable in Zimbabwe — principally income from a permanent establishment in Zimbabwe or income deemed to have a Zimbabwean source. This provision must be read alongside section 19B (permanent establishment definition) and the relevant double-taxation agreements to determine the full scope of Zimbabwe\'s taxing rights over non-resident companies.',
                    tags: ['s19a', 'section 19A', 'non-resident company', 'company tax', 'basis of charge', 'permanent establishment', 'foreign companies']
                },
                's19b': {
                    section: 'section 19B',
                    title: 'Income Tax Act s 19B — Meaning of "Permanent Establishment"',
                    text: 'Section 19B defines "permanent establishment" (PE) for income tax purposes, closely tracking the OECD Model Convention concept. A PE exists where a non-resident carries on business through a fixed place of business in Zimbabwe — including a branch, office, factory, workshop, or construction site lasting more than six months. The PE concept is the cornerstone of Zimbabwe\'s right to tax non-resident business profits and determines when a foreign entity becomes subject to full domestic taxation rather than withholding taxes.',
                    tags: ['s19b', 'section 19B', 'permanent establishment', 'PE', 'non-resident', 'fixed place of business', 'branch', 'OECD model']
                },
                's20': {
                    section: 'section 20',
                    title: 'Income Tax Act s 20 — Special Provisions: Insurance Business',
                    text: 'Section 20 provides special rules for calculating the taxable income of persons carrying on insurance business. Insurance companies face unique accounting issues — premiums are collected upfront while claims are paid in future years — requiring specific provisions to ensure proper income recognition and deductibility of reserves. Section 20 prescribes how investment income, underwriting profits, and reserve movements are treated for tax purposes, giving the Commissioner power to adjust computations where standard accounting methods would distort taxable income.',
                    tags: ['s20', 'section 20', 'insurance', 'insurance company', 'underwriting', 'reserves', 'taxable income', 'premiums']
                },
                's21': {
                    section: 'section 21',
                    title: 'Income Tax Act s 21 — Special Provisions: Petroleum Operations',
                    text: 'Section 21 contains special income tax rules for petroleum operators — companies engaged in exploration, development, and production of petroleum in Zimbabwe under a petroleum exploration and production agreement. Given the capital-intensive nature of petroleum operations and the long lead times before production revenue materialises, the section provides specific deduction and ring-fencing rules to ensure appropriate taxation of this sector while not discouraging investment.',
                    tags: ['s21', 'section 21', 'petroleum', 'petroleum operations', 'oil and gas', 'ring-fencing', 'exploration', 'production']
                },
                's22': {
                    section: 'section 22',
                    title: 'Income Tax Act s 22 — Special Provisions: Special Mining Lease Operations',
                    text: 'Section 22 provides special income tax rules for holders of special mining leases — large-scale mining operations granted under Zimbabwe\'s Mining Act. These special provisions recognise the unique economics of major mining projects, including accelerated capital allowances and specific treatment of mining royalties and exploration costs. The section must be read alongside section 33 (additional profits tax), section 36 (exemptions for holders of special mining leases), and the relevant finance act rate provisions.',
                    tags: ['s22', 'section 22', 'special mining lease', 'mining', 'mining operations', 'capital allowances', 'ring-fencing']
                },
                's24': {
                    section: 'section 24',
                    title: 'Income Tax Act s 24 — Double-Taxation Agreements: Determination of Taxable Income',
                    text: 'Section 24 gives legislative effect to the taxable income computations required by Zimbabwe\'s double-taxation agreements (DTAs). Where a DTA prescribes a different basis for computing taxable income from the general domestic rules, section 24 authorises such alternative computation, ensuring that treaty obligations are honoured in the domestic tax assessment process. This provision works in conjunction with section 92 (reduction of tax under DTAs) and section 91 (general relief from double taxation).',
                    tags: ['s24', 'section 24', 'double taxation', 'DTA', 'treaty', 'taxable income', 'tax treaty', 'bilateral agreement']
                },
                's25a': {
                    section: 'section 25A',
                    title: 'Income Tax Act s 25A — Registration of Traders: Interpretation',
                    text: 'Section 25A provides the interpretation provision for Part IIIA of the Income Tax Act, which deals with the compulsory registration of traders as taxpayers. It defines "registrable taxpayer" — essentially any trader or business entity that exceeds the threshold for mandatory registration. The registration regime in Part IIIA supplements the broader self-assessment framework by ensuring that all persons carrying on trade in Zimbabwe are brought within the tax administration system.',
                    tags: ['s25a', 'section 25A', 'trader registration', 'registrable taxpayer', 'Part IIIA', 'interpretation']
                },
                's25b': {
                    section: 'section 25B',
                    title: 'Income Tax Act s 25B — Prescription and Registration of Registrable Taxpayers',
                    text: 'Section 25B empowers the Minister of Finance to prescribe, by statutory instrument, the categories of traders who are required to register as taxpayers with ZIMRA. Upon prescription, affected persons must register within the specified period. The registration process requires submission of identifying information and tax details, resulting in the issuance of a Tax Clearance Certificate. This section forms the backbone of ZIMRA\'s taxpayer identification and registration programme.',
                    tags: ['s25b', 'section 25B', 'registration', 'trader registration', 'ZIMRA', 'taxpayer identification', 'tax clearance']
                },
                's25c': {
                    section: 'section 25C',
                    title: 'Income Tax Act s 25C — Penalties for Non-Compliance with Registration',
                    text: 'Section 25C imposes civil penalties on persons who fail to comply with the registration requirements under Part IIIA. A person who is a registrable taxpayer and fails to register by the prescribed deadline is liable to a civil penalty for each day of default. The penalty regime ensures that registration is not merely a formality but carries real consequences for non-compliance, supporting the broader goal of expanding the tax base and reducing the informal economy.',
                    tags: ['s25c', 'section 25C', 'registration penalty', 'non-compliance', 'civil penalty', 'default', 'Part IIIA']
                },
                's25d': {
                    section: 'section 25D',
                    title: 'Income Tax Act s 25D — Savings for Non-Compliance with Registration',
                    text: 'Section 25D provides a savings clause clarifying that failure to register under Part IIIA does not relieve a person of the obligation to pay income tax. Even if a taxpayer never registers, the underlying tax liability accrues and remains enforceable. This provision prevents avoidance of tax through deliberate non-registration, ensuring that the registration requirement does not inadvertently create a loophole whereby unregistered traders escape assessment.',
                    tags: ['s25d', 'section 25D', 'savings clause', 'registration', 'tax liability', 'non-compliance', 'Part IIIA']
                },
                's26': {
                    section: 'section 26',
                    title: 'Income Tax Act s 26 — Non-Resident Shareholders\' Tax',
                    text: 'Section 26 levies a non-resident shareholders\' tax (NRST) on dividends paid by Zimbabwean companies to non-resident shareholders. NRST is a final withholding tax, meaning the dividend recipient has no further income tax liability on the dividend. The rate of NRST is prescribed in the Finance Act and may be reduced by an applicable double-taxation agreement. NRST must be withheld by the paying company before remitting the dividend to the non-resident shareholder, making the company responsible for collection.',
                    tags: ['s26', 'section 26', 'non-resident shareholders tax', 'NRST', 'dividends', 'withholding tax', 'non-residents', 'final tax']
                },
                's28': {
                    section: 'section 28',
                    title: 'Income Tax Act s 28 — Resident Shareholders\' Tax',
                    text: 'Section 28 imposes a resident shareholders\' tax on dividends paid by Zimbabwean companies to resident shareholders. The tax is withheld at source by the paying company at the rate prescribed in the Finance Act. For resident shareholders, the tax operates as a final withholding tax on dividends, so dividend income does not need to be declared in the shareholder\'s income tax return. Understanding the interaction between section 28 and a company\'s deduction for dividends paid is essential for corporate tax planning.',
                    tags: ['s28', 'section 28', 'resident shareholders tax', 'dividends', 'withholding tax', 'resident shareholders', 'final tax', 'dividend withholding']
                },
                's30': {
                    section: 'section 30',
                    title: 'Income Tax Act s 30 — Non-Residents\' Tax on Fees',
                    text: 'Section 30 charges a withholding tax on fees paid to non-resident persons for services that are managed or have their economic benefit realised in Zimbabwe. "Fees" in this context typically include management fees, technical service fees, and consultancy charges. The tax is deducted by the payer before remitting payment and constitutes a final tax for the non-resident recipient. Applicable double-taxation agreement rates may reduce the standard domestic rate prescribed in the Finance Act.',
                    tags: ['s30', 'section 30', 'non-residents tax on fees', 'management fees', 'withholding tax', 'non-residents', 'consultancy fees', 'service fees']
                },
                's31': {
                    section: 'section 31',
                    title: 'Income Tax Act s 31 — Non-Residents\' Tax on Remittances',
                    text: 'Section 31 imposes a withholding tax on remittances made by Zimbabwean companies or branches to non-resident head offices or related parties. This tax is designed to capture the transfer of Zimbabwean-source profits to non-resident entities that do not receive payments in the form of dividends but rather through inter-company transfers, branch profits remittances, or similar mechanisms. The rate is set by the Finance Act and may be modified by an applicable DTA.',
                    tags: ['s31', 'section 31', 'non-residents tax on remittances', 'branch profits', 'remittances', 'withholding tax', 'non-residents', 'repatriation']
                },
                's32': {
                    section: 'section 32',
                    title: 'Income Tax Act s 32 — Non-Residents\' Tax on Royalties',
                    text: 'Section 32 levies a withholding tax on royalties paid by Zimbabwean residents to non-resident recipients. Royalties include payments for the use of intellectual property such as patents, trademarks, copyrights, and know-how. The paying party must withhold the tax before remitting the royalty payment. This section is particularly relevant in the digital economy where royalty payments for software licences, streaming rights, and platform access are common and significant in cross-border transactions.',
                    tags: ['s32', 'section 32', 'non-residents tax on royalties', 'royalties', 'withholding tax', 'intellectual property', 'patents', 'copyright', 'know-how']
                },
                's33': {
                    section: 'section 33',
                    title: 'Income Tax Act s 33 — Additional Profits Tax: Special Mining Lease Areas',
                    text: 'Section 33 imposes an additional profits tax (APT) on profits derived from special mining lease operations in Zimbabwe. This supplementary levy is designed to capture a portion of the economic rent from large-scale mining projects once the investor has achieved a specified rate of return. The APT mechanism ensures that the State shares equitably in the exceptional profits generated from Zimbabwe\'s mineral wealth during periods of high commodity prices or sustained high profitability.',
                    tags: ['s33', 'section 33', 'additional profits tax', 'APT', 'special mining lease', 'mining', 'economic rent', 'resource taxation']
                },
                's34': {
                    section: 'section 34',
                    title: 'Income Tax Act s 34 — Residents\' Tax on Interest',
                    text: 'Section 34 imposes a withholding tax on interest income earned by resident individuals and corporate taxpayers from specified financial instruments and investments. The tax is deducted at source by the payer (banks, building societies, and other financial institutions) and may operate as either a final or provisional tax depending on the nature of the recipient. This provision ensures that passive interest income is brought within the tax net without requiring every interest recipient to lodge a full income tax return solely for that income.',
                    tags: ['s34', 'section 34', 'residents tax on interest', 'interest income', 'withholding tax', 'residents', 'financial institutions', 'passive income']
                },
                's35': {
                    section: 'section 35',
                    title: 'Income Tax Act s 35 — Exemptions for Petroleum Operators and Affiliates',
                    text: 'Section 35 grants specific exemptions from certain taxes imposed by the Income Tax Act to petroleum operators and their affiliates that hold petroleum exploration and production agreements with the Government of Zimbabwe. These exemptions are granted in accordance with the fiscal stability terms agreed in the relevant petroleum agreement and ensure that holders of these special arrangements are not subjected to new or increased taxes beyond those contemplated in their agreement.',
                    tags: ['s35', 'section 35', 'petroleum exemption', 'petroleum operators', 'affiliates', 'fiscal stability', 'tax exemption']
                },
                's36': {
                    section: 'section 36',
                    title: 'Income Tax Act s 36 — Exemptions for Special Mining Lease Holders',
                    text: 'Section 36 provides tax exemptions for holders of special mining leases from certain charges imposed under the Income Tax Act. Similar to the petroleum regime, the exemptions reflect the fiscal terms agreed with the Government at the time the special mining lease was granted. This provision ensures certainty for major mining investors by protecting agreed fiscal terms from subsequent legislative changes that would otherwise apply automatically.',
                    tags: ['s36', 'section 36', 'special mining lease', 'mining exemption', 'fiscal stability', 'mining tax', 'tax exemption']
                },
                's36a': {
                    section: 'section 36A',
                    title: 'Income Tax Act s 36A — Tobacco Levy',
                    text: 'Section 36A imposes the tobacco levy on sales of tobacco in Zimbabwe. The levy is charged on the gross proceeds from the sale of tobacco and is collected at the point of auction or sale. Given that Zimbabwe is a major tobacco producer, this levy is an important revenue source for the fiscus. The section sets out the persons liable to pay the levy, the rate (as prescribed by the Finance Act), and the mechanism for collection and remittance to ZIMRA.',
                    tags: ['s36a', 'section 36A', 'tobacco levy', 'tobacco', 'levy', 'agriculture', 'Zimbabwe Revenue Authority']
                },
                's36b': {
                    section: 'section 36B',
                    title: 'Income Tax Act s 36B — Automated Financial Transactions Tax',
                    text: 'Section 36B, commonly known as the AFTT or "transaction tax", imposes a tax on automated financial transactions processed through banks and financial institutions. The tax applies to electronic transfers, RTGS payments, mobile money transactions, and similar electronic payments above the de minimis threshold. Deducted by the financial institution at the time of the transaction, the AFTT is remitted directly to ZIMRA. This levy was introduced to broaden the revenue base and capture informal economic activity.',
                    tags: ['s36b', 'section 36B', 'automated financial transactions tax', 'AFTT', 'transaction tax', 'electronic payments', 'mobile money', 'RTGS', 'bank levy']
                },
                's36c': {
                    section: 'section 36C',
                    title: 'Income Tax Act s 36C — Presumptive Tax',
                    text: 'Section 36C imposes presumptive tax on informal traders and small-scale operators who fall outside the formal income tax system. Rather than requiring these businesses to maintain full accounts, the presumptive tax is calculated on a simplified basis — typically a flat fee per market stall, taxi, hairdresser chair, or other prescribed indicator of business activity. ZIMRA collects presumptive tax through local authorities and other collection agents. The Twenty-Sixth Schedule to the Act sets out the rates and categories.',
                    tags: ['s36c', 'section 36C', 'presumptive tax', 'informal traders', 'small business', 'simplified tax', 'Twenty-Sixth Schedule', 'market traders']
                },
                's36g': {
                    section: 'section 36G',
                    title: 'Income Tax Act s 36G — Intermediated Money Transfer Tax',
                    text: 'Section 36G imposes the intermediated money transfer tax (IMTT) on electronic money transfers processed through banks, mobile money platforms, and other financial intermediaries. The IMTT is charged as a percentage of the transaction value and is withheld by the financial institution at the point of transfer. This tax has become a significant revenue source in Zimbabwe\'s increasingly digital payment environment. The section specifies exempt transactions (e.g., transactions below the threshold, certain government payments) and the remittance obligations of collecting institutions.',
                    tags: ['s36g', 'section 36G', 'intermediated money transfer tax', 'IMTT', 'electronic transfers', 'mobile money', 'financial institutions', 'transaction tax']
                },
                's36i': {
                    section: 'section 36I',
                    title: 'Income Tax Act s 36I — Property or Insurance Commission Tax',
                    text: 'Section 36I levies a tax on commissions earned from property transactions and insurance intermediary services. Estate agents, insurance brokers, and other commission earners in these sectors are subject to this charge at the rate prescribed in the Finance Act. The section ensures that intermediary income in these sectors — which may otherwise be under-reported — is captured in the revenue base through a withholding mechanism imposed on the payer of the commission.',
                    tags: ['s36i', 'section 36I', 'property commission tax', 'insurance commission', 'estate agents', 'insurance brokers', 'commission income']
                },
                's36j': {
                    section: 'section 36J',
                    title: 'Income Tax Act s 36J — Tax on Non-Executive Directors\' Fees',
                    text: 'Section 36J imposes a withholding tax on fees paid to non-executive directors of Zimbabwean companies. Non-executive director fees are a common form of remuneration that may fall outside the PAYE regime applicable to employees. This section ensures that such fees are subject to tax at source — the company paying the fees must withhold and remit the tax to ZIMRA before the net amount is paid to the director. The rate is prescribed by the Finance Act.',
                    tags: ['s36j', 'section 36J', 'non-executive directors fees', 'directors fees', 'withholding tax', 'board fees', 'company directors']
                },
                's37': {
                    section: 'section 37',
                    title: 'Income Tax Act s 37 — Commissioner\'s Power to Require Returns',
                    text: 'Section 37 authorises the Commissioner General to issue notices requiring taxpayers to submit income tax returns and interim returns. The notice specifies the form of the return, the information required, and the deadline for submission. Where a taxpayer fails to comply with such a notice, the Commissioner may estimate the taxpayer\'s income and raise an estimated assessment under section 45. The power under section 37 is supplemented by the self-assessment obligation in section 37A, which applies independently of whether a notice is issued.',
                    tags: ['s37', 'section 37', 'tax returns', 'notice to file', 'commissioner power', 'returns', 'interim returns', 'ZIMRA']
                },
                's37a': {
                    section: 'section 37A',
                    title: 'Income Tax Act s 37A — Self-Assessment',
                    text: 'Section 37A requires every taxpayer to compute their own tax liability and submit a self-assessment return by the prescribed due date, without waiting for a notice from the Commissioner. Self-assessment is the cornerstone of Zimbabwe\'s income tax system — taxpayers are responsible for the accuracy of their returns, and ZIMRA\'s role is primarily to verify rather than calculate. A self-assessment return that understates tax exposes the taxpayer to additional tax under section 46 and interest under section 97B, making accurate self-assessment essential.',
                    tags: ['s37a', 'section 37A', 'self assessment', 'tax return', 'taxpayer obligation', 'accuracy', 'due date', 'filing']
                },
                's37b': {
                    section: 'section 37B',
                    title: 'Income Tax Act s 37B — Duty to Keep Records',
                    text: 'Section 37B imposes a statutory obligation on taxpayers to maintain adequate records supporting the information disclosed in their tax returns. Records must be kept for the period prescribed by ZIMRA (typically six years) and must be available for inspection on request. Failure to keep proper records is an offence and is also treated as a presumption that the taxpayer\'s income is understated. The record-keeping obligation underpins ZIMRA\'s audit function — without records, it is impossible to verify the accuracy of returns.',
                    tags: ['s37b', 'section 37B', 'record keeping', 'books of account', 'documentation', 'audit', 'six years', 'taxpayer obligation']
                },
                's38': {
                    section: 'section 38',
                    title: 'Income Tax Act s 38 — Income of Minor Children',
                    text: 'Section 38 deems certain income of minor children (persons under 18 years of age) to be income of the parent or guardian for tax purposes. This anti-avoidance rule prevents high-income taxpayers from reducing their tax burden by diverting income-producing assets to their minor children to take advantage of lower tax brackets or personal allowances. The section specifies the types of income subject to this aggregation and provides for the parent to be assessed on the deemed income.',
                    tags: ['s38', 'section 38', 'minor children', 'income splitting', 'parent', 'guardian', 'anti-avoidance', 'income aggregation']
                },
                's39': {
                    section: 'section 39',
                    title: 'Income Tax Act s 39 — Duty to Furnish Further Returns and Information',
                    text: 'Section 39 empowers the Commissioner to require any person to furnish additional returns, statements, or information relevant to a tax assessment or investigation. This information-gathering power extends beyond the person being assessed and includes third parties who may hold relevant information (for example, banks, employers, or business partners). Failure to comply with a section 39 notice is an offence and may also result in an estimated assessment being raised.',
                    tags: ['s39', 'section 39', 'information returns', 'commissioner power', 'information gathering', 'third party information', 'audit powers']
                },
                's41': {
                    section: 'section 41',
                    title: 'Income Tax Act s 41 — Returns as to Shareholdings',
                    text: 'Section 41 requires companies to submit returns disclosing details of their shareholding structure, including the names, addresses, and shareholdings of all shareholders. This return assists ZIMRA in identifying the beneficial owners of income and gains flowing through companies, and supports the enforcement of the non-resident shareholders\' tax, the anti-avoidance provisions, and the transfer pricing rules. Closely-held companies with complex ownership structures are particularly subject to the scrutiny enabled by section 41 returns.',
                    tags: ['s41', 'section 41', 'shareholding returns', 'shareholders', 'beneficial ownership', 'company returns', 'ZIMRA information']
                },
                's44': {
                    section: 'section 44',
                    title: 'Income Tax Act s 44 — Production of Documents and Evidence Under Oath',
                    text: 'Section 44 grants the Commissioner the power to require any person to produce documents, books, accounts, or any other material relevant to a tax investigation or assessment, and to give evidence under oath or affirmation. This coercive information-gathering power is essential to ZIMRA\'s audit and investigation function. The section provides procedural safeguards — the person required to give evidence may not be forced to incriminate themselves — but imposes strong obligations of documentary disclosure. Refusal to comply with a section 44 summons is a criminal offence.',
                    tags: ['s44', 'section 44', 'document production', 'audit powers', 'evidence under oath', 'investigation', 'summons', 'ZIMRA powers']
                },
                's45': {
                    section: 'section 45',
                    title: 'Income Tax Act s 45 — Estimated Assessments',
                    text: 'Section 45 empowers the Commissioner to raise an estimated assessment where a taxpayer fails to submit a return or where the Commissioner has reason to believe that a submitted return understates taxable income. The Commissioner may estimate the taxable income by reference to any available information, including industry comparisons, lifestyle analysis, or prior year returns. An estimated assessment creates an immediate tax liability and shifts the burden of proof to the taxpayer to demonstrate that the estimate is excessive.',
                    tags: ['s45', 'section 45', 'estimated assessment', 'additional assessment', 'ZIMRA powers', 'non-filing', 'burden of proof', 'tax assessment']
                },
                's46': {
                    section: 'section 46',
                    title: 'Income Tax Act s 46 — Additional Tax for Default or Omission',
                    text: 'Section 46 imposes additional tax where a taxpayer fails to submit a return, fails to pay tax on time, or submits a return that omits income. The additional tax is typically calculated as a percentage of the unpaid tax and is separate from the interest charged under section 97B. It operates as a penalty for non-compliance and serves both a punitive and deterrent function. The Commissioner has discretion to remit additional tax in exceptional circumstances, but this discretion is applied conservatively.',
                    tags: ['s46', 'section 46', 'additional tax', 'penalty', 'omission', 'default', 'non-compliance', 'late filing', 'late payment']
                },
                's49': {
                    section: 'section 49',
                    title: 'Income Tax Act s 49 — Amended Assessments of Loss',
                    text: 'Section 49 provides for the Commissioner to issue amended assessments in respect of assessed losses. Where a taxpayer has an assessed loss that has been carried forward, and subsequent information reveals that the original loss computation was incorrect, the Commissioner may amend the assessment to correct the loss figure. This provision ensures that only genuine losses are carried forward to reduce future taxable income, supporting the integrity of the loss carry-forward provisions in section 15.',
                    tags: ['s49', 'section 49', 'amended assessment', 'assessed loss', 'loss carry-forward', 'correction', 'assessment amendment']
                },
                's50': {
                    section: 'section 50',
                    title: 'Income Tax Act s 50 — Adjustment of Tax under Earlier Assessments',
                    text: 'Section 50 deals with the adjustment of tax payable under earlier assessments when the applicable Finance Act changes the charging rate. Where a Finance Act changes the rate of tax with retrospective effect or for a straddle period, section 50 provides the mechanism to recompute the tax due under assessments already raised. This is particularly relevant in years where tax rates change mid-year or where the Finance Bill is enacted after the beginning of the year of assessment.',
                    tags: ['s50', 'section 50', 'adjustment of assessment', 'rate change', 'Finance Act', 'retrospective', 'reassessment']
                },
                's51': {
                    section: 'section 51',
                    title: 'Income Tax Act s 51 — Assessments and Recording Thereof',
                    text: 'Section 51 governs the formal requirements for making and recording income tax assessments. An assessment is not valid unless made in accordance with the Act and properly recorded in ZIMRA\'s assessment records. The section also provides that a certificate issued by the Commissioner purporting to be a copy of an assessment is admissible as evidence of the assessment in any legal proceedings, simplifying ZIMRA\'s enforcement actions. Proper recording of assessments is fundamental to ZIMRA\'s administrative efficiency and accountability.',
                    tags: ['s51', 'section 51', 'assessment', 'recording', 'assessment records', 'certificate', 'evidence', 'ZIMRA administration']
                },
                's52': {
                    section: 'section 52',
                    title: 'Income Tax Act s 52 — Copies of Assessments',
                    text: 'Section 52 requires the Commissioner to provide copies of assessments to taxpayers upon request. A taxpayer is entitled to obtain a copy of any assessment raised against them, and this right is essential for the proper exercise of objection and appeal rights under sections 62-70. The provision of assessment copies ensures transparency in ZIMRA\'s assessment process and enables taxpayers to verify the accuracy of assessments before deciding whether to object.',
                    tags: ['s52', 'section 52', 'copy of assessment', 'taxpayer rights', 'assessment copy', 'transparency', 'objection rights']
                },
                's53': {
                    section: 'section 53',
                    title: 'Income Tax Act s 53 — Representative Taxpayers',
                    text: 'Section 53 identifies the categories of persons who are treated as "representative taxpayers" for income tax purposes — persons who are liable for tax on behalf of others. Representative taxpayers include trustees, executors of deceased estates, liquidators, curators, and agents of non-residents. The concept ensures that income generated in legal entities or arrangements that lack separate legal personality is still assessed and taxed through a responsible representative. This provision is the gateway to the entire representative taxpayer regime in Part VI.',
                    tags: ['s53', 'section 53', 'representative taxpayer', 'trustee', 'executor', 'liquidator', 'agent', 'non-residents', 'Part VI']
                },
                's54': {
                    section: 'section 54',
                    title: 'Income Tax Act s 54 — Liability of Representative Taxpayer',
                    text: 'Section 54 makes the representative taxpayer personally liable for the tax payable in their representative capacity, to the extent of the assets that come into their hands. The liability is co-extensive with the tax due from the person or estate being represented, ensuring that ZIMRA can recover tax from the representative even where the principal no longer holds assets. This provision provides ZIMRA with a powerful enforcement mechanism against the persons actually handling the assets from which tax should be paid.',
                    tags: ['s54', 'section 54', 'representative taxpayer liability', 'personal liability', 'tax recovery', 'trustee liability', 'executor liability']
                },
                's55': {
                    section: 'section 55',
                    title: 'Income Tax Act s 55 — Right of Representative Taxpayer to Indemnity',
                    text: 'Section 55 preserves the representative taxpayer\'s right of indemnity against the person on whose behalf they paid the tax. After paying tax in a representative capacity, the trustee, executor, or agent has a statutory right to recover that amount from the estate or principal. This provision ensures that the economic burden of the tax falls on the correct person and that the representative taxpayer is not permanently out of pocket for discharging the tax liability of another.',
                    tags: ['s55', 'section 55', 'indemnity', 'representative taxpayer', 'recovery', 'reimbursement', 'trustee', 'executor']
                },
                's56': {
                    section: 'section 56',
                    title: 'Income Tax Act s 56 — Personal Liability of Representative Taxpayer',
                    text: 'Section 56 extends the personal liability of representative taxpayers to their own assets in circumstances where they have negligently or wilfully failed to set aside or remit tax. This personal liability provision is a strong incentive for trustees, executors, and agents to prioritise tax obligations when managing estates and trusts. A representative taxpayer who distributes assets to beneficiaries before discharging tax liabilities may become personally liable for the outstanding tax.',
                    tags: ['s56', 'section 56', 'personal liability', 'representative taxpayer', 'personal assets', 'negligence', 'trustee liability', 'enforcement']
                },
                's58': {
                    section: 'section 58',
                    title: 'Income Tax Act s 58 — Power to Appoint Agent',
                    text: 'Section 58 empowers the Commissioner to appoint any person as an agent for a taxpayer and to require that agent to collect tax on ZIMRA\'s behalf. The Commissioner may appoint an agent where a taxpayer owes tax that has not been paid and the Commissioner has identified a person who holds money on behalf of the taxpayer (for example, a bank holding funds in the taxpayer\'s account, a debtor owing the taxpayer money, or an employer owing the taxpayer salary). The agent is legally obliged to comply with the appointment and remit the collected funds directly to ZIMRA.',
                    tags: ['s58', 'section 58', 'appointment of agent', 'tax recovery', 'enforcement', 'third party collection', 'ZIMRA powers', 'garnishee']
                },
                's61': {
                    section: 'section 61',
                    title: 'Income Tax Act s 61 — Public Officer of Companies',
                    text: 'Section 61 requires every company carrying on business in Zimbabwe to appoint a public officer who is responsible for the company\'s income tax compliance. The public officer must be resident in Zimbabwe and must be a person approved by ZIMRA. The public officer is the primary point of contact between the company and ZIMRA for all tax matters, is personally responsible for ensuring the company lodges returns and pays taxes, and may be personally liable for the company\'s tax obligations in cases of default.',
                    tags: ['s61', 'section 61', 'public officer', 'company officer', 'tax compliance', 'company representative', 'ZIMRA contact', 'corporate taxpayer']
                },
                's62': {
                    section: 'section 62',
                    title: 'Income Tax Act s 62 — Time and Manner of Lodging Objections',
                    text: 'Section 62 sets out the procedural requirements for a taxpayer to object to a ZIMRA assessment. An objection must be lodged within 30 days of receiving the notice of assessment (or such longer period as the Commissioner may allow), must be in writing, must state the grounds of objection clearly, and must be accompanied by supporting documentation. Failure to comply with these requirements may render the objection invalid. Understanding the section 62 requirements is the first step in any income tax dispute resolution process.',
                    tags: ['s62', 'section 62', 'objection', 'notice of objection', 'time limit', '30 days', 'grounds of objection', 'tax dispute']
                },
                's64': {
                    section: 'section 64',
                    title: 'Income Tax Act s 64 — Special Court for Income Tax Appeals',
                    text: 'Section 64 establishes the Special Court for Income Tax Appeals and defines its jurisdiction and procedure. The Special Court hears appeals against ZIMRA assessments and decisions, providing taxpayers with an independent forum to challenge ZIMRA\'s determinations. The court comprises a judge and two assessors with relevant expertise, and its proceedings are less formal than regular High Court proceedings. Decisions of the Special Court are binding on the parties but may be appealed further to the Supreme Court under section 66.',
                    tags: ['s64', 'section 64', 'special court', 'income tax appeals', 'tax court', 'appeals', 'judiciary', 'tax disputes']
                },
                's65': {
                    section: 'section 65',
                    title: 'Income Tax Act s 65 — Appeals from Commissioner to High Court or Special Court',
                    text: 'Section 65 provides for appeals from the Commissioner\'s determination of an objection to either the High Court or the Special Court for Income Tax Appeals. The taxpayer has the right to choose between these forums when challenging a decision on their objection. Each forum has different procedural rules and cost implications, and the choice of forum can significantly influence the conduct of the appeal. Most income tax appeals are heard in the Special Court given its specialised expertise.',
                    tags: ['s65', 'section 65', 'appeals', 'High Court', 'Special Court', 'tax appeal', 'commissioner decision', 'objection outcome']
                },
                's66': {
                    section: 'section 66',
                    title: 'Income Tax Act s 66 — Appeals to Supreme Court',
                    text: 'Section 66 provides for further appeals from the High Court or Special Court to the Supreme Court on questions of law. An appeal to the Supreme Court on a question of fact (as opposed to law) requires leave of court. The Supreme Court is the final arbiter on income tax law issues, and its decisions form binding precedent for all lower courts, the Special Court, and ZIMRA. Landmark Supreme Court decisions on income tax matters are an essential part of Zimbabwe\'s tax jurisprudence.',
                    tags: ['s66', 'section 66', 'Supreme Court', 'appeal on law', 'final appeal', 'tax precedent', 'higher courts', 'judiciary']
                },
                's69': {
                    section: 'section 69',
                    title: 'Income Tax Act s 69 — Payment of Tax Pending Objection or Appeal',
                    text: 'Section 69 requires a taxpayer to pay the tax assessed by ZIMRA even while an objection or appeal is pending, unless the Commissioner consents to suspension of payment or a court orders a stay. This provision prevents taxpayers from using the objection and appeal process as a mechanism to delay payment indefinitely. Interest under section 97B continues to accrue on unpaid tax during the objection period. Where the taxpayer ultimately succeeds in their objection or appeal, the overpaid tax is refunded with interest.',
                    tags: ['s69', 'section 69', 'payment pending objection', 'payment pending appeal', 'suspension of payment', 'tax enforcement', 'interest']
                },
                's71': {
                    section: 'section 71',
                    title: 'Income Tax Act s 71 — Appointment of Day and Place for Payment',
                    text: 'Section 71 specifies the dates and places at which income tax must be paid. The Commissioner may by notice specify the due date for payment, the ZIMRA offices or bank accounts to which payment must be made, and the forms or references to be used when remitting tax. Electronic payment through ZIMRA\'s online portal and approved banking institutions are the primary payment mechanisms in modern practice. Late payment attracts interest under section 97B and additional tax under section 46.',
                    tags: ['s71', 'section 71', 'payment of tax', 'due date', 'payment venue', 'ZIMRA payment', 'remittance', 'tax due date']
                },
                's73': {
                    section: 'section 73',
                    title: 'Income Tax Act s 73 — Payment of Employees\' Tax (PAYE)',
                    text: 'Section 73 implements the Pay-As-You-Earn (PAYE) system, requiring employers to deduct income tax from employees\' remuneration and remit it to ZIMRA on a monthly basis. The PAYE system is administered in detail by the Thirteenth Schedule to the Act, which sets out the tax tables, deductions, and calculation methods. Section 73 makes the employer liable for tax that should have been withheld but was not, regardless of whether the employee has paid or will pay the tax. Employers who fail to deduct or remit PAYE are personally liable for the shortfall.',
                    tags: ['s73', 'section 73', 'PAYE', 'employees tax', 'withholding', 'employer obligations', 'Thirteenth Schedule', 'employment tax', 'payroll tax']
                },
                's77': {
                    section: 'section 77',
                    title: 'Income Tax Act s 77 — Recovery of Tax',
                    text: 'Section 77 declares that income tax unpaid by the due date constitutes a debt owed to the State and may be recovered by ZIMRA as a civil debt. ZIMRA may institute civil proceedings in any court of competent jurisdiction, appoint a collection agent under section 58, or issue a garnishee order against a third party holding the taxpayer\'s funds. The section also provides that costs of recovery proceedings are recoverable from the taxpayer. The combination of section 77 and ZIMRA\'s agent-appointment powers under section 58 gives the Revenue Authority a comprehensive suite of collection tools.',
                    tags: ['s77', 'section 77', 'recovery of tax', 'tax debt', 'enforcement', 'civil proceedings', 'garnishee', 'ZIMRA powers']
                },
                's80': {
                    section: 'section 80',
                    title: 'Income Tax Act s 80 — Withholding from State Contracts',
                    text: 'Section 80 requires the State, statutory corporations, and local authorities to withhold a percentage of amounts payable under contracts with service providers and contractors, and to remit that withheld amount directly to ZIMRA. This withholding at source mechanism prevents contractors from receiving full payment without satisfying their tax obligations. Contractors must produce a valid Tax Clearance Certificate (see section 80A) to demonstrate compliance; failure to do so results in the withholding being applied.',
                    tags: ['s80', 'section 80', 'withholding from state contracts', 'government contractors', 'tax clearance', 'withholding at source', 'procurement']
                },
                's80a': {
                    section: 'section 80A',
                    title: 'Income Tax Act s 80A — Tax Clearance Certificate',
                    text: 'Section 80A requires that persons applying for licences, registrations, or certain contracts with the State produce a valid Tax Clearance Certificate (TCC) issued by ZIMRA. A TCC confirms that the holder is registered for tax and is up to date with their obligations. The requirement applies to business registrations, professional licences, government tenders, and property transfers, effectively making tax compliance a prerequisite for engaging in many formal economic activities in Zimbabwe.',
                    tags: ['s80a', 'section 80A', 'tax clearance certificate', 'TCC', 'compliance', 'licensing', 'government procurement', 'ZIMRA clearance']
                },
                's91': {
                    section: 'section 91',
                    title: 'Income Tax Act s 91 — Relief from Double Taxation',
                    text: 'Section 91 provides the legal framework for Zimbabwe to enter into double-taxation agreements (DTAs) with other countries and for such agreements to have force of law. A DTA prevents income from being taxed twice — once in the country where it arises and again in the country of the recipient\'s residence. Zimbabwe has concluded DTAs with several countries including South Africa, the United Kingdom, France, and various other jurisdictions. Where a DTA applies, its provisions override the domestic rules in the Income Tax Act to the extent of any inconsistency.',
                    tags: ['s91', 'section 91', 'double taxation', 'DTA', 'tax treaty', 'relief', 'bilateral agreement', 'international tax', 'residence']
                },
                's92': {
                    section: 'section 92',
                    title: 'Income Tax Act s 92 — Reduction of Tax Under Double-Taxation Agreements',
                    text: 'Section 92 gives domestic legal effect to the reduced withholding tax rates and exemptions provided in Zimbabwe\'s double-taxation agreements. Where a DTA provides that Zimbabwe\'s withholding tax on dividends, interest, royalties, or fees payable to a resident of the treaty partner is lower than the domestic rate, section 92 reduces the domestic rate accordingly. Taxpayers must apply to ZIMRA for treaty benefits by submitting the required residency certificates and withholding tax reduction forms.',
                    tags: ['s92', 'section 92', 'DTA relief', 'reduced rates', 'treaty benefits', 'withholding tax', 'double taxation', 'treaty partner']
                },
                's93': {
                    section: 'section 93',
                    title: 'Income Tax Act s 93 — Unilateral Relief from Double Taxation',
                    text: 'Section 93 provides for unilateral relief from double taxation in cases where Zimbabwe has not concluded a DTA with the country concerned. Where income has been subjected to tax in a foreign country and is also subject to Zimbabwean income tax, the taxpayer may claim a credit for the foreign tax against their Zimbabwean liability, subject to a limit (the Zimbabwean tax on that income). This unilateral relief prevents absolute double taxation even in the absence of a treaty.',
                    tags: ['s93', 'section 93', 'unilateral relief', 'double taxation', 'foreign tax credit', 'no DTA', 'bilateral relief', 'international tax']
                },
                's97b': {
                    section: 'section 97B',
                    title: 'Income Tax Act s 97B — Interest on Unpaid Tax',
                    text: 'Section 97B prescribes the basis on which interest accrues on income tax that is not paid by the due date. Interest runs from the due date until the date of payment and is calculated at the prescribed rate (set by ZIMRA or the Finance Act). Unlike the additional tax under section 46 (which is a penalty), interest under 97B compensates the fiscus for the time value of money and continues to accrue throughout the objection and appeal process. Interest is non-deductible for income tax purposes, making timely payment of tax strongly advisable.',
                    tags: ['s97b', 'section 97B', 'interest on tax', 'late payment interest', 'penalty interest', 'underpayment', 'tax interest', 'time value of money']
                },
                's98': {
                    section: 'section 98',
                    title: 'Income Tax Act s 98 — General Anti-Avoidance',
                    text: 'Section 98 is the cornerstone anti-avoidance provision of the Income Tax Act, granting the Commissioner the power to counteract any arrangement, transaction, or scheme entered into with the purpose of reducing, postponing, or avoiding a tax liability that would otherwise arise. Where the Commissioner determines that a transaction has no commercial substance and was entered into primarily for tax avoidance purposes, the Commissioner may disregard the transaction, re-characterise it, or adjust the tax liability as if the avoidance scheme had not been entered into. Section 98 has been extensively litigated and is one of the most significant provisions in Zimbabwean tax law.',
                    tags: ['s98', 'section 98', 'anti-avoidance', 'general anti-avoidance', 'tax avoidance', 'GAAR', 'substance over form', 'commissioner power', 'scheme']
                },
                's98a': {
                    section: 'section 98A',
                    title: 'Income Tax Act s 98A — Income Splitting',
                    text: 'Section 98A specifically targets income-splitting arrangements between associates. Where income that would otherwise accrue to a taxpayer in a higher tax bracket is diverted to an associate (such as a spouse, child, or controlled entity) in a lower bracket, the Commissioner may treat the income as if it accrued directly to the person with the higher liability. This provision works alongside section 38 (income of minor children) and section 98B (transactions between associates) to form a comprehensive anti-income-splitting regime.',
                    tags: ['s98a', 'section 98A', 'income splitting', 'associates', 'anti-avoidance', 'diversion of income', 'related persons', 'tax brackets']
                },
                's98b': {
                    section: 'section 98B',
                    title: 'Income Tax Act s 98B — Transactions Between Associates (Transfer Pricing)',
                    text: 'Section 98B contains Zimbabwe\'s domestic transfer pricing rule, requiring that transactions between associated persons be conducted at arm\'s length prices. Where goods, services, loans, or other transactions between associates are not priced at arm\'s length, the Commissioner may substitute the arm\'s length price for the price actually charged, resulting in a taxable adjustment. The Thirty-Fifth Schedule to the Act provides detailed guidance on transfer pricing methodologies, documentation requirements, and the burden of proof. This provision is increasingly important as Zimbabwe\'s economy becomes more integrated into global value chains.',
                    tags: ['s98b', 'section 98B', 'transfer pricing', 'arm\'s length', 'associates', 'related party transactions', 'Thirty-Fifth Schedule', 'BEPS', 'inter-company']
                },
                's98c': {
                    section: 'section 98C',
                    title: 'Income Tax Act s 98C — Reporting of Unprofessional Conduct',
                    text: 'Section 98C imposes a reporting obligation on professional bodies to report members who facilitate or enable tax evasion or who engage in professional misconduct in connection with tax matters. Registered tax practitioners, auditors, accountants, and legal practitioners whose professional associations are aware of members facilitating evasion must report such conduct to the Commissioner. This provision reinforces professional accountability in the tax system and strengthens the penalties regime for tax intermediaries who assist in non-compliance.',
                    tags: ['s98c', 'section 98C', 'tax evasion', 'professional misconduct', 'tax practitioners', 'accountants', 'reporting obligation', 'facilitation of evasion']
                },
                's99': {
                    section: 'section 99',
                    title: 'Income Tax Act s 99 — Transitional Provisions: Married Women',
                    text: 'Section 99 contains transitional provisions that arose when married women were first subjected to separate taxation under the Income Tax Act. Prior to this change, married women\'s income was aggregated with their husbands\' for assessment purposes. Section 99 provided for the orderly transition to the new individual assessment basis, addressing accumulated assessed losses, capital allowance balances, and elections that existed under the old joint assessment regime. While primarily of historical significance today, section 99 remains relevant when reviewing very old assessments or pre-existing elections.',
                    tags: ['s99', 'section 99', 'transitional provision', 'married women', 'separate taxation', 'individual assessment', 'historical provisions']
                },
                'second_schedule': {
                    section: 'second schedule',
                    title: 'Income Tax Act — Second Schedule (Valuation of Trading Stock)',
                    text: 'The Second Schedule to the Income Tax Act prescribes the methods for valuing trading stock (inventory) for income tax purposes. Trading stock must be valued at the lower of cost or net realisable value at the end of each year of assessment, with specific rules for how cost is determined (FIFO, weighted average, or other approved methods). The schedule also deals with the tax implications of changes in valuation method and the treatment of opening and closing stock in computing taxable income from trading operations.',
                    tags: ['second schedule', 'trading stock', 'inventory valuation', 'cost', 'net realisable value', 'FIFO', 'stock valuation', 'schedule']
                },
                'fifth_schedule': {
                    section: 'fifth schedule',
                    title: 'Income Tax Act — Fifth Schedule (Deductions: Farming Operations)',
                    text: 'The Fifth Schedule provides the detailed rules for capital deductions available to persons carrying on farming operations in Zimbabwe. Farmers are allowed accelerated write-off of capital expenditure on farm improvements, farm equipment, and development costs, reflecting the capital-intensive and cyclical nature of agriculture. The schedule specifies the rates of initial allowances, annual allowances, and accelerated deductions available for different categories of farming assets and sets out the record-keeping requirements for claiming these deductions.',
                    tags: ['fifth schedule', 'farming deductions', 'agriculture', 'capital allowances', 'farm improvements', 'farming operations', 'schedule']
                },
                'seventh_schedule': {
                    section: 'seventh schedule',
                    title: 'Income Tax Act — Seventh Schedule',
                    text: 'The Seventh Schedule to the Income Tax Act contains provisions relating to specific tax matters, including particular deductions or charges applicable to designated categories of taxpayers or transactions. Practitioners should consult the current version of the Act for the specific content of this schedule, as the Finance Act may amend schedule provisions. The schedule number and content should be verified against the current consolidated version of the Income Tax Act maintained by ZIMRA or the Law Development Commission.',
                    tags: ['seventh schedule', 'seventh schedule ITA', 'schedule', 'income tax schedules']
                },
                'ninth_schedule': {
                    section: 'ninth schedule',
                    title: 'Income Tax Act — Ninth Schedule (Non-Resident Shareholders\' Tax)',
                    text: 'The Ninth Schedule contains detailed rules for the calculation, collection, and remittance of non-resident shareholders\' tax (NRST) on dividends paid by Zimbabwean companies to non-resident shareholders. It prescribes the forms to be used, the time periods for remittance, and the obligations of companies as withholding agents. The schedule specifies what constitutes a "dividend" for NRST purposes and addresses treatment of notional dividends, capitalisation issues, and bonus shares.',
                    tags: ['ninth schedule', 'NRST', 'non-resident shareholders', 'dividends', 'withholding', 'schedule', 'non-resident tax']
                },
                'twelfth_schedule': {
                    section: 'twelfth schedule',
                    title: 'Income Tax Act — Twelfth Schedule (Rules for Appeals)',
                    text: 'The Twelfth Schedule sets out the procedural rules governing appeals to the Special Court for Income Tax Appeals established under section 64. It specifies how appeals are lodged, the time periods for filing, the conduct of hearings, the admission of evidence, costs orders, and the enforcement of the court\'s decisions. Understanding the Twelfth Schedule is essential for any taxpayer or tax practitioner involved in a formal appeal against a ZIMRA assessment.',
                    tags: ['twelfth schedule', 'appeals procedure', 'special court', 'income tax appeals', 'hearing procedure', 'schedule']
                },
                'twenty_first_schedule': {
                    section: 'twenty-first schedule',
                    title: 'Income Tax Act — Twenty-First Schedule (Residents\' Tax on Interest)',
                    text: 'The Twenty-First Schedule contains the detailed rules for the collection and remittance of residents\' tax on interest — the withholding tax on interest income earned by Zimbabwean residents from financial institutions. It specifies the rate of tax, the institutions responsible for withholding, the forms to be used, and the frequency of remittance to ZIMRA. The schedule also provides for cases where the tax is to operate as a final tax and where it is merely a credit against the final income tax liability.',
                    tags: ['twenty-first schedule', 'residents tax on interest', 'interest tax', 'withholding', 'financial institutions', 'schedule']
                },
                'twenty_fourth_schedule': {
                    section: 'twenty-fourth schedule',
                    title: 'Income Tax Act — Twenty-Fourth Schedule (Tobacco Levy)',
                    text: 'The Twenty-Fourth Schedule contains the operational provisions of the tobacco levy, providing detailed rules on levy calculation, collection points, and remittance procedures. It supplements section 36A by specifying the rates applicable to different grades and types of tobacco, the roles of auction floors and contract tobacco buyers as collecting agents, and the reconciliation and reporting requirements. The schedule reflects the importance of the tobacco sector to Zimbabwe\'s agricultural export earnings.',
                    tags: ['twenty-fourth schedule', 'tobacco levy', 'tobacco', 'auction floor', 'agricultural levy', 'schedule']
                },
                'twenty_fifth_schedule': {
                    section: 'twenty-fifth schedule',
                    title: 'Income Tax Act — Twenty-Fifth Schedule (Automated Financial Transactions Tax)',
                    text: 'The Twenty-Fifth Schedule contains the detailed operational provisions of the Automated Financial Transactions Tax (AFTT) introduced by section 36B. It prescribes the rates applicable to different transaction types, the threshold below which transactions are exempt, the obligations of financial institutions as collecting agents, and the frequency and form of remittances to ZIMRA. The schedule reflects the Government\'s use of the financial sector as a collection point for this broad-based transaction tax.',
                    tags: ['twenty-fifth schedule', 'AFTT', 'automated financial transactions', 'electronic transfers', 'bank levy', 'schedule']
                },
                'thirty_fifth_schedule': {
                    section: 'thirty-fifth schedule',
                    title: 'Income Tax Act — Thirty-Fifth Schedule (Transfer Pricing Rules)',
                    text: 'The Thirty-Fifth Schedule contains Zimbabwe\'s detailed transfer pricing rules, supplementing section 98B. It prescribes the accepted methods for determining arm\'s length prices (comparable uncontrolled price, resale price method, cost plus method, and profit-based methods), the documentation requirements for cross-border related-party transactions, the threshold above which documentation is mandatory, the information to be included in local and master files, and the penalties for non-compliance with documentation requirements. As Zimbabwe integrates into global value chains, the Thirty-Fifth Schedule is increasingly important.',
                    tags: ['thirty-fifth schedule', 'transfer pricing', 'arm\'s length', 'documentation', 'comparable uncontrolled price', 'related party', 'BEPS', 'schedule']
                },
'first_schedule': {
        section: 'First Schedule',
        title: 'ITA — First Schedule (Lump Sum Payments Excluded from Gross Income)',
        text: 'The First Schedule to the Income Tax Act lists amounts received or accrued by way of lump sum payments which shall not be included in gross income — primarily certain lump sum payments from pension funds, provident funds, and retirement annuity funds received on retirement, death, or retrenchment. The schedule prescribes the conditions under which lump sum receipts qualify for exemption, and any tax that is payable on lump sum amounts that exceed the exempt threshold. This schedule interacts closely with the PAYE rules in the Thirteenth Schedule and the rules governing pension and retirement fund contributions.',
        tags: ['first schedule', 'lump sum', 'pension', 'retirement', 'retrenchment', 'exempt lump sum']
      },

      'third_schedule': {
        section: 'Third Schedule',
        title: 'ITA — Third Schedule (Exemptions from Income Tax)',
        text: 'The Third Schedule to the Income Tax Act provides the detailed list of amounts and categories of income that are exempt from income tax, supplementing the general exemption provision in section 14. Key exemptions include: income of certain approved educational institutions, religious bodies, and charitable organisations; certain government grants and allowances; specific categories of investment income of approved funds; and income of specified diplomatic and international organisations. The Third Schedule is frequently amended by the Finance Act to add, remove, or modify exemptions in line with fiscal policy. It is a critical reference in tax planning to confirm whether a particular source of income is exempt before including it in a taxable income computation.',
        tags: ['third schedule', 'exemptions', 'exempt income', 'charitable organisations', 'educational institutions', 'diplomatic exemption']
      },

      'fourth_schedule': {
        section: 'Fourth Schedule',
        title: 'ITA — Fourth Schedule (Capital Allowances: Buildings, Machinery and Equipment)',
        text: 'The Fourth Schedule to the Income Tax Act prescribes the capital allowances (deductions in lieu of depreciation) available for buildings, improvements, machinery, and equipment used for commercial, industrial, and farming purposes. Key allowances include: an initial allowance (a higher rate of deduction in the first year of use); an annual wear and tear allowance (over the useful life of the asset); a special initial allowance (SIA) for qualifying new investments as an accelerated deduction; and specific provisions for manufacturing and export-oriented businesses. The Finance Act 2025 revised SIA rates to incentivise investment in priority sectors. The Fourth Schedule is one of the most practically important schedules in the ITA for business taxpayers.',
        tags: ['fourth schedule', 'capital allowances', 'wear and tear', 'initial allowance', 'special initial allowance', 'sia', 'buildings', 'machinery', 'equipment']
      },

      'sixth_schedule': {
        section: 'Sixth Schedule',
        title: 'ITA — Sixth Schedule (Pension Fund and Benefit Fund Contributions)',
        text: 'The Sixth Schedule to the Income Tax Act provides the rules and limits for the deduction of contributions to approved benefit funds, pension funds, and the Consolidated Revenue Fund (NSSA contributions). Contributions within the prescribed limits are deductible by the employee or self-employed person in computing taxable income. The schedule sets out: the conditions for fund approval; limits on deductible contributions (as a percentage of remuneration or a maximum monetary amount); and the treatment of excess contributions. Finance Act amendments periodically adjust contribution limits to reflect economic conditions.',
        tags: ['sixth schedule', 'pension fund', 'benefit fund', 'contributions', 'nssa', 'deductible contributions']
      },

      'thirteenth_schedule': {
        section: 'Thirteenth Schedule',
        title: 'ITA — Thirteenth Schedule (Employees\' Tax / PAYE)',
        text: 'The Thirteenth Schedule to the Income Tax Act governs the taxation of employment income (remuneration) and the Pay As You Earn (PAYE) system. It sets out: the income tax rates applicable to individuals (on a progressive sliding scale — the tax tables); the method for computing monthly PAYE deductions from employees\' remuneration; the treatment of fringe benefits (motor vehicles, housing, loans, medical aid); credits available against tax (e.g., elderly person\'s credit, disabled person\'s credit); and the definition of "remuneration" for PAYE purposes. The Finance Act amends the Thirteenth Schedule annually to adjust tax bands and rates. Employers are required to deduct PAYE monthly and remit it to ZIMRA by the due date. The Thirteenth Schedule is thus the primary reference for individual income tax rates and the PAYE calculation.',
        tags: ['thirteenth schedule', 'paye', 'employment income', 'remuneration', 'fringe benefits', 'tax bands', 'tax rates', 'individual', 'employees tax']
      },

      'twenty_sixth_schedule': {
        section: 'Twenty-Sixth Schedule',
        title: 'ITA — Twenty-Sixth Schedule (Presumptive Tax)',
        text: 'The Twenty-Sixth Schedule to the Income Tax Act establishes the presumptive tax regime, which imposes a fixed tax on certain categories of taxpayers in the informal and small business sector who are difficult to assess under the normal income tax rules. Presumptive tax applies to: operators of commuter omnibuses and other public service vehicles; informal traders in designated markets; cottage industry operators; and small-scale miners. The tax is computed on a prescribed basis (e.g., per vehicle, per market stall) rather than on actual profits, simplifying compliance for small operators. Collection is often effected at source through local authorities (e.g., via trading licence fees).',
        tags: ['twenty-sixth schedule', 'presumptive tax', 'informal sector', 'commuter omnibus', 'informal traders', 'cottage industry', 'small scale miner']
      },

      'thirty_fifth_schedule': {
        section: 'Thirty-Fifth Schedule',
        title: 'ITA — Thirty-Fifth Schedule (Transfer Pricing)',
        text: 'The Thirty-Fifth Schedule to the Income Tax Act provides the detailed transfer pricing rules applicable to transactions between connected persons (related parties) in Zimbabwe. Introduced by Finance Act amendments, it aligns Zimbabwe\'s transfer pricing framework with the OECD Transfer Pricing Guidelines and BEPS (Base Erosion and Profit Shifting) Action Plans. The Schedule prescribes: the arm\'s length principle; approved transfer pricing methods (comparable uncontrolled price, cost-plus, resale price, transactional net margin, and profit split methods); documentation requirements for multinational groups; and the conditions under which the Commissioner may make transfer pricing adjustments. The Schedule works together with section 23 (the primary legislative authority for transfer pricing adjustments).',
        tags: ['thirty-fifth schedule', 'transfer pricing', 'arm\'s length', 'connected persons', 'related party', 'oecd', 'beps', 'multinational', 'documentation']
      }
    }
  },

  /* ════════════════════════════════════════════════════════════════════════
   *  CAPITAL GAINS TAX ACT [CHAPTER 23:01]
   * ════════════════════════════════════════════════════════════════════════ */
  cgt_act: {
    name: 'Capital Gains Tax Act',
    chapter: 'Chapter 23:01',
    shortName: 'CGT Act',
    aliases: ['capital gains tax act', 'cgt act', 'chapter 23:01', '[chapter 23:01]', 'capital gains tax act [chapter 23:01]'],
    provisions: {

      'overview': {
        section: 'Overview',
        title: 'Capital Gains Tax Act [Chapter 23:01] — Overview',
        text: 'The Capital Gains Tax Act [Chapter 23:01] imposes capital gains tax (CGT) on the disposal of "specified assets" in Zimbabwe. CGT is charged on the capital gain realised on the disposal of immovable property (land and buildings) and marketable securities (listed shares and, in certain circumstances, unlisted shares). Zimbabwe\'s CGT regime is a schedular tax rather than a comprehensive capital gains tax — it taxes gains only from specified assets, not all capital gains. The Finance Act amends the CGT Act annually to adjust rates and thresholds. The Act is structured in eight Parts and Part IIIA: preliminary definitions (Parts I–II), the core charging and calculation rules (Part III), withholding tax mechanics (Part IIIA), and administrative provisions on returns, assessments, objections, payment, and anti-avoidance (Parts IV–VIII).',
        tags: ['cgt act', 'chapter 23:01', 'capital gains tax', 'capital gain', 'specified assets', 'overview']
      },

      /* ── PART I — PRELIMINARY ── */

      's1': {
        section: 'Section 1',
        title: 'CGT Act s 1 — Short Title',
        text: 'Section 1 provides the short title of the Act: the Capital Gains Tax Act [Chapter 23:01]. It is by this title that the Act is cited in legislation, court judgments, and professional practice. In everyday usage it is abbreviated as the "CGT Act." The Act was originally enacted to capture gains on the disposal of immovable property and marketable securities that fell outside the scope of the Income Tax Act [Chapter 23:06]. Knowledge of the correct citation of the Act is important for professional practice: ZIMRA assessments, objection letters, and legal pleadings must correctly identify the statute under which the charge arises.',
        tags: ['s1', 'section 1', 'short title', 'cgt act', 'citation', 'chapter 23:01']
      },

      's2': {
        section: 'Section 2',
        title: 'CGT Act s 2 — Interpretation (Definitions)',
        text: 'Section 2 of the CGT Act is the primary definitions section and must be consulted whenever any term used in the Act is in issue. Key defined terms include: "capital gain" — the net amount by which disposal proceeds exceed the base cost after permissible deductions under section 11; "specified asset" — immovable property situated in Zimbabwe and any marketable security (the cornerstone of CGT liability); "disposal" — defined broadly to include sales, exchanges, donations, expropriations, and deemed disposals such as death or emigration; "marketable security" — broadly defined to include shares in listed companies and, through Finance Act amendments, shares in certain private companies; and "Commissioner" — the Commissioner of Taxes (or delegate). The Finance Act regularly amends the definition of "specified asset" and "marketable security" to expand or restrict the CGT base. Every CGT analysis begins by asking whether the asset in question is a "specified asset" as defined — if not, CGT does not apply regardless of the quantum of gain.',
        tags: ['s2', 'section 2', 'definitions', 'capital gain', 'specified asset', 'disposal', 'marketable security', 'immovable property', 'interpretation']
      },

      /* ── PART II — ADMINISTRATION ── */

      's3': {
        section: 'Section 3',
        title: 'CGT Act s 3 — Delegation of Functions by Commissioner',
        text: 'Section 3 permits the Commissioner of Taxes to delegate any function or power conferred on the Commissioner under the CGT Act to an officer of ZIMRA. Delegation is a standard administrative provision found across Zimbabwe\'s tax statutes and reflects the practical reality that the Commissioner cannot personally perform every administrative act required under the law. Any officer acting under a delegation from the Commissioner exercises the same statutory authority as the Commissioner in respect of the delegated function. This has important implications for assessments and audit actions: a ZIMRA audit officer conducting a CGT audit acts with the Commissioner\'s delegated authority, and any assessment or notice issued by such an officer carries the same legal weight as one issued by the Commissioner personally.',
        tags: ['s3', 'section 3', 'delegation', 'commissioner', 'zimra officer', 'administration']
      },

      /* ── PART III — CAPITAL GAINS TAX (CORE CHARGING PART) ── */

      's6': {
        section: 'Section 6',
        title: 'CGT Act s 6 — Charging of Capital Gains Tax',
        text: 'Section 6 is the principal charging provision of the CGT Act — the section that actually imposes the tax. It levies capital gains tax on the capital gain accruing to any person from the disposal of a specified asset situated in Zimbabwe. The charge falls on the person who disposes of (sells or otherwise transfers) the asset. CGT is a final tax in the sense that the capital gain is excluded from the seller\'s gross income for income tax purposes — the two taxes are mutually exclusive in respect of the same gain. The rate at which CGT is levied is fixed each year by the Finance Act. Section 6 must always be read together with: section 2 (to establish whether the asset is a "specified asset"); section 8 (definitional support for the charging provisions); section 9 (to determine when the capital amount accrues, fixing the year of assessment); and section 10 (exemptions that may remove the gain from charge).',
        tags: ['s6', 'section 6', 'levy', 'charging provision', 'disposal', 'capital gain', 'seller', 'cgt rate', 'final tax']
      },

      's7': {
        section: 'Section 7',
        title: 'CGT Act s 7 — Calculation of Capital Gains Tax',
        text: 'Section 7 establishes the computational framework for CGT. The tax is calculated by applying the applicable Finance Act rate to the taxable capital gain. The taxable capital gain is derived as: disposal proceeds (as defined in section 8) minus the cost of acquisition (base cost) minus the permissible deductions listed in section 11. Where the result is negative, the taxpayer has realised a capital loss; capital losses may be carried forward to offset future capital gains on specified assets (they cannot be set off against ordinary income). Section 7 interacts directly with section 9 (which determines the year of assessment to which the gain belongs) and with sections 18 and 19 (which modify the calculation for suspensive-condition sales and instalment sales respectively). A solid grasp of the section 7 framework is a prerequisite to understanding every other provision in the charging part of the Act.',
        tags: ['s7', 'section 7', 'calculation', 'capital gains calculation', 'proceeds', 'base cost', 'capital loss', 'carry forward', 'year of assessment']
      },

      's8': {
        section: 'Section 8',
        title: 'CGT Act s 8 — Interpretation of Terms relating to Capital Gains Tax',
        text: 'Section 8 is a targeted definitions section providing the interpretation of terms used specifically within the charging and calculation provisions of the Act (Part III). It supplements the general definitions in section 2 by elaborating on terms used in the computation framework. Key terms defined include: "proceeds" — the gross consideration received or accrued to the seller on disposal, including the market value of non-cash consideration; "cost" — the base cost of the asset comprising the original acquisition price plus qualifying capital improvements; "capital improvement" — expenditure that enhances the asset\'s value, that was not previously deducted for income tax purposes, and that is evidenced by documentary proof. Section 8 also contains sub-definitions relevant to deemed disposals (such as what constitutes proceeds on death or donation). Because the computation of every capital gain or loss turns on these defined terms, section 8 is one of the most heavily litigated provisions in CGT disputes.',
        tags: ['s8', 'section 8', 'interpretation', 'proceeds', 'base cost', 'cost', 'capital improvement', 'definitions', 'computation']
      },

      's9': {
        section: 'Section 9',
        title: 'CGT Act s 9 — When Capital Amount Deemed to Have Accrued',
        text: 'Section 9 determines the tax point for CGT — the moment at which the capital amount (disposal proceeds) is deemed to have accrued to the seller. This is critical because it fixes the year of assessment in which the gain is charged and the Finance Act rate that applies. For immovable property, the capital amount is generally deemed to accrue on the date of registration of the title deed in the Deeds Registry (not the contract date). For marketable securities, accrual occurs on the date of the transfer or agreement of sale. For deemed disposals — such as donations, death, or emigration — accrual occurs on the date of the triggering event. Practitioners must take particular care with immovable property transactions where there is a gap between the signing of the agreement of sale and the eventual registration at the Deeds Office, as the CGT rate applicable at the registration date governs the transaction.',
        tags: ['s9', 'section 9', 'deemed accrual', 'accrual date', 'tax point', 'deeds registry', 'transfer date', 'year of assessment', 'registration date']
      },

      's10': {
        section: 'Section 10',
        title: 'CGT Act s 10 — Exemptions from Capital Gains Tax',
        text: 'Section 10 provides a catalogue of exemptions from CGT for specified disposals. The exemptions operate as complete exclusions from the charge under section 6 — a disposal falling within section 10 gives rise to no CGT liability whatsoever. Key exemptions include: (a) disposals by government bodies and certain statutory corporations; (b) disposals on death (where CGT is deferred to the estate or heir); (c) transfers between spouses (governed in more detail by section 16); (d) disposals of assets by approved charitable organisations; (e) transfers as part of a qualifying corporate restructuring (read with sections 15 and 17); and (f) transactions involving certain developmental land disposals as prescribed. The Finance Act may amend, add to, or remove exemptions from section 10. Practitioners must always verify whether a proposed transaction falls within an exemption before advising on CGT exposure, as the exemptions significantly reduce the practical scope of the CGT charge.',
        tags: ['s10', 'section 10', 'exempt', 'exemption', 'government', 'death', 'charity', 'corporate restructuring', 'rollover']
      },

      's11': {
        section: 'Section 11',
        title: 'CGT Act s 11 — Deductions Allowed in Determination of Capital Gain',
        text: 'Section 11 is the deductions provision — it lists the items that may be deducted from disposal proceeds in computing the taxable capital gain. The permissible deductions are: (a) the original cost of acquisition of the asset (base cost), including incidental acquisition costs such as transfer duty and legal fees; (b) capital improvements made to the asset during ownership, provided they are evidenced by documentary proof, are not of a revenue nature, and have not already been allowed as a deduction for income tax; (c) costs directly incurred in effecting the disposal (e.g., conveyancing fees, estate agent commissions); and (d) inflation adjustments where applicable (indexation relief for immovable property held for extended periods, as provided by the Finance Act). Section 11 deductions reduce the gross gain to the net taxable gain on which the section 6 charge is computed. Crucially, section 12 then lists circumstances in which even section 11 deductions are disallowed — section 11 and section 12 must be read together.',
        tags: ['s11', 'section 11', 'deductions', 'capital gain deductions', 'capital improvements', 'disposal costs', 'base cost', 'conveyancing', 'acquisition cost', 'indexation']
      },

      's12': {
        section: 'Section 12',
        title: 'CGT Act s 12 — Circumstances in which No Deductions May Be Made',
        text: 'Section 12 operates as a restriction on the general deductions permitted by section 11. It lists circumstances in which deductions that would otherwise qualify under section 11 are nevertheless disallowed. The primary restrictions are: (a) amounts that have already been allowed as a deduction for income tax purposes (preventing double deduction — a taxpayer cannot claim the same expenditure twice, once for income tax and again for CGT); (b) expenditure of a private or domestic nature; (c) costs that are not directly attributable to the asset or its disposal; and (d) costs incurred in acquiring an exempt asset. Section 12 reflects the principle that CGT deductions are confined to genuine capital costs — costs that go to the capital account of the asset and are not otherwise recoverable. The interaction between sections 11 and 12 requires careful analysis in any CGT computation involving mixed-use assets or assets that have also been used in a business that generated income tax deductions.',
        tags: ['s12', 'section 12', 'no deductions', 'prohibited deductions', 'private expenditure', 'income tax deduction', 'double deduction', 'restriction']
      },

      's13': {
        section: 'Section 13',
        title: 'CGT Act s 13 — Damage to or Destruction of Specified Asset',
        text: 'Section 13 deals with the CGT consequences when a specified asset is damaged or destroyed — for example, by fire, flood, expropriation, or other involuntary event. Where a specified asset is partially or wholly destroyed and the owner receives an insurance payout, compensation, or indemnity in respect of the loss, section 13 treats that receipt as a "capital amount" (disposal proceeds) that may trigger CGT. However, the section provides rollover relief: where the compensation received is used to repair or replace the destroyed asset within a prescribed period, the CGT liability may be deferred — the gain is effectively rolled over into the replacement or repaired asset. This encourages reinvestment rather than penalising taxpayers who suffer involuntary losses. The relief under section 13 must be formally elected and is subject to conditions regarding the application of the proceeds to the same class of specified asset.',
        tags: ['s13', 'section 13', 'damage', 'destruction', 'insurance', 'compensation', 'rollover', 'involuntary disposal', 'replacement asset']
      },

      's14': {
        section: 'Section 14',
        title: 'CGT Act s 14 — Determination of Fair Market Price of Specified Assets',
        text: 'Section 14 empowers the Commissioner to substitute the fair market value of a specified asset for the consideration stated in an agreement of sale where the Commissioner is satisfied that the stated consideration does not reflect the true market value — particularly in non-arm\'s-length transactions. This is an anti-avoidance tool directed at related-party disposals (e.g., sales between family members, or between a shareholder and their company at below-market prices) where the stated price may be artificially low so as to minimise or eliminate the capital gain. Where section 14 applies, the CGT computation uses the Commissioner\'s determined fair market value as the proceeds, regardless of the actual price paid. Taxpayers disputing a Commissioner\'s section 14 substitution bear the burden of proving that the consideration agreed upon reflected fair market value — this often requires formal valuations. Section 14 is one of the most commonly invoked provisions in CGT audits involving property transfers between connected persons.',
        tags: ['s14', 'section 14', 'fair market value', 'market value', 'connected persons', 'non-arm\'s length', 'commissioner substitution', 'anti-avoidance', 'valuation', 'related party']
      },

      's15': {
        section: 'Section 15',
        title: 'CGT Act s 15 — Transfers between Companies under the Same Control',
        text: 'Section 15 provides a CGT rollover (deferral) for the transfer of specified assets between companies that are under common control — that is, companies forming part of the same corporate group. Where a specified asset is transferred intra-group at a price that would otherwise give rise to a CGT liability, section 15 permits the transfer to be treated as a "no-gain, no-loss" transaction: the transferee company acquires the asset at the transferor\'s original base cost, thereby deferring the CGT until the asset is ultimately disposed of outside the group. The rollover is not automatic — it must be elected, and the common-control relationship must be established. "Same control" is defined in section 2 and requires a sufficiently dominant common shareholder or holding company. Section 15 is particularly important in corporate restructuring transactions such as subsidiary mergers, divisionalisation, and group simplifications. A clawback applies if the asset exits the group within a prescribed period after the rollover transfer.',
        tags: ['s15', 'section 15', 'group transfers', 'same control', 'rollover', 'intra-group', 'corporate restructuring', 'deferral', 'no gain no loss', 'holding company']
      },

      's16': {
        section: 'Section 16',
        title: 'CGT Act s 16 — Transfers of Specified Assets between Spouses',
        text: 'Section 16 provides a CGT rollover relief for transfers of specified assets between spouses. Where a specified asset is transferred from one spouse to the other — whether by way of sale, donation, or as part of a divorce settlement — section 16 treats the transfer as occurring at the transferor spouse\'s original base cost. This means no CGT arises on the transfer itself; instead, the CGT is deferred until the receiving spouse eventually disposes of the asset to a third party. The rollover applies automatically without the need for a formal election. It is important to note that section 16 applies to transfers between legal spouses and may also apply to transfers incident to divorce orders. Section 16 ensures that the division of family assets on divorce or death does not create an immediate CGT liability that could prejudice the settlement. The receiving spouse must retain documentation of the transferor spouse\'s original cost, as that cost becomes the base cost in the receiving spouse\'s hands.',
        tags: ['s16', 'section 16', 'spousal transfer', 'spouse', 'divorce', 'rollover', 'deferral', 'base cost', 'family home', 'matrimonial']
      },

      's17': {
        section: 'Section 17',
        title: 'CGT Act s 17 — Transfer of Business Property by Individual to Company under their Control',
        text: 'Section 17 provides a CGT rollover for the transfer by an individual of a business or business asset (including a specified asset) to a company under that individual\'s control — most commonly where a sole trader or family business operator incorporates their business into a company. Without this relief, incorporation would trigger an immediate CGT charge on any unrealised gain embedded in the transferred specified assets (typically immovable property used in the business). Section 17 defers this gain by treating the transfer as occurring at the individual\'s original base cost; the company acquires the asset at that cost. A clawback operates if the individual subsequently disposes of the shares in the company (thereby crystallising the deferred gain) or if the company disposes of the asset within a prescribed period. The relief requires that the individual receive shares in the company as (at least part of) the consideration for the transfer. Section 17 is one of the most practically important planning reliefs in Zimbabwean CGT law for business owners.',
        tags: ['s17', 'section 17', 'business property', 'incorporation', 'individual to company', 'rollover', 'deferral', 'sole trader', 'company control', 'shares consideration']
      },

      's18': {
        section: 'Section 18',
        title: 'CGT Act s 18 — Sales of Immovable Property under Suspensive Conditions',
        text: 'Section 18 addresses the CGT treatment of sales of immovable property concluded under a suspensive condition — that is, a sale where ownership or possession does not pass immediately on signature of the agreement, but only when a future condition is fulfilled (most commonly, when the purchaser\'s bond finance is approved, or when a government consent is obtained). Under section 18, the capital amount is deemed to accrue not on the contract date but on the date the suspensive condition is fulfilled. This is consistent with the general accrual rule under section 9 (title registration date for immovable property). Section 18 therefore ensures that a seller under a suspensive sale is not brought to CGT before the sale is finalised. The section is particularly relevant in the Zimbabwean property market where bond finance approvals can take weeks or months, and where sales may be conditional on planning approvals or subdivision consents.',
        tags: ['s18', 'section 18', 'suspensive condition', 'conditional sale', 'accrual', 'immovable property', 'bond finance', 'instalment sale', 'fulfilment of condition']
      },

      's19': {
        section: 'Section 19',
        title: 'CGT Act s 19 — Instalment and Credit Sales',
        text: 'Section 19 governs the CGT treatment of instalment sales and credit sales of specified assets — arrangements where ownership passes to the purchaser immediately, but the full purchase price is paid over time in instalments. Without a specific rule, CGT would be chargeable on the full capital gain in the year of disposal, even though the seller has not yet received the full proceeds. Section 19 mitigates this by allowing the capital gain to be recognised proportionally as each instalment is received — a "receipts basis" approach for CGT. The deferral allowance operates so that only the portion of the total gain referable to instalments actually received in a given year is taxable in that year. Section 19 is particularly important in land sales, commercial property transactions, and large private share sale agreements where long-term vendor financing is common. Sellers and their advisers must maintain accurate instalment schedules and apply the correct proportional computation in each year of assessment.',
        tags: ['s19', 'section 19', 'instalment sale', 'credit sale', 'deferral allowance', 'receipts basis', 'proportional gain', 'vendor financing', 'long-term sale']
      },

      's20': {
        section: 'Section 20',
        title: 'CGT Act s 20 — Reductions in Costs of Specified Assets',
        text: 'Section 20 deals with situations where the cost (base cost) of a specified asset is reduced after acquisition — for example, where the purchaser receives a rebate, a refund, or a reduction in the original purchase price, or where a capital amount is refunded by a seller. In such cases, section 20 requires the base cost of the asset to be reduced by the amount of the refund or rebate. This prevents a taxpayer from claiming a higher base cost than was actually net paid. The practical application of section 20 arises in property transactions where the purchaser negotiates a price reduction post-settlement, or where latent defect warranties result in compensation payments that reduce the effective acquisition cost. Advisers must ensure that any such refunds or reductions are properly reflected in the CGT computation when the asset is eventually sold.',
        tags: ['s20', 'section 20', 'reduction in cost', 'base cost reduction', 'rebate', 'refund', 'purchase price reduction', 'base cost adjustment']
      },

      's21': {
        section: 'Section 21',
        title: 'CGT Act s 21 — Principal Private Residence Exemption',
        text: 'Section 21 provides one of the most significant individual CGT reliefs: exemption (or partial exemption) on the disposal of a taxpayer\'s principal private residence. Where an individual sells the dwelling that has been their main home — the property ordinarily occupied as their primary place of residence — the capital gain on disposal may be wholly or partially excluded from CGT. The exemption is subject to conditions: the property must qualify as the individual\'s principal private residence at the time of disposal; the gain must not exceed the exempt threshold published by the Finance Act; and certain anti-avoidance conditions apply (e.g., the property must not have been used predominantly for business purposes). The Finance Act adjusts the threshold periodically to reflect economic conditions. Where the gain exceeds the exempt threshold, only the excess is subject to CGT. Section 21 is the most commonly invoked CGT exemption for private individuals and generates significant planning opportunities around timing of disposal and establishment of residence status.',
        tags: ['s21', 'section 21', 'principal private residence', 'ppr', 'family home', 'residential property', 'exemption', 'individual', 'threshold']
      },

      's22': {
        section: 'Section 22',
        title: 'CGT Act s 22 — Substitution of Business Property',
        text: 'Section 22 provides a rollover relief for business property — analogous in purpose to a "replacement asset" relief — allowing a taxpayer who disposes of a specified asset used in a business and reinvests the proceeds in a replacement specified asset of the same class to defer the capital gain embedded in the disposed asset. The gain is rolled over into the replacement asset\'s base cost (i.e., the replacement asset\'s base cost is reduced by the deferred gain). The relief applies where the taxpayer reinvests in the replacement asset within a prescribed period following disposal. If the taxpayer does not reinvest within the required timeframe, the deferred gain crystallises and becomes payable. Section 22 is particularly relevant for businesses that upgrade or relocate their premises, or that replace income-producing properties, and it encourages productive reinvestment rather than penalising businesses for asset upgrades.',
        tags: ['s22', 'section 22', 'business property substitution', 'replacement asset', 'rollover', 'reinvestment', 'deferral', 'base cost reduction', 'same class']
      },

      /* ── PART IIIA — CAPITAL GAINS WITHHOLDING TAX ── */

      's22a': {
        section: 'Section 22A',
        title: 'CGT Act s 22A — Interpretation (Part IIIA)',
        text: 'Section 22A provides the definitions specifically applicable to Part IIIA of the CGT Act, which governs capital gains withholding tax (CGWT). The key defined terms include: "depositary" — a person (typically a bank, building society, transfer secretary, or conveyancer) who holds the purchase price of a specified asset on behalf of the parties and who is required to withhold and remit CGWT before releasing the balance to the seller; "agent" — a person who acts on behalf of a depositary in the withholding process; "payee" — the seller of the specified asset who is the person ultimately liable for CGT. These definitions are essential for determining who bears the withholding obligation in any given transaction. The identity of the depositary varies by asset type: for immovable property, the conveyancer typically acts as depositary; for shares, the transfer secretary or stockbroker may fill this role.',
        tags: ['s22a', 'section 22a', 'interpretation', 'part iiia', 'depositary', 'cgwt', 'withholding tax', 'agent', 'payee', 'definitions']
      },

      's22b': {
        section: 'Section 22B',
        title: 'CGT Act s 22B — Capital Gains Withholding Tax',
        text: 'Section 22B is the charging provision for capital gains withholding tax (CGWT). It imposes an obligation to withhold a specified percentage of the purchase price (or capital amount) paid or payable on the acquisition of a specified asset, and to remit that withheld amount to ZIMRA. CGWT operates as an advance collection mechanism — it is not a final tax, but a payment on account of the seller\'s eventual CGT liability. The CGWT rate is set by the Finance Act and may differ between immovable property and marketable securities. For immovable property, the withholding is typically effected by the conveyancer (as depositary) before registration of the transfer. Where the CGWT withheld exceeds the actual CGT ultimately assessed, the seller is entitled to a refund under section 22I. Section 22B must be read together with sections 22C (depositary obligations), 22D (agent obligations), 22E (payee obligations where no depositary exists), and section 30A (the prohibition on transfer registration before CGT is paid).',
        tags: ['s22b', 'section 22b', 'cgwt', 'capital gains withholding', 'withholding tax', 'immovable property', 'purchaser obligation', 'deeds registry', 'advance payment', 'remittance']
      },

      's22c': {
        section: 'Section 22C',
        title: 'CGT Act s 22C — Depositaries to Withhold Tax',
        text: 'Section 22C imposes the primary withholding obligation on depositaries. A depositary who holds the purchase price or capital amount on behalf of the seller of a specified asset is obliged to: (a) withhold the prescribed CGWT amount from the proceeds before releasing them to the seller; (b) remit the withheld amount to ZIMRA by the prescribed date; and (c) furnish the seller with a withholding certificate confirming the amount withheld. For immovable property transactions in Zimbabwe, the conveyancer handling the transfer is the most commonly encountered depositary. The depositary is personally liable for any CGWT that ought to have been withheld and remitted but was not — making this a high-stakes compliance obligation for conveyancers and transfer secretaries. Section 22C is the keystone of the CGWT collection mechanism and is the provision most often engaged in property transfer compliance.',
        tags: ['s22c', 'section 22c', 'depositary', 'withholding obligation', 'conveyancer', 'remittance', 'withholding certificate', 'liability', 'cgwt compliance']
      },

      's22d': {
        section: 'Section 22D',
        title: 'CGT Act s 22D — Agents to Withhold Tax not Withheld by Depositaries',
        text: 'Section 22D imposes a secondary withholding obligation on agents where a depositary exists but fails to withhold the requisite CGWT. An "agent" for purposes of section 22D is a person who acts on behalf of the depositary or who has control over or access to the purchase proceeds in circumstances where the depositary has not performed the withholding. The agent\'s obligation is triggered only where the depositary has not withheld — it is a backstop rather than a primary obligation. Section 22D reflects the CGT Act\'s layered approach to CGWT collection: depositary (section 22C) → agent (section 22D) → payee (section 22E), ensuring that CGWT is collected at some level even if the primary obligor fails to act. Agents who are put on notice that CGWT has not been withheld and who then release proceeds to a seller without withholding face personal liability for the unpaid tax.',
        tags: ['s22d', 'section 22d', 'agent', 'secondary withholding', 'backstop', 'depositary failure', 'cgwt collection', 'proceeds', 'personal liability']
      },

      's22e': {
        section: 'Section 22E',
        title: 'CGT Act s 22E — Payee to Pay Tax not Withheld by Depositary or Agent',
        text: 'Section 22E is the provision of last resort in the CGWT collection chain. Where neither the depositary (section 22C) nor the agent (section 22D) has withheld and remitted CGWT, the obligation falls on the payee — the seller of the specified asset — to pay the tax directly to ZIMRA. The payee must make this payment by the prescribed date. Section 22E reflects the fundamental principle that CGT is ultimately the liability of the seller: the withholding mechanism under sections 22B to 22D is a collection convenience, not a substitution of taxpayer liability. Where a seller receives the full purchase price without CGWT having been withheld (e.g., in a private transaction without a conveyancer), the seller must proactively remit the CGWT to ZIMRA. Failure to do so exposes the seller to the penalty provisions under section 22H.',
        tags: ['s22e', 'section 22e', 'payee', 'seller liability', 'direct payment', 'last resort', 'cgwt', 'no depositary', 'self-remittance']
      },

      's22f': {
        section: 'Section 22F',
        title: 'CGT Act s 22F — Exemptions (Part IIIA)',
        text: 'Section 22F provides exemptions from the capital gains withholding tax obligation in Part IIIA. Certain transactions and parties are exempt from the CGWT withholding requirements even though they would otherwise be subject to them. Key exemptions under section 22F include: transactions involving government entities (central government, statutory bodies); transactions involving exempt organisations; and transactions falling below the threshold value prescribed by the Finance Act (so as to avoid the compliance burden for small or low-value transactions). The exemptions under section 22F apply to the withholding obligation specifically — the underlying CGT on the gain (if any) may still be payable by the seller under the general rules; the exemption merely means that the purchaser/depositary/agent is not required to withhold. Practitioners must distinguish between a section 22F withholding exemption and a section 10 exemption from CGT itself — they are separate provisions operating at different levels.',
        tags: ['s22f', 'section 22f', 'exemption', 'withholding exemption', 'government', 'threshold', 'part iiia exemption', 'cgwt exemption']
      },

      's22fa': {
        section: 'Section 22FA',
        title: 'CGT Act s 22FA — Registration of Depositaries',
        text: 'Section 22FA requires depositaries to register with ZIMRA before acting as a depositary for CGWT purposes. Registration creates a formal regulatory relationship between ZIMRA and the depositary (conveyancers, transfer secretaries, financial institutions, and others who routinely hold purchase proceeds for specified asset transactions). A registered depositary is issued with a registration number that must be referenced in all CGWT remittances and withholding certificates. Section 22FA provides ZIMRA with the means to monitor compliance by depositaries: ZIMRA can identify all registered depositaries, reconcile remittances against expected collections, and target non-compliant depositaries for audit. The registration requirement also creates an incentive for depositaries to comply with their withholding obligations, as failure to register is itself an offence under section 22H.',
        tags: ['s22fa', 'section 22fa', 'registration', 'depositary registration', 'zimra registration', 'compliance monitoring', 'conveyancer registration']
      },

      's22g': {
        section: 'Section 22G',
        title: 'CGT Act s 22G — Depositaries to Furnish Returns',
        text: 'Section 22G imposes a monthly return obligation on registered depositaries. A depositary must furnish ZIMRA with a return by the last day of each calendar month in which they have withheld (or should have withheld) CGWT. The return must disclose details of each transaction in respect of which CGWT was withheld or was required to be withheld, including the identity of the seller (payee), the asset disposed of, the capital amount, the CGWT amount withheld, and the date of withholding. The monthly return obligation is aligned with the remittance deadline, ensuring that ZIMRA receives both the tax and the supporting data simultaneously. Accurate and timely section 22G returns are the primary compliance tool for CGWT and are used by ZIMRA to cross-reference the CGT assessments issued to sellers against the withholding reported by depositaries.',
        tags: ['s22g', 'section 22g', 'returns', 'monthly return', 'depositary return', 'cgwt return', 'last day of month', 'compliance', 'disclosure']
      },

      's22h': {
        section: 'Section 22H',
        title: 'CGT Act s 22H — Penalty for Non-Payment of Tax',
        text: 'Section 22H imposes penalties for the non-payment or late payment of capital gains withholding tax. A depositary, agent, or payee who fails to remit CGWT by the prescribed date is liable to a penalty calculated as a percentage of the outstanding CGWT, plus interest at the prescribed rate under the Income Tax Act (as applied to CGT). The penalty is designed to deter non-compliance by making the cost of delay or evasion significantly greater than the cost of timely compliance. Repeated or systematic failures to remit can also constitute an offence under section 27 (which applies the criminal sanctions of the Income Tax Act). Section 22H is enforced through ZIMRA\'s audit programme for conveyancers and transfer secretaries, who as depositaries bear the primary withholding obligation and whose compliance is critical to the effective collection of CGT.',
        tags: ['s22h', 'section 22h', 'penalty', 'late payment', 'interest', 'non-remittance', 'cgwt penalty', 'depositary penalty', 'enforcement']
      },

      's22i': {
        section: 'Section 22I',
        title: 'CGT Act s 22I — Refund of Overpayments',
        text: 'Section 22I entitles a seller (payee) to a refund of CGWT that has been over-withheld — that is, where the amount withheld and remitted under section 22B exceeds the actual CGT liability determined on assessment. This situation commonly arises because CGWT is withheld at a flat rate applied to the full capital amount (gross proceeds), whereas the actual CGT is computed on the net capital gain after deducting base cost and permissible deductions — which may be substantially less than the gross proceeds. The refund claim must be made through the normal income tax/CGT assessment process: the seller files a CGT return, the assessment is issued, and if the CGWT withheld exceeds the assessed tax, ZIMRA processes a refund. Section 22I is therefore the mechanism that makes CGWT a provisional (not final) tax and ensures that sellers who have incurred significant base costs are not permanently overtaxed.',
        tags: ['s22i', 'section 22i', 'refund', 'overpayment', 'over-withholding', 'cgwt refund', 'assessment', 'net gain', 'seller refund']
      },

      's22j': {
        section: 'Section 22J',
        title: 'CGT Act s 22J — Credit where Tax has been Withheld',
        text: 'Section 22J provides the mechanism by which a seller (payee) obtains credit for CGWT amounts that have been withheld against their actual CGT liability. When the seller files a CGT return and an assessment is issued, the CGWT that has been withheld and remitted by the depositary is credited against the assessed CGT. If the credit equals the assessed liability, no further tax is payable. If the assessed liability exceeds the credit, the seller pays the balance. If the credit exceeds the assessed liability, section 22I applies for a refund. Section 22J therefore closes the loop in the CGWT system: collection (section 22B) → withholding by depositary (section 22C) → remittance to ZIMRA → credit on assessment (section 22J) → refund if overpaid (section 22I). Without this crediting mechanism, CGWT would amount to an additional tax rather than an advance payment.',
        tags: ['s22j', 'section 22j', 'credit', 'tax credit', 'cgwt credit', 'assessment credit', 'balance payable', 'advance payment mechanism']
      },

      's22k': {
        section: 'Section 22K',
        title: 'CGT Act s 22K — Application of Part IIIA to Pre-1999 Transactions',
        text: 'Section 22K contains transitional and saving provisions concerning the application of the Part IIIA withholding tax rules to transactions concluded before the commencement of Part IIIA (i.e., pre-1999 transactions). The capital gains withholding tax regime under Part IIIA was introduced into the CGT Act with effect from 1 January 1999. Section 22K clarifies that Part IIIA does not apply retrospectively to disposals or agreements concluded before that commencement date, but that where registration of a pre-1999 disposal occurs after the commencement date, the withholding rules may still be applicable. Section 22K is primarily of historical significance today, as the vast majority of property transactions now fall squarely within the post-1999 regime. However, it may arise in highly delayed registrations, deceased estate matters, or disputes relating to agreements concluded before 1999.',
        tags: ['s22k', 'section 22k', 'pre-1999', 'transitional', 'commencement date', 'part iiia', 'historical', 'saving provision']
      },

      's22l': {
        section: 'Section 22L',
        title: 'CGT Act s 22L — Suspension of Provisions relating to Marketable Securities',
        text: 'Section 22L provides the Commissioner with authority to suspend the application of specified provisions of the CGT Act (particularly in Part IIIA) in relation to marketable securities. This suspension power has historically been used to temporarily disapply the withholding tax and return obligations for listed securities traded on the Zimbabwe Stock Exchange (ZSE) during periods when the administrative infrastructure for collecting CGWT on share transactions was not fully operational. The Finance Act has from time to time amended or extended these suspensions. Section 22L reflects the practical challenge of administering CGT on high-volume, fast-moving securities transactions, where the identity of the seller and the calculation of the gain at the point of each transaction may be complex. Practitioners advising on CGT for listed share portfolios should always check whether section 22L suspensions are in force at the relevant time.',
        tags: ['s22l', 'section 22l', 'suspension', 'marketable securities', 'zse', 'listed shares', 'commissioner power', 'administrative suspension', 'shares withholding']
      },

      /* ── PART IV — RETURNS AND ASSESSMENTS ── */

      's23': {
        section: 'Section 23',
        title: 'CGT Act s 23 — Returns and Assessments',
        text: 'Section 23 applies the returns and assessments provisions of the Income Tax Act [Chapter 23:06] to capital gains tax, with such modifications as the context requires. This means that the detailed procedural framework for filing returns, the Commissioner\'s power to issue estimated assessments, the rules on amendment of assessments, and the provisions on self-assessment are imported wholesale from the ITA into the CGT context. A seller of a specified asset is required to submit a CGT return for the year of assessment in which the capital gain accrued (determined by section 9). The Commissioner may raise an estimated assessment where no return is filed or where the return does not reflect a full disclosure. The statute of limitations on amendment of assessments also derives from the incorporated ITA provisions. Section 23 reflects the legislative drafting economy of Zimbabwe\'s tax statutes — rather than duplicating procedural provisions across multiple Acts, the CGT Act borrows the established ITA infrastructure.',
        tags: ['s23', 'section 23', 'returns', 'assessments', 'income tax act application', 'cgt return', 'estimated assessment', 'self-assessment', 'procedural', 'time limit']
      },

      /* ── PART V — REPRESENTATIVE TAXPAYERS ── */

      's24': {
        section: 'Section 24',
        title: 'CGT Act s 24 — Representative Taxpayers',
        text: 'Section 24 applies the representative taxpayer provisions of the Income Tax Act to CGT. A "representative taxpayer" is a person who is required by law to act on behalf of another person (the principal taxpayer) in fulfilling that person\'s CGT obligations — for example, an executor of a deceased estate, a trustee of a trust, a liquidator of a company in winding up, or a guardian of a minor. The representative taxpayer is personally responsible for ensuring that CGT returns are filed and that CGT due is paid out of the assets under their control, to the extent that those assets are available. Importantly, representative taxpayers enjoy the same rights as the principal taxpayer to object to and appeal assessments. Section 24 ensures continuity of CGT obligations when the legal personality or capacity of the primary taxpayer changes — such as on death, bankruptcy, or incapacity.',
        tags: ['s24', 'section 24', 'representative taxpayer', 'executor', 'trustee', 'liquidator', 'guardian', 'deceased estate', 'trust', 'fiduciary']
      },

      /* ── PART VI — OBJECTIONS AND APPEALS ── */

      's25': {
        section: 'Section 25',
        title: 'CGT Act s 25 — Objections and Appeals',
        text: 'Section 25 applies the objection and appeal provisions of the Income Tax Act (specifically sections 62–70 of the ITA) to capital gains tax assessments and decisions. A taxpayer who disputes a CGT assessment may lodge an objection with the Commissioner within 30 days of the date of the assessment (extendable on good cause shown). The objection must be in writing, must specify the grounds of objection with sufficient detail, and must be accompanied by any supporting documentation. If the Commissioner disallows the objection (in whole or in part), the taxpayer may appeal to the Fiscal Appeal Court (the specialist tax tribunal). Further appeal lies to the Supreme Court on questions of law. The burden of proof that an assessment is incorrect rests on the taxpayer — this is one of the most significant procedural rules governing CGT disputes. Section 25 also preserves the obligation to pay the assessed CGT during the pendency of an objection or appeal, unless the Commissioner grants a suspension of payment.',
        tags: ['s25', 'section 25', 'objections', 'appeals', 'fiscal appeal court', 'dispute', '30 days', 'burden of proof', 'suspension of payment', 'supreme court']
      },

      /* ── PART VII — PAYMENT AND RECOVERY OF TAX ── */

      's26': {
        section: 'Section 26',
        title: 'CGT Act s 26 — Day and Place for Payment of Tax',
        text: 'Section 26 prescribes the day by which and the place at which capital gains tax must be paid. The general rule under section 26 is that CGT is due and payable within 30 days of the date of the assessment. Payment must be made to ZIMRA at the offices of the Commissioner or in such manner as the Commissioner may direct (including electronic payment through TaRMS). Where CGWT has been withheld under Part IIIA, that withheld amount is credited against the liability under section 22J, and only any balance is payable by the due date under section 26. Interest accrues on unpaid CGT from the due date at the rate prescribed under the Income Tax Act (as applied via section 23). Section 26 is relevant not only for sellers computing their net CGT liability after CGWT credits, but also for the conveyancers and other depositaries who must ensure remittances under section 22C are made in time.',
        tags: ['s26', 'section 26', 'payment', 'due date', '30 days', 'assessment', 'tarims', 'zimra payment', 'interest', 'cgwt credit', 'balance payable']
      },

      /* ── PART VIII — GENERAL ── */

      's27': {
        section: 'Section 27',
        title: 'CGT Act s 27 — Offences, Evidence, Forms and Regulations',
        text: 'Section 27 applies the provisions of the Income Tax Act relating to offences, the admission of evidence in tax proceedings, the prescription of forms, and the making of regulations to the CGT Act. This incorporates by reference the criminal sanctions for tax evasion, fraud, and obstruction of ZIMRA officers (as set out in the ITA) into the CGT context. Critically, section 27 means that wilful failure to file a CGT return, submission of false information, and obstruction of a CGT audit are criminal offences under the same regime as income tax offences. The provision also authorises the Commissioner to prescribe the forms to be used for CGT returns and other purposes under the Act. The incorporation of the ITA evidentiary rules is important for CGT litigation — the same principles that govern the admissibility of ZIMRA audit findings and financial records in income tax cases apply equally in CGT proceedings.',
        tags: ['s27', 'section 27', 'offences', 'criminal sanctions', 'evidence', 'forms', 'regulations', 'tax evasion', 'cgt offence', 'income tax act application']
      },

      's28': {
        section: 'Section 28',
        title: 'CGT Act s 28 — Relief from Double Taxation',
        text: 'Section 28 provides for relief from double taxation of capital gains — that is, relief for situations where a taxpayer has paid CGT on the same gain in both Zimbabwe and a foreign jurisdiction. The relief is given by way of a tax credit: the foreign CGT paid is credited against the Zimbabwean CGT liability on the same gain. The credit is limited to the lesser of the foreign tax paid and the Zimbabwean CGT on the same gain — it cannot produce a net tax refund. Section 28 applies in the absence of a specific double taxation agreement (DTA) between Zimbabwe and the relevant foreign jurisdiction that addresses capital gains. Where a DTA exists, its specific capital gains article will generally take precedence over section 28. Section 28 is most commonly relevant for Zimbabwean residents disposing of foreign immovable property or shares in foreign companies, or for non-residents who have paid CGT in their home jurisdiction on the same gain charged in Zimbabwe.',
        tags: ['s28', 'section 28', 'double taxation', 'relief', 'tax credit', 'foreign tax', 'dta', 'capital gains relief', 'non-resident', 'foreign jurisdiction']
      },

      's29': {
        section: 'Section 29',
        title: 'CGT Act s 29 — Anti-Avoidance Provisions',
        text: 'Section 29 is the general anti-avoidance provision of the CGT Act. It applies the anti-avoidance powers of the Income Tax Act (in particular section 98 of the ITA) to CGT transactions. Where the Commissioner is satisfied that any transaction, operation, or scheme was entered into or carried out solely or mainly for the purpose of avoiding, reducing, or deferring CGT liability — and not for genuine commercial reasons — the Commissioner may disregard or vary the transaction so as to determine the CGT liability as if the avoidance had not occurred. Section 29 is a broad and powerful provision that gives ZIMRA wide discretion to challenge artificial or contrived arrangements designed to avoid CGT. Common targets include: artificially inflated base costs, arrangements using related parties to create fictitious losses, interposed entities designed to convert a CGT event into a non-CGT transaction, and step transactions. Any CGT planning strategy that lacks a genuine commercial purpose beyond tax reduction faces the risk of challenge under section 29.',
        tags: ['s29', 'section 29', 'anti-avoidance', 'general anti-avoidance', 'tax avoidance', 'scheme', 'commissioner power', 'section 98 ita', 'artificial transaction', 'cgt planning']
      },

      's30': {
        section: 'Section 30',
        title: 'CGT Act s 30 — Transitional Provisions (Married Women)',
        text: 'Section 30 contains transitional provisions relating to the CGT treatment of married women, reflecting the historical position under Zimbabwean law where the assets of a married woman were, in certain circumstances, treated as assets of her husband for tax purposes. Section 30 addressed the transition from the old position (where married women\'s assets were aggregated with their husbands\' for tax) to the modern position (where married women are taxed as independent taxpayers in their own right). Section 30 is primarily of historical and archival significance today, as the married women\'s taxation changes have long since been fully implemented. However, it may remain relevant in disputes involving pre-reform disposals or in estate matters involving assets acquired or transferred under the old regime.',
        tags: ['s30', 'section 30', 'transitional', 'married women', 'historical', 'tax reform', 'spousal assets', 'independence of taxation']
      },

      's30a': {
        section: 'Section 30A',
        title: 'CGT Act s 30A — CGT Not Withheld to be Paid Before Transfer',
        text: 'Section 30A is a critical compliance gatekeeping provision: it prohibits the Registrar of Deeds from registering the transfer of immovable property unless the seller (or the depositary on the seller\'s behalf) has produced evidence to the Registrar that all outstanding CGT or CGWT on the transaction has been paid to ZIMRA. In practice, this means that a ZIMRA clearance certificate (confirming payment or exemption from CGWT) must be lodged at the Deeds Office as a condition of transfer registration. Section 30A effectively makes ZIMRA a party to every immovable property transfer: the registration system cannot proceed without tax compliance. This is one of the most powerful enforcement tools in the CGT Act, as it leverages the Deeds Registry\'s function as the gatekeeper for immovable property transfers to ensure CGT collection at the point of transfer.',
        tags: ['s30a', 'section 30a', 'clearance certificate', 'zimra clearance', 'deeds registry', 'transfer prohibition', 'registration block', 'property transfer', 'gatekeeping', 'compliance']
      },

      's31': {
        section: 'Section 31',
        title: 'CGT Act s 31 — Returns by Registrar of Deeds and Financial Institutions',
        text: 'Section 31 imposes third-party reporting obligations on the Registrar of Deeds, financial institutions, and other specified persons who are parties to or have records of transactions involving specified assets. The Registrar of Deeds is required to furnish ZIMRA with details of all immovable property transfers registered, including the parties, the consideration, and the date of registration. Financial institutions and stockbrokers may similarly be required to report transactions involving marketable securities. Section 31 is a critical information-gathering tool for ZIMRA, enabling it to identify CGT events that may not have been voluntarily disclosed by taxpayers, to cross-reference CGWT remittances against actual registrations, and to build a comprehensive audit trail of specified asset transactions. The section 31 reporting mechanism underpins much of ZIMRA\'s risk assessment capability in the CGT field.',
        tags: ['s31', 'section 31', 'third-party reporting', 'registrar of deeds', 'financial institutions', 'information returns', 'zimra data', 'audit trail', 'cross-referencing', 'compliance monitoring']
      },

      
                's4': {
                    section: 'section 4',
                    title: 'CGT Act s 4 — Repealed',
                    text: 'Section 4 of the Capital Gains Tax Act [Chapter 23:01] has been repealed. The repealed provision formerly related to specific administrative aspects of capital gains tax. Practitioners reviewing historical capital gains assessments or pre-repeal transactions should confirm the content of the original section 4 and the applicable transitional provisions in the amending legislation.',
                    tags: ['s4', 'section 4', 'repealed', 'cgt', 'capital gains tax act']
                },
                's5': {
                    section: 'section 5',
                    title: 'CGT Act s 5 — Repealed',
                    text: 'Section 5 of the Capital Gains Tax Act [Chapter 23:01] has been repealed. Similar to section 4, the original provision addressed specific administrative or procedural matters that were subsequently removed from the Act. When examining capital gains transactions from the period prior to the repeal, it is necessary to apply the version of the Act in force at the time of the relevant disposal.',
                    tags: ['s5', 'section 5', 'repealed', 'cgt', 'capital gains tax act']
                },
                's30b': {
                    section: 'section 30B',
                    title: 'CGT Act s 30B — Special CGT on Acquisition of Mining Title or Interest',
                    text: 'Section 30B imposes a special capital gains tax on entities (companies, partnerships, and individuals) that acquire a mining title or any interest in a mining title in Zimbabwe. This provision captures CGT on transactions involving the transfer of mining rights — a significant category of transaction in Zimbabwe\'s resource-rich economy. The section specifies the persons liable, the calculation of the taxable gain, and the procedures for remittance to ZIMRA, ensuring that transfers of mining interests are brought fully within the CGT framework.',
                    tags: ['s30b', 'section 30B', 'mining title', 'mining rights', 'special CGT', 'mining interest', 'capital gains tax', 'mining transactions']
                },
                's32': {
                    section: 'section 32',
                    title: 'CGT Act s 32 — CGT Must be Paid Before Transfer of Specified Asset',
                    text: 'Section 32 provides that no transfer of a specified asset (particularly immovable property or listed shares) will be registered by the Registrar of Deeds, the Securities Exchange, or any other relevant authority unless ZIMRA has issued a certificate confirming that all capital gains tax due on the transaction has been paid. This "clearance before transfer" mechanism is a powerful enforcement tool that leverages the property registration system to ensure CGT compliance. It prevents sellers from disposing of assets without first discharging their CGT liability.',
                    tags: ['s32', 'section 32', 'transfer of asset', 'CGT clearance', 'Registrar of Deeds', 'compliance before transfer', 'clearance certificate', 'specified asset']
                },
'first_schedule': {
        section: 'First Schedule',
        title: 'CGT Act — First Schedule (CGT Rates)',
        text: 'The First Schedule to the CGT Act (as amended annually by the Finance Act) sets out the applicable rates of capital gains tax on specified assets. Separate rates are prescribed for: (i) immovable property (land and buildings situated in Zimbabwe); and (ii) marketable securities (shares and other securities). The Finance Act 2025 confirmed the applicable CGT rates. Capital gains withholding tax (CGWT) under section 22B is also collected at a rate prescribed in the First Schedule (or by the Finance Act) and is credited against the seller\'s final CGT liability under section 22J. Where the CGWT rate is applied to gross proceeds (rather than the net gain), over-withholding frequently occurs, and sellers must file a CGT return to obtain a refund of the excess under section 22I. The CGT rates applicable under the First Schedule must always be confirmed against the most recent Finance Act, as they are subject to annual revision.',
        tags: ['first schedule', 'cgt rates', 'rates', 'capital gains tax rates', 'withholding cgt', 'wcgt', 'immovable property rates', 'marketable securities rates', 'first schedule cgt']
      }

    }
  },

  finance_act: {
    name: 'Finance Act',
    chapter: 'Chapter 23:04',
    shortName: 'Finance Act',
    aliases: ['finance act', 'chapter 23:04', '[chapter 23:04]', 'finance act [chapter 23:04]',
              'finance act 2025', 'finance bill 2026', 'finance act 2024'],
    provisions: {

      'overview': {
        section: 'Overview',
        title: 'Finance Act [Chapter 23:04] — Overview',
        text: 'The Finance Act [Chapter 23:04] is Zimbabwe\'s annual taxation legislation, which amends various tax statutes (primarily the Income Tax Act, VAT Act, and CGT Act) to implement the fiscal measures announced in the national budget. The Finance Act sets tax rates, adjusts thresholds, introduces new provisions, and repeals outdated ones. It also serves as the "Charging Act" for VAT purposes, fixing the VAT rate. The Finance Act 2025 introduced significant amendments including adjustments to the standard VAT rate, adjustments to PAYE bands, new digital services withholding provisions, updated transfer pricing rules, and changes to capital allowance rates.',
        tags: ['finance act', 'chapter 23:04', 'finance act 2025', 'finance bill 2026', 'annual budget', 'charging act', 'vat rate', 'paye']
      },

      's29': {
        section: 'Section 29',
        title: 'Finance Act s 29 — VAT Rate',
        text: 'Section 29 of the Finance Act sets the rate of VAT applicable in Zimbabwe. The Finance Act 2025 maintained the standard VAT rate at 15%, effective from 1 January 2026. The rate is expressed as a percentage of the value of taxable supplies (as determined under section 9 of the VAT Act). The Finance Act s 29 is the primary source of the applicable VAT rate, read together with the VAT Act\'s charging provision (section 6). Rate changes require transitional rules to address supplies straddling the effective date of the change.',
        tags: ['s29', 'section 29', 'vat rate', '15%', 'standard rate', 'charging act', 'rate']
      }
    }
  },

  /* ════════════════════════════════════════════════════════════════════════
   *  REVENUE AUTHORITY ACT [CHAPTER 23:11]
   * ════════════════════════════════════════════════════════════════════════ */
  revenue_authority_act: {
    name: 'Revenue Authority Act',
    chapter: 'Chapter 23:11',
    shortName: 'RAA',
    aliases: ['revenue authority act', 'chapter 23:11', '[chapter 23:11]', 'zimra act'],
    provisions: {

      'overview': {
        section: 'Overview',
        title: 'Revenue Authority Act [Chapter 23:11] — Overview',
        text: 'The Revenue Authority Act [Chapter 23:11] establishes the Zimbabwe Revenue Authority (ZIMRA) as the statutory body responsible for the assessment and collection of all taxes, duties, and levies administered under the tax acts. The Act sets out ZIMRA\'s mandate, powers, and governance structure. ZIMRA operates under the oversight of the Minister of Finance. The Act also provides for the appointment of the Commissioner-General and Deputy Commissioners-General who exercise administrative powers under the various tax acts.',
        tags: ['revenue authority act', 'zimra', 'chapter 23:11', 'commissioner general', 'commissioner']
      }
    }
  }

};

/**
 * PAGE-CONTEXT MAP
 * Maps filename prefixes to the default legislation key for bare section references.
 */
var PAGE_CONTEXT_MAP = {
  'vat':    'vat_act',
  'itc':    'income_tax_act',
  'cgt':    'cgt_act',
  'debt':   'income_tax_act',
  'estate': 'income_tax_act',
  'employ': 'income_tax_act',
  'paye':   'income_tax_act',
  'mining': 'income_tax_act',
  'trust':  'income_tax_act',
  'corp':   'income_tax_act'
};
