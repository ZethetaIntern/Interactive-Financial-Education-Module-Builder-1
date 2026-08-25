export interface AmortizationRow {
  month: number;
  openingBalance: number;
  emi: number;
  principalComponent: number;
  interestComponent: number;
  closingBalance: number;
}

export interface EMICalculationResult {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  amortizationSchedule: AmortizationRow[];
}

export const calculateEMI = (
  principal: number,
  annualInterestRate: number,
  tenureMonths: number
): EMICalculationResult => {
  if (principal <= 0 || annualInterestRate < 0 || tenureMonths <= 0) {
    return {
      emi: 0,
      totalInterest: 0,
      totalPayment: 0,
      amortizationSchedule: []
    };
  }

  if (annualInterestRate === 0) {
    const emi = principal / tenureMonths;
    return {
      emi,
      totalInterest: 0,
      totalPayment: principal,
      amortizationSchedule: [] // Simplified for zero interest
    };
  }

  const r = annualInterestRate / 12 / 100;
  const n = tenureMonths;
  const factor = Math.pow(1 + r, n);
  
  const emi = (principal * r * factor) / (factor - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;

  const amortizationSchedule: AmortizationRow[] = [];
  let balance = principal;

  for (let month = 1; month <= n; month++) {
    const interest = balance * r;
    let principalComponent = emi - interest;
    
    // Handle floating point inaccuracies on the last month
    if (month === n) {
      principalComponent = balance;
    }

    const closingBalance = balance - principalComponent;

    amortizationSchedule.push({
      month,
      openingBalance: balance,
      emi,
      principalComponent,
      interestComponent: interest,
      closingBalance: Math.max(0, closingBalance)
    });

    balance = closingBalance;
  }

  return {
    emi,
    totalInterest,
    totalPayment,
    amortizationSchedule
  };
};
