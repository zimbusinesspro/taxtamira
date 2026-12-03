/* TaxTami tax rates by year. One place for figures the calculators share.
   2026 = law in force. 2027 entries are PROPOSALS: the Budget Statement of 19 November 2026 (para 608)
   and the departmental draft Finance Bill 2026 (clauses 3-4). Neither is law until the Finance Act is gazetted.
   Bands are monthly, in US dollars: tax = income x rate - deduct. */
window.TT_RATES = {
  paye: {
    order: ['2026', '2027-statement', '2027-bill'],
    '2026': {
      label: '2026 (law in force)', proposed: false,
      source: 'Finance Act [Chapter 23:04] s 14 and Schedule; ZIMRA PAYE tables',
      bands: [
        {upTo: 100, rate: 0.00, deduct: 0}, {upTo: 300, rate: 0.20, deduct: 20}, {upTo: 1000, rate: 0.25, deduct: 35},
        {upTo: 2000, rate: 0.30, deduct: 85}, {upTo: 3000, rate: 0.35, deduct: 185}, {upTo: Infinity, rate: 0.40, deduct: 335}
      ]
    },
    '2027-statement': {
      label: '2027 proposed (Budget Statement)', proposed: true,
      source: '2027 National Budget Statement, para 608 (Table 39)',
      note: 'Proposed. Not law until the Finance Act is gazetted. The Statement does not mention the AIDS Levy; 3% is assumed to continue.',
      bands: [
        {upTo: 150, rate: 0.00, deduct: 0}, {upTo: 300, rate: 0.20, deduct: 30}, {upTo: 700, rate: 0.25, deduct: 45},
        {upTo: 1200, rate: 0.30, deduct: 80}, {upTo: 3000, rate: 0.35, deduct: 140}, {upTo: Infinity, rate: 0.40, deduct: 290}
      ]
    },
    '2027-bill': {
      label: '2027 proposed (draft Finance Bill)', proposed: true,
      source: 'Draft Finance Bill 2026, clauses 3-4 (annual table divided by 12)',
      note: 'Proposed. The draft Bill ends the 30% band at US$14,200 a year (US$1,183.33 a month), not US$14,400 as in the Budget Statement. It would also tax ZiG pay on the US-dollar table after conversion, in place of a separate ZiG table.',
      bands: [
        {upTo: 150, rate: 0.00, deduct: 0}, {upTo: 300, rate: 0.20, deduct: 30}, {upTo: 700, rate: 0.25, deduct: 45},
        {upTo: 1183.33, rate: 0.30, deduct: 80}, {upTo: 3000, rate: 0.35, deduct: 139.17}, {upTo: Infinity, rate: 0.40, deduct: 289.17}
      ],
      annualBands: [
        {upTo: 1800, rate: 0.00, deduct: 0}, {upTo: 3600, rate: 0.20, deduct: 360}, {upTo: 8400, rate: 0.25, deduct: 540},
        {upTo: 14200, rate: 0.30, deduct: 960}, {upTo: 36000, rate: 0.35, deduct: 1670}, {upTo: Infinity, rate: 0.40, deduct: 3470}
      ]
    }
  }
};
