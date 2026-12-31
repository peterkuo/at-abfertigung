'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "at-abfertigung",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "AT",
    "jurisdiction": "Austria (BMAW / Arbeiterkammer / ÖGK)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Arbeiterkammer Österreich / BMSVG & AngG § 23 / § 67 EStG",
    "officialUrl": "https://www.arbeiterkammer.at/beratung/arbeitundrecht/abfertigung/Abfertigung_Neu.html",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Vienna",
    "sources": [
      "Arbeiterkammer Österreich — Abfertigung Neu (BMSVG): 1.53% employer contribution from Month 2 on gross pay (14 salaries/yr standard), 36-month payout eligibility (§ 14 BMSVG), 6% flat wage tax (§ 67 EStG) vs. 0% tax-free transfer.",
      "Arbeiterkammer Österreich — Abfertigung Alt (AngG § 23): Pre-2003 contracts scale of 2/3/4/6/9/12 monthly salaries at 3/5/10/15/20/25 completed years; €0 on employee resignation; 6% flat wage tax (§ 67 EStG)."
    ],
    "exclusions": [
      "Does not model BV-Kasse investment yields, administrative fees, or partial-year proration beyond completed service years.",
      "Does not cover special Abfertigung Alt resignation exceptions (e.g., statutory retirement after 10 years, maternity/paternity exit, or justified premature exit by employee)."
    ],
    "assumptions": [
      "All EUR amounts are rounded half-up to 2 decimal places (cents).",
      "Under Abfertigung Neu, Month 1 is exempt per § 6(1) BMSVG (current contributory months = serviceYears × 12 − 1 for serviceYears ≥ 1); under Abfertigung Alt, statutory severance equals monthlyGrossEur × altMonths (users wishing to include 1/12 of 13th/14th special payments may enter their effective monthly Monatsentgelt)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "at-abfertigung-bmsvg-angg-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "at2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "regime",
      "type": "enum",
      "options": [
        "neu",
        "alt"
      ],
      "default": "neu",
      "privacy": "private",
      "required": true
    },
    {
      "id": "terminationType",
      "type": "enum",
      "options": [
        "employer_dismissal",
        "mutual_agreement",
        "employee_resignation"
      ],
      "default": "employer_dismissal",
      "privacy": "private",
      "required": true
    },
    {
      "id": "salariesPerYear",
      "type": "enum",
      "options": [
        "14",
        "12"
      ],
      "default": "14",
      "privacy": "private",
      "required": true
    },
    {
      "id": "monthlyGrossEur",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "4000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "serviceYears",
      "type": "integer",
      "min": "0",
      "max": "50",
      "default": "10",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "priorFundBalanceEur",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "at2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "three": "3",
      "four": "4",
      "five": "5",
      "six": "6",
      "nine": "9",
      "ten": "10",
      "twelve": "12",
      "fifteen": "15",
      "twenty": "20",
      "twentyFive": "25",
      "thirtySix": "36",
      "hundred": "100",
      "bmsvgRateBps": "153",
      "tenThousand": "10000",
      "validRegimeTable": {
        "neu": "1",
        "alt": "1"
      },
      "isNeuTable": {
        "neu": "1",
        "alt": "0"
      },
      "validTermTable": {
        "employer_dismissal": "1",
        "mutual_agreement": "1",
        "employee_resignation": "1"
      },
      "isEligibleExitTable": {
        "employer_dismissal": "1",
        "mutual_agreement": "1",
        "employee_resignation": "0"
      },
      "validSalariesTable": {
        "12": "1",
        "14": "1"
      },
      "salariesNumTable": {
        "12": "12",
        "14": "14"
      }
    }
  },
  "nodes": [
    {
      "id": "regimeValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validRegimeTable",
        "$in.regime"
      ]
    },
    {
      "id": "guardRegime",
      "op": "round.clamp",
      "args": [
        "$n.regimeValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "regime"
    },
    {
      "id": "termValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validTermTable",
        "$in.terminationType"
      ]
    },
    {
      "id": "guardTerm",
      "op": "round.clamp",
      "args": [
        "$n.termValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "terminationType"
    },
    {
      "id": "salValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validSalariesTable",
        "$in.salariesPerYear"
      ]
    },
    {
      "id": "guardSal",
      "op": "round.clamp",
      "args": [
        "$n.salValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "salariesPerYear"
    },
    {
      "id": "guardGross",
      "op": "round.clamp",
      "args": [
        "$in.monthlyGrossEur"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "monthlyGrossEur"
    },
    {
      "id": "guardYears",
      "op": "round.clamp",
      "args": [
        "$in.serviceYears"
      ],
      "hardMin": "0",
      "hardMax": "50",
      "errorField": "serviceYears"
    },
    {
      "id": "guardPrior",
      "op": "round.clamp",
      "args": [
        "$in.priorFundBalanceEur"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "priorFundBalanceEur"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "twoVal",
      "op": "math.add",
      "args": [
        "$p.two",
        "$p.zero"
      ]
    },
    {
      "id": "threeVal",
      "op": "math.add",
      "args": [
        "$p.three",
        "$p.zero"
      ]
    },
    {
      "id": "fourVal",
      "op": "math.add",
      "args": [
        "$p.four",
        "$p.zero"
      ]
    },
    {
      "id": "sixVal",
      "op": "math.add",
      "args": [
        "$p.six",
        "$p.zero"
      ]
    },
    {
      "id": "nineVal",
      "op": "math.add",
      "args": [
        "$p.nine",
        "$p.zero"
      ]
    },
    {
      "id": "twelveVal",
      "op": "math.add",
      "args": [
        "$p.twelve",
        "$p.zero"
      ]
    },
    {
      "id": "isNeuNum",
      "op": "lookup.exact",
      "args": [
        "$p.isNeuTable",
        "$in.regime"
      ],
      "requires": [
        "$n.guardRegime"
      ]
    },
    {
      "id": "isNeu",
      "op": "logic.eq",
      "args": [
        "$n.isNeuNum",
        "$p.one"
      ]
    },
    {
      "id": "isAlt",
      "op": "logic.eq",
      "args": [
        "$n.isNeuNum",
        "$p.zero"
      ]
    },
    {
      "id": "isEligibleExitNum",
      "op": "lookup.exact",
      "args": [
        "$p.isEligibleExitTable",
        "$in.terminationType"
      ],
      "requires": [
        "$n.guardTerm"
      ]
    },
    {
      "id": "isEligibleExit",
      "op": "logic.eq",
      "args": [
        "$n.isEligibleExitNum",
        "$p.one"
      ]
    },
    {
      "id": "salariesNum",
      "op": "lookup.exact",
      "args": [
        "$p.salariesNumTable",
        "$in.salariesPerYear"
      ],
      "requires": [
        "$n.guardSal"
      ]
    },
    {
      "id": "annualGrossBase",
      "op": "math.mul",
      "args": [
        "$in.monthlyGrossEur",
        "$n.salariesNum"
      ],
      "requires": [
        "$n.guardGross"
      ]
    },
    {
      "id": "rawAnnualBmsvg",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualGrossBase",
        "$p.bmsvgRateBps",
        "$p.tenThousand"
      ]
    },
    {
      "id": "annualBmsvgContribEur",
      "op": "logic.if",
      "args": [
        "$n.isNeu",
        "$n.rawAnnualBmsvg",
        "$n.zeroVal"
      ]
    },
    {
      "id": "hasServiceYears",
      "op": "logic.gt",
      "args": [
        "$in.serviceYears",
        "$p.zero"
      ],
      "requires": [
        "$n.guardYears"
      ]
    },
    {
      "id": "totalMonthsRaw",
      "op": "math.mul",
      "args": [
        "$in.serviceYears",
        "$p.twelve"
      ],
      "requires": [
        "$n.guardYears"
      ]
    },
    {
      "id": "monthsMinusOne",
      "op": "math.sub",
      "args": [
        "$n.totalMonthsRaw",
        "$p.one"
      ]
    },
    {
      "id": "currentContribMonths",
      "op": "logic.if",
      "args": [
        "$n.hasServiceYears",
        "$n.monthsMinusOne",
        "$n.zeroVal"
      ]
    },
    {
      "id": "rawAccruedNeu",
      "op": "math.mulDivRound",
      "args": [
        "$n.rawAnnualBmsvg",
        "$n.currentContribMonths",
        "$p.twelve"
      ]
    },
    {
      "id": "accruedNeuContribEur",
      "op": "logic.if",
      "args": [
        "$n.isNeu",
        "$n.rawAccruedNeu",
        "$n.zeroVal"
      ]
    },
    {
      "id": "neuGrossCapitalEur",
      "op": "math.add",
      "args": [
        "$n.accruedNeuContribEur",
        "$in.priorFundBalanceEur"
      ],
      "requires": [
        "$n.guardPrior"
      ]
    },
    {
      "id": "ge25",
      "op": "logic.gte",
      "args": [
        "$in.serviceYears",
        "$p.twentyFive"
      ],
      "requires": [
        "$n.guardYears"
      ]
    },
    {
      "id": "ge20",
      "op": "logic.gte",
      "args": [
        "$in.serviceYears",
        "$p.twenty"
      ],
      "requires": [
        "$n.guardYears"
      ]
    },
    {
      "id": "ge15",
      "op": "logic.gte",
      "args": [
        "$in.serviceYears",
        "$p.fifteen"
      ],
      "requires": [
        "$n.guardYears"
      ]
    },
    {
      "id": "ge10",
      "op": "logic.gte",
      "args": [
        "$in.serviceYears",
        "$p.ten"
      ],
      "requires": [
        "$n.guardYears"
      ]
    },
    {
      "id": "ge5",
      "op": "logic.gte",
      "args": [
        "$in.serviceYears",
        "$p.five"
      ],
      "requires": [
        "$n.guardYears"
      ]
    },
    {
      "id": "ge3",
      "op": "logic.gte",
      "args": [
        "$in.serviceYears",
        "$p.three"
      ],
      "requires": [
        "$n.guardYears"
      ]
    },
    {
      "id": "altM3",
      "op": "logic.if",
      "args": [
        "$n.ge3",
        "$n.twoVal",
        "$n.zeroVal"
      ]
    },
    {
      "id": "altM5",
      "op": "logic.if",
      "args": [
        "$n.ge5",
        "$n.threeVal",
        "$n.altM3"
      ]
    },
    {
      "id": "altM10",
      "op": "logic.if",
      "args": [
        "$n.ge10",
        "$n.fourVal",
        "$n.altM5"
      ]
    },
    {
      "id": "altM15",
      "op": "logic.if",
      "args": [
        "$n.ge15",
        "$n.sixVal",
        "$n.altM10"
      ]
    },
    {
      "id": "altM20",
      "op": "logic.if",
      "args": [
        "$n.ge20",
        "$n.nineVal",
        "$n.altM15"
      ]
    },
    {
      "id": "altM25",
      "op": "logic.if",
      "args": [
        "$n.ge25",
        "$n.twelveVal",
        "$n.altM20"
      ]
    },
    {
      "id": "altEligibleBoth",
      "op": "logic.and",
      "args": [
        "$n.isAlt",
        "$n.isEligibleExit"
      ]
    },
    {
      "id": "altMonths",
      "op": "logic.if",
      "args": [
        "$n.altEligibleBoth",
        "$n.altM25",
        "$n.zeroVal"
      ]
    },
    {
      "id": "altGrossEur",
      "op": "math.mul",
      "args": [
        "$in.monthlyGrossEur",
        "$n.altMonths"
      ],
      "requires": [
        "$n.guardGross"
      ]
    },
    {
      "id": "grossPayoutEur",
      "op": "logic.if",
      "args": [
        "$n.isNeu",
        "$n.neuGrossCapitalEur",
        "$n.altGrossEur"
      ]
    },
    {
      "id": "taxEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.grossPayoutEur",
        "$p.six",
        "$p.hundred"
      ]
    },
    {
      "id": "netAfter6PctTaxEur",
      "op": "math.sub",
      "args": [
        "$n.grossPayoutEur",
        "$n.taxEur"
      ]
    },
    {
      "id": "taxFreeTransferEur",
      "op": "logic.if",
      "args": [
        "$n.isNeu",
        "$n.neuGrossCapitalEur",
        "$n.zeroVal"
      ]
    },
    {
      "id": "has36Months",
      "op": "logic.gte",
      "args": [
        "$n.currentContribMonths",
        "$p.thirtySix"
      ]
    },
    {
      "id": "neuCashEligible",
      "op": "logic.and",
      "args": [
        "$n.isEligibleExit",
        "$n.has36Months"
      ]
    },
    {
      "id": "altCashEligible",
      "op": "logic.gt",
      "args": [
        "$n.altMonths",
        "$p.zero"
      ]
    },
    {
      "id": "isCashPayoutEligible",
      "op": "logic.if",
      "args": [
        "$n.isNeu",
        "$n.neuCashEligible",
        "$n.altCashEligible"
      ]
    }
  ],
  "outputs": [
    {
      "id": "grossPayoutEur",
      "ref": "$n.grossPayoutEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "taxEur",
      "ref": "$n.taxEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "netAfter6PctTaxEur",
      "ref": "$n.netAfter6PctTaxEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualBmsvgContribEur",
      "ref": "$n.annualBmsvgContribEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "accruedNeuContribEur",
      "ref": "$n.accruedNeuContribEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "taxFreeTransferEur",
      "ref": "$n.taxFreeTransferEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "altMonths",
      "ref": "$n.altMonths",
      "type": "integer",
      "primary": false
    },
    {
      "id": "isCashPayoutEligible",
      "ref": "$n.isCashPayoutEligible",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
