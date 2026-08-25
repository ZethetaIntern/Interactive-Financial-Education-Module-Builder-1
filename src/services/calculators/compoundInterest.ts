export interface CompoundInterestResult {
  finalAmount: number;
  interestEarned: number;
  yearByYear: { year: number; balance: number; interest: number }[];
}

export type CompoundingFrequency = 'monthly' | 'quarterly' | 'half-yearly' | 'annually';

const getFrequencyTimes = (freq: CompoundingFrequency): number => {
  switch (freq) {
    case 'monthly': return 12;
    case 'quarterly': return 4;
    case 'half-yearly': return 2;
    case 'annually': return 1;
    default: return 1;
  }
};

export const calculateCompoundInterest = (
  principal: number,
  annualRate: number,
  years: number,
  frequency: CompoundingFrequency
): CompoundInterestResult => {
  if (principal <= 0 || annualRate < 0 || years <= 0) {
    return { finalAmount: 0, interestEarned: 0, yearByYear: [] };
  }

  const n = getFrequencyTimes(frequency);
  const r = annualRate / 100;
  
  // A = P(1 + r/n)^(nt)
  const finalAmount = principal * Math.pow(1 + r / n, n * years);
  const interestEarned = finalAmount - principal;

  const yearByYear = [];
  for (let t = 1; t <= years; t++) {
    const balance = principal * Math.pow(1 + r / n, n * t);
    yearByYear.push({
      year: t,
      balance,
      interest: balance - principal
    });
  }

  return {
    finalAmount,
    interestEarned,
    yearByYear
  };
};
