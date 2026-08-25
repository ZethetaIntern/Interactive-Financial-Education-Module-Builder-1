export interface SIPYearRow {
  year: number;
  totalInvested: number;
  futureValue: number;
  wealthGained: number;
}

export interface SIPCalculationResult {
  futureValue: number;
  totalInvested: number;
  wealthGained: number;
  percentageGain: number;
  yearByYear: SIPYearRow[];
}

export const calculateSIP = (
  monthlyInvestment: number,
  annualReturnRate: number,
  durationYears: number
): SIPCalculationResult => {
  if (monthlyInvestment <= 0 || annualReturnRate < 0 || durationYears <= 0) {
    return {
      futureValue: 0,
      totalInvested: 0,
      wealthGained: 0,
      percentageGain: 0,
      yearByYear: []
    };
  }

  const r = annualReturnRate / 12 / 100;
  const n = durationYears * 12;
  const totalInvested = monthlyInvestment * n;

  let futureValue = 0;
  if (annualReturnRate === 0) {
    futureValue = totalInvested;
  } else {
    // Annuity-due formula: P × [((1+r)^n − 1) / r] × (1+r)
    futureValue = monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  }

  const wealthGained = futureValue - totalInvested;
  const percentageGain = totalInvested > 0 ? (wealthGained / totalInvested) * 100 : 0;

  const yearByYear: SIPYearRow[] = [];
  for (let year = 1; year <= durationYears; year++) {
    const months = year * 12;
    const investedAtYear = monthlyInvestment * months;
    let fvAtYear = 0;
    
    if (annualReturnRate === 0) {
      fvAtYear = investedAtYear;
    } else {
      fvAtYear = monthlyInvestment * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
    }
    
    yearByYear.push({
      year,
      totalInvested: investedAtYear,
      futureValue: fvAtYear,
      wealthGained: fvAtYear - investedAtYear
    });
  }

  return {
    futureValue,
    totalInvested,
    wealthGained,
    percentageGain,
    yearByYear
  };
};
